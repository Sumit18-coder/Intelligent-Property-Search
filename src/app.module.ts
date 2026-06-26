import { Module } from '@nestjs/common';

import { DatabaseModule } from './database/database.module';
import { AddressesModule } from './addresses/addresses.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedModule } from './seeding/seed.module';

@Module({
  imports: [
    SeedModule,
    DatabaseModule,
    AddressesModule,
  ],
})
export class AppModule {}