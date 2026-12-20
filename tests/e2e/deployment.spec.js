/* global process */
import { test, expect } from '@playwright/test';

test('deployment verification', async ({ page }) => {
    const targetUrl = process.env.TARGET_URL || 'http://localhost:4173/megumi_massaje/';
    console.log(`Navigating to: ${targetUrl}`);

    await page.goto(targetUrl);

    // 1. Verify Title/Main Content loads
    await expect(page).toHaveTitle(/Megumi Massaje/i);
    await expect(page.locator('h1', { hasText: /Megumi Massaje/i })).toBeVisible();

    // 2. Treatments: the cards render (the page opens in Spanish, so match any language)
    const book = page.locator('.book-label, button').filter({ hasText: /Reservar|Book|Записаться|Записатися/ }).first();
    await book.scrollIntoViewIfNeeded();
    await expect(book).toBeVisible({ timeout: 10000 });

    // 3. The Fohow section exists (its heading is translated)
    await expect(page.getByText(/Fohow/i).first()).toBeAttached();

    // 4. Verify AI Readiness (JSON-LD Schema)
    const jsonLdScript = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLdScript).toBeTruthy();
    const schema = JSON.parse(jsonLdScript);
    expect(schema['@context']).toBe('https://schema.org');
    expect(schema['@type']).toBe('HealthAndBeautyBusiness');
    expect(schema.name).toBe('Megumi Massaje');

    // 5. Verify llms.txt Accessibility
    // Assuming the site is hosted on GitHub pages, we fetch the llms.txt relative to the origin
    const parsedUrl = new URL(targetUrl);
    const llmsUrl = `${parsedUrl.origin}/megumi_massaje/llms.txt`;
    const response = await page.request.get(llmsUrl);
    expect(response.ok()).toBeTruthy();
    const llmsContent = await response.text();
    expect(llmsContent).toContain('Megumi Massaje - AI Booking Information');
});
