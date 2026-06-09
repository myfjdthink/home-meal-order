#!/usr/bin/env node

const { chromium } = require('@playwright/test');

const API_URL = process.env.API_URL || 'http://localhost:5089';
const CUSTOMER_URL = process.env.CUSTOMER_URL || 'http://localhost:1420';
const MERCHANT_URL = process.env.MERCHANT_URL || 'http://localhost:1520';
const HEADLESS = (process.env.HEADLESS ?? 'true').toLowerCase() !== 'false';
const SLOW_MO_MS = Number(process.env.SLOW_MO_MS ?? (HEADLESS ? 0 : 80));

async function checkHealth() {
  const response = await fetch(`${API_URL}/api/health`);
  if (!response.ok) {
    throw new Error(`API health failed: ${response.status}`);
  }
  const body = await response.json();
  if (body.ok !== true || body.service !== 'home-meal-order-api') {
    throw new Error(`Unexpected health body: ${JSON.stringify(body)}`);
  }
  return body;
}

async function verifyCustomer(page) {
  await page.goto(CUSTOMER_URL, { waitUntil: 'networkidle' });
  await page.getByPlaceholder('搜索菜品').waitFor({
    state: 'visible',
    timeout: 15_000,
  });
  await page.getByRole('heading', { name: '今日套餐' }).waitFor({
    state: 'visible',
    timeout: 15_000,
  });
  await page.getByLabel('添加 香菇滑鸡').click();
  await page.getByText('1 件').waitFor({ state: 'visible', timeout: 5_000 });
  await page.screenshot({
    path: '/tmp/home-meal-order-customer-verify.png',
    fullPage: true,
  });
}

async function verifyMerchant(page) {
  await page.goto(MERCHANT_URL, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: '店主工作台' }).waitFor({
    state: 'visible',
    timeout: 15_000,
  });
  await page.getByRole('button', { name: '库存' }).click();
  await page.getByText('五花肉').waitFor({ state: 'visible', timeout: 5_000 });
  await page.screenshot({
    path: '/tmp/home-meal-order-merchant-verify.png',
    fullPage: true,
  });
}

(async () => {
  const report = {
    api: false,
    customer: false,
    merchant: false,
  };

  try {
    const health = await checkHealth();
    report.api = true;
    console.log('✓ API health:', JSON.stringify(health));

    const browser = await chromium.launch({
      headless: HEADLESS,
      slowMo: SLOW_MO_MS,
    });
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });

    const customerPage = await context.newPage();
    await verifyCustomer(customerPage);
    report.customer = true;
    console.log('✓ Customer H5 add-to-cart passed');

    const merchantPage = await context.newPage();
    await verifyMerchant(merchantPage);
    report.merchant = true;
    console.log('✓ Merchant inventory page passed');

    await browser.close();
  } catch (error) {
    console.error('✗ app-verify failed:', error.message);
    console.error('Report:', JSON.stringify(report));
    process.exit(1);
  }

  console.log('Verdict: PASS');
})();
