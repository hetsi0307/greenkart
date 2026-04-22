import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  await page.getByPlaceholder('Search for Vegetables and Fruits');
  await expect(page).toHaveTitle(/GreenKart - veg and fruits kart/);
// await page.locator('.search-button').click();
// await page.getByRole('link', { name: 'Top Deals' }).click();
// await page.getByRole('link', { name: 'Flight Booking' }).click();
// await page.locator('.cart-icon').click();   // doubt
// const buttons = page.getByRole('button', { name: 'ADD TO CART' });

// const buttons = page.locator('.product-action button');

// const count = await buttons.count();

// for (let i = 0; i < count; i++) {
//     const button = buttons.nth(i);
//     await button.scrollIntoViewIfNeeded();
//     await button.click();
// }

// const numbers = page.locator('.increment');  // plural

// const count = await numbers.count();

// for (let i = 0; i < count; i++) {
//     const btn = numbers.nth(i);
//     await btn.scrollIntoViewIfNeeded();
//     await btn.click();
// }
 

await page.locator('.product-action button').first().click();
await page.getByAltText('Cart').first().click();   
await page.locator('.cart-items').first().click();
// await page.locator('.product-remove').first().click();
await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

await page.getByPlaceholder('Enter promo code').fill('hetsi'); // enter promo code

await page.getByRole('button', { name: 'Apply' }).click();  // click apply button

const promoInfo = page.locator('.promoBtn'); // wait for response message

await expect(page.locator('.promoInfo')).toHaveText(/Invalid code/i);  // verify error message

await page.getByPlaceholder('Enter promo code').fill('hetsi');

await page.getByRole('button', { name: 'Apply' }).click();

// Wait for promo message to appear
const promoInfo = page.locator('.promoInfo');

await promoInfo.waitFor({ state: 'visible' });

await expect(promoInfo).toContainText('Invalid code');
await page.getByRole('button',{name: 'Place Order'}).click();
await page.locator('Select').selectOption('India');
await page.locator('.chkAgree').click();
// await page.getByRole('checkbox',{name: ' Agree to the '}).click();

await page.getByRole('button',{name: 'Proceed'}).click();






 





await page.waitForTimeout(5000);

});



