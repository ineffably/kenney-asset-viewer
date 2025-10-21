import { test, expect } from '@playwright/test'

/**
 * Basic App Loading Tests
 *
 * These tests verify that the application loads correctly and displays
 * the essential UI elements. Starting simple and building up!
 */

test.describe('App Loading', () => {
  test('should load the home page successfully', async ({ page }) => {
    // Navigate to the app
    await page.goto('/dev.html')

    // Wait for the app to be ready (check for title)
    await expect(page.locator('h1')).toBeVisible({ timeout: 10000 })

    // Take a screenshot for visual reference
    await page.screenshot({ path: 'e2e-screenshots/home-loaded.png', fullPage: true })
  })

  test('should display the app title', async ({ page }) => {
    await page.goto('/dev.html')

    // Check that the main title is visible
    const title = page.locator('h1:has-text("Kenney Asset Viewer")')
    await expect(title).toBeVisible()
  })

  test('should display collection stats', async ({ page }) => {
    await page.goto('/dev.html')

    // Wait for data to load and stats to appear
    // Looking for text like "249 Collections" or similar
    await expect(
      page.locator('text=/\\d+ Collection/i')
    ).toBeVisible({ timeout: 15000 })
  })

  test('should display the search input', async ({ page }) => {
    await page.goto('/dev.html')

    // Check that search input is available
    const searchInput = page.locator('input[placeholder*="Search"]')
    await expect(searchInput).toBeVisible()
  })

  test('should display asset collection cards', async ({ page }) => {
    await page.goto('/dev.html')

    // Wait for collections to load
    await page.waitForTimeout(2000)

    // Check that we have multiple collection cards rendered
    const cards = page.locator('.ant-card')
    const count = await cards.count()

    // Should have at least some cards visible
    expect(count).toBeGreaterThan(0)
  })
})
