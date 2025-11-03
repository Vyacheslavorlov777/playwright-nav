import { test, expect } from '@playwright/test';


test.describe('Navigation and headings (local pages)', () => {
test('Home page shows <h1>Home</h1>', async ({ page }) => {
await page.goto('/');
await expect(page).toHaveURL(/(index\.html)?$|\/$/);

const h1Element = page.locator('h1');
await expect(h1Element).toHaveText('Home');


// Дополнительные проверки
const pElemtn = page.locator('p');
await expect(pElemtn).toHaveText('Welcome to the Home page.');
await expect(page).toHaveTitle(/Home/i);
});



test('Click About navigates to about.html and shows <h1>About</h1>', async ({ page }) => {
await page.goto('/');
// клик по ссылке About (ищем ссылку, у которой href содержит about.html)
const aboutLink = page.getByRole('link', { name: /About/i });
await expect(aboutLink).toHaveAttribute('href', /about\.html$/i);
await aboutLink.click();
await expect(page).toHaveURL(/about\.html$/);
await expect(page.locator('h1')).toHaveText('About');

// Дополнительные проверки
const pElemtn = page.locator('p');
await expect(pElemtn).toHaveText('This is the About page.');
await expect(page).toHaveTitle(/About/i);
});


test('Click Contact navigates to contact.html and shows <h1>Contact</h1>', async ({ page }) => {
await page.goto('/');
const contactLink = page.getByRole('link', { name: /Contact/i });
await expect(contactLink).toHaveAttribute('href', /contact\.html$/i);
await contactLink.click();
await expect(page).toHaveURL(/contact\.html$/);
await expect(page.locator('h1')).toHaveText('Contact');

// Дополнительные проверки
const pElemtn = page.locator('p');
await expect(pElemtn).toHaveText('Reach us via contact page.');
await expect(page).toHaveTitle(/Contact/i);
});
});