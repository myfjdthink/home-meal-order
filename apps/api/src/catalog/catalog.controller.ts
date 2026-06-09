import { Controller, Get, Param } from '@nestjs/common';
import { CatalogService } from './catalog.service';

@Controller('stores')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get(':storeId/menu')
  getStoreMenu(@Param('storeId') storeId: string) {
    return this.catalogService.getStoreMenu(storeId);
  }
}
