import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import csvParser from 'csv-parser';
import { Address } from '../addresses/entities/address.entity';

type AddressCSVRow = {
    city: string;
    countyOrParish: string;
    stateOrProvince: string;
    address: string;
    shortAddress: string;
};

@Injectable()
export class SeedService {
    constructor(
        @InjectRepository(Address)
        private readonly addressRepo: Repository<Address>,
    ) { }

    async seedAddresses(filePath: string) {
        const results: Address[] = [];

        return new Promise((resolve, reject) => {
            fs.createReadStream(filePath)
                .pipe(csvParser())
                .on('data', (row: AddressCSVRow) => {
                    const fullAddress = row.address?.trim();

                    if (!fullAddress) {
                        console.warn('Skipping invalid row:', row);
                        return;
                    }

                    const zipCode = fullAddress.match(/(\d{5})$/)?.[1] ?? undefined;
                    const houseNumber = fullAddress.match(/^(\d+)/)?.[1] ?? undefined;

                    const streetName = fullAddress
                        .replace(/^(\d+)/, '')
                        .replace(/,\s*\d{5}$/, '')
                        .replace(/^,\s*/, '')
                        .trim();

                    const normalizedAddress = fullAddress
                        .toLowerCase()
                        .replace(/,/g, '')
                        .replace(/\s+/g, ' ')
                        .trim();

                    const entity = this.addressRepo.create({
                        city: row.city,
                        state: row.stateOrProvince,
                        fullAddress: fullAddress,
                        shortAddress: row.shortAddress,
                        zipCode,
                        houseNumber,
                        streetName,
                        normalizedAddress,
                        // countyOrParish: row.countyOrParish, // only if added in entity
                    });

                    results.push(entity);
                })
                .on('end', async () => {
                    try {
                        const batchSize = 500;

                        for (let i = 0; i < results.length; i += batchSize) {
                            const batch = results.slice(i, i + batchSize);

                            await this.addressRepo.insert(batch);

                            console.log(
                                `Inserted ${Math.min(i + batch.length, results.length)} / ${results.length}`,
                            );
                        }

                        console.log('Seeding completed successfully.');
                        resolve('Done');
                    } catch (err) {
                        reject(err);
                    }
                })
                .on('error', (err: Error) => reject(err));
        });
    }
}