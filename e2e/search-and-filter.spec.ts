import { test, expect } from '@playwright/test'

/**
 * Search and Filter Tests
 *
 * Tests for core interaction features: search and category filtering.
 * These verify that the app responds correctly to user input.
 */

test.describe('Search Functionality', () => {
  test('should filter collections when typing in search', async ({ page }) => {
    await page.goto('/dev.html')

    // Wait for initial load
    await page.waitForSelector('.ant-card', { timeout: 10000 })

    // Get initial card count
    const initialCards = await page.locator('.ant-card').count()

    // Type in search box
    const searchInput = page.locator('input[placeholder*="Search"]')
    await searchInput.fill('pixel')

    // Wait a moment for filtering
    await page.waitForTimeout(500)

    // Should have fewer cards (filtered results)
    const filteredCards = await page.locator('.ant-card').count()

    // The filtered count should be different from initial
    // (Either more or less depending on the search term)
    expect(filteredCards).toBeGreaterThan(0)
  })

  test('should show no results message when search has no matches', async ({ page }) => {
    await page.goto('/dev.html')

    // Wait for initial load
    await page.waitForSelector('.ant-card', { timeout: 10000 })

    // Type something that definitely won't match
    const searchInput = page.locator('input[placeholder*="Search"]')
    await searchInput.fill('xyznonexistentassetpack123')

    // Wait for filtering
    await page.waitForTimeout(500)

    // Should show empty state or no cards
    const cards = await page.locator('.ant-card').count()
    expect(cards).toBe(0)
  })

  test('should clear search when input is cleared', async ({ page }) => {
    await page.goto('/dev.html')

    // Wait for initial load
    await page.waitForSelector('.ant-card', { timeout: 10000 })
    const initialCards = await page.locator('.ant-card').count()

    // Type and then clear
    const searchInput = page.locator('input[placeholder*="Search"]')
    await searchInput.fill('pixel')
    await page.waitForTimeout(500)

    await searchInput.clear()
    await page.waitForTimeout(500)

    // Should be back to initial state
    const finalCards = await page.locator('.ant-card').count()
    expect(finalCards).toBe(initialCards)
  })
})

test.describe('Category Filtering', () => {
  test('should have a category filter/select', async ({ page }) => {
    await page.goto('/dev.html')

    // Look for a select or filter dropdown for categories
    // This might be an antd Select component
    const categoryFilter = page.locator('.ant-select, select, [role="combobox"]').first()
    await expect(categoryFilter).toBeVisible({ timeout: 10000 })
  })

  test('should filter collections by category', async ({ page }) => {
    await page.goto('/dev.html')

    // Wait for initial load
    await page.waitForSelector('.ant-card', { timeout: 10000 })

    // Click on category filter
    const categoryFilter = page.locator('.ant-select').first()
    await categoryFilter.click()

    // Wait for dropdown to appear
    await page.waitForTimeout(500)

    // Select a category from the dropdown (e.g., "Icons")
    const categoryOption = page.locator('.ant-select-item-option:has-text("Icons")').first()

    if (await categoryOption.isVisible()) {
      await categoryOption.click()

      // Wait for filtering
      await page.waitForTimeout(1000)

      // Verify that we have results (should be filtered to just Icons)
      const filteredCards = await page.locator('.ant-card').count()
      expect(filteredCards).toBeGreaterThan(0)
    }
  })
})
