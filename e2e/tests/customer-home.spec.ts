import { expect, test } from '@playwright/test';

test('customer home shows menu and cart', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByPlaceholder('搜索菜品')).toBeVisible();
  await expect(page.getByRole('heading', { name: '今日套餐' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '单点菜单' })).toBeVisible();
  await page.getByLabel('添加 香菇滑鸡').click();
  await expect(page.getByText('1 件')).toBeVisible();
});
