import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SeedService } from './seed.service';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);

    const seedService = app.get(SeedService);

    const filePath = './data/address-table2.csv';

    await seedService.seedAddresses(filePath);

    await app.close();
}

bootstrap();