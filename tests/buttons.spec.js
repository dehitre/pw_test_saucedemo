import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login_page';
import { ProductPage } from '../pages/products_page';



test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Test several buttons', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    await loginPage.login(process.env.USER_LOGIN, process.env.USER_PASSWORD);
    await expect(productPage.title).toHaveText('Products');

    const countAddButtons = await productPage.addButtons.count();
    expect(countAddButtons).toBeGreaterThan(0);
    await productPage.clickAllAdd(countAddButtons);
    const countRemoveButtons = await productPage.removeButtons.count();
    expect(countAddButtons).toEqual(countRemoveButtons);
    await expect(productPage.addButtons).toHaveCount(0);

    await productPage.clickAllRemove(countRemoveButtons);
    const newCountAddButtons = await productPage.addButtons.count();
    expect(countAddButtons).toEqual(newCountAddButtons);
    await expect(productPage.removeButtons).toHaveCount(0);

    const countTitle = await productPage.productTitle.count();
    const textTitle = await productPage.productTitle.allTextContents();
    for (let i = 0; i < countTitle; i++){
      expect(textTitle[i].trim().length).toBeGreaterThan(0);
    }

});