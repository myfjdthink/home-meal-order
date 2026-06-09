import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
  it('returns the default menu shape', () => {
    const menu = new CatalogService().getStoreMenu('default');
    expect(menu.store.id).toBe('default');
    expect(menu.categories.length).toBeGreaterThan(0);
    expect(menu.dishes.length).toBeGreaterThan(0);
  });
});
