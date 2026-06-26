import { Body, Controller, Post } from '@nestjs/common';
import { AddressesService } from './addresses.service';
import { SearchAddressDto } from './dto/search-address.dto';

@Controller('addresses')
export class AddressesController {
  constructor(
    private readonly addressesService: AddressesService,
  ) {}

  @Post('search')
  async search(@Body() dto: SearchAddressDto) {
    return this.addressesService.search(dto.query);
  }
}