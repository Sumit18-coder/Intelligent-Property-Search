import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Address } from './entities/address.entity';
import { normalizeAddress } from './utils/address-normalizer';
import { parseAddress } from './utils/address-parser';
import { calculateScore } from './utils/ranking';

@Injectable()
export class AddressesService {
    constructor(
        @InjectRepository(Address)
        private readonly repository: Repository<Address>,
    ) { }

    async exactSearch(query: string): Promise<Address[]> {
        const normalized = normalizeAddress(query);

        return this.repository
            .createQueryBuilder('a')
            .where('a.normalizedAddress = :normalized', {
                normalized,
            })
            .getMany();
    }

    async fuzzySearch(query: string) {
        await this.repository.query(
            'SET pg_trgm.similarity_threshold = 0.2',
        );
        const parsed = parseAddress(query);

        const street =
            parsed.streetName?.trim().length
                ? parsed.streetName
                : query;

        const city =
            parsed.city?.trim().length
                ? parsed.city
                : query;
        const state = parsed.state ?? '';
        const zip = parsed.zipCode ?? '';
        const house = parsed.houseNumber ?? '';

        const results = await this.repository
            .createQueryBuilder('a')
            .select([
                'a',

                `similarity(lower(a.streetName), lower(:street)) AS "streetSimilarity"`,

                `similarity(lower(a.city), lower(:city)) AS "citySimilarity"`,

                `similarity(lower(a.fullAddress), lower(:query)) AS "fullSimilarity"`,

                `similarity(lower(a.normalizedAddress), lower(:query)) AS "normalizedSimilarity"`,
            ])
            .setParameters({
                query,
                street,
                city,
            })
            .where(`
    lower(a.streetName) % lower(:street)
    OR lower(a.fullAddress) % lower(:query)
    OR lower(a.normalizedAddress) % lower(:query)
    OR lower(a.city) % lower(:city)
`)
            .orderBy(
                `similarity(lower(a.fullAddress), lower(:query))`,
                'DESC',
            )
            .limit(25)
            .getRawAndEntities();

        const ranked = results.entities.map((address, index) => {
            const raw = results.raw[index];

            const score =
                calculateScore({
                    streetSimilarity: Number(raw.streetSimilarity) || 0,
                    citySimilarity: Number(raw.citySimilarity) || 0,

                    houseMatch:
                        house !== '' &&
                        house === address.houseNumber,

                    zipMatch:
                        zip !== '' &&
                        zip === address.zipCode,

                    stateMatch:
                        state !== '' &&
                        state === address.state,
                }) +

                (Number(raw.fullSimilarity) || 0);
            (Number(raw.normalizedSimilarity) || 0);
            return {
                address,
                score,
            };
        });

        ranked.sort((a, b) => b.score - a.score);

        return ranked.slice(0, 5);
    }

    async search(query: string) {
        const exactMatches = await this.exactSearch(query);

        if (exactMatches.length > 0) {
            return {
                exactMatches,
                didYouMean: [],
            };
        }

        const didYouMean = await this.fuzzySearch(query);

        return {
            exactMatches: [],
            didYouMean,
        };
    }
}