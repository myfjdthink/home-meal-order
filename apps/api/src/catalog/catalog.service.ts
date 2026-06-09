import { Injectable } from '@nestjs/common';
import { sampleCategories, sampleDishes } from '@home-meal-order/shared';

@Injectable()
export class CatalogService {
  getStoreMenu(storeId: string) {
    return {
      store: {
        id: storeId,
        name: '安心家厨',
        status: 'open',
      },
      categories: sampleCategories,
      dishes: sampleDishes,
    };
  }
}
