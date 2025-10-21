# E2E Testing with Playwright

## Overview

End-to-end tests for the Kenney Asset Viewer using Playwright. These tests verify that the application works correctly from a user's perspective.

## Philosophy: Start Small, Grow Easily

This test suite is intentionally minimal to start. We focus on:
1. **Core functionality** - Does the app load? Can users search and filter?
2. **Real user flows** - Test what users actually do
3. **Fast feedback** - Keep tests quick so they run often
4. **Easy to grow** - Add more tests as needed

## Test Files

### `app-loading.spec.ts`
Basic smoke tests to verify the app loads correctly:
- Page renders without errors
- Title and main UI elements are visible
- Collection cards are displayed
- Search input is available

### `search-and-filter.spec.ts`
Tests for core interaction features:
- Search filters results
- Category filtering works
- State changes correctly
- UI responds to user input

## Running Tests

```bash
# Run all tests (headless, fast)
npm run test:e2e

# Interactive UI mode (recommended for development)
npm run test:e2e:ui

# See the browser while tests run
npm run test:e2e:headed

# Debug mode with step-through
npm run test:e2e:debug
```

## Writing New Tests

When adding new tests:

1. **Keep them focused** - One test should verify one thing
2. **Use descriptive names** - `should filter collections when searching` not `test 1`
3. **Wait for elements** - Always wait for elements to be visible before interacting
4. **Take screenshots** - Helpful for debugging failures
5. **Group related tests** - Use `test.describe()` blocks

### Example Pattern

```typescript
test.describe('Feature Name', () => {
  test('should do specific thing', async ({ page }) => {
    // Navigate
    await page.goto('/')

    // Wait for app to be ready
    await page.waitForSelector('.some-element')

    // Interact
    await page.click('button')

    // Assert
    await expect(page.locator('.result')).toBeVisible()
  })
})
```

## Common Selectors

```typescript
// Text content
page.locator('text=Kenney Asset Viewer')
page.locator('h1:has-text("Title")')

// CSS selectors
page.locator('.ant-card')
page.locator('input[placeholder*="Search"]')

// Role-based (accessibility friendly)
page.locator('role=button[name="Submit"]')
```

## Growing the Test Suite

Future test ideas to implement as needed:

### Next Level (Easy Additions)
- [ ] Click on a collection card → details page loads
- [ ] Modal opens when clicking preview images
- [ ] Dark mode toggle works
- [ ] Browser back/forward navigation

### Advanced (When Ready)
- [ ] Visual regression tests (screenshot comparisons)
- [ ] Accessibility tests (a11y)
- [ ] Mobile viewport tests
- [ ] Performance tests (loading times)
- [ ] Test against built files (not just dev server)

### Integration Tests
- [ ] Multiple filters work together
- [ ] Search + category filter combination
- [ ] Pagination if implemented
- [ ] Sorting if implemented

## CI Integration

The tests are CI-ready:
- Auto-retry on failure (2 retries in CI)
- Runs headless in CI
- HTML report generated
- Screenshots on failure

## Debugging Tips

1. **Use UI mode** - `npm run test:e2e:ui` for visual debugging
2. **Check screenshots** - Failed tests save screenshots to `e2e-screenshots/`
3. **Add `await page.pause()`** - Freezes test execution for inspection
4. **Use headed mode** - See what the browser is doing
5. **Check the HTML report** - `npx playwright show-report`

## Resources

- [Playwright Docs](https://playwright.dev/)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
