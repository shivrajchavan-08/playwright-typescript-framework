# Playwright Locator Strategy

How I choose locators in Playwright (TypeScript) so tests stay readable and do not break on small UI changes.

## Priority order

1. **Role** — `page.getByRole('button', { name: 'Submit' })`
   Best default. Matches how a user and assistive tech see the page.
2. **Label** — `page.getByLabel('Email')`
   For form fields with a proper `<label>`.
3. **Placeholder** — `page.getByPlaceholder('Search...')`
4. **Text** — `page.getByText('Welcome back')`
   Good for headings and messages. Use `{ exact: true }` when needed.
5. **Test id** — `page.getByTestId('checkout-button')`
   Use when there is no stable accessible name. Agree the id with developers first.

## Avoid

- Long CSS chains like `div > div:nth-child(3) > span` — they break when layout changes.
- XPath tied to page structure, unless there is no other option.
- Locators based only on styling classes (`.btn-primary`) — classes change for design reasons.

## Example

```ts
import { test, expect } from '@playwright/test';

test('user can log in', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('user@example.com');
  await page.getByLabel('Password').fill('secret');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
```

## Tips to reduce flakiness

- Prefer Playwright's auto-waiting assertions (`expect(locator).toBeVisible()`) over fixed sleeps.
- Scope locators inside a section when text repeats: `page.getByRole('dialog').getByRole('button', { name: 'Save' })`.
- If a locator matches more than one element, make it more specific instead of using `.first()` blindly.
