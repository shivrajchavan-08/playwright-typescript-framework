# Debugging Failed Playwright Tests

When a test fails, do not re-run it blindly and do not add a fixed sleep.
Use the artifacts this framework already keeps on failure — trace,
screenshot, and video (see `playwright.config.ts`) — and work through
the failure in this order.

## 1. Read the error first

The error message usually tells you which kind of failure it is:

- **Timeout waiting for an element** — the element never appeared, or the
  locator no longer matches. Check the locator strategy in
  `docs/locator-strategy.md` before changing anything.
- **Assertion failed** — the element was found, but its text, value, or
  state was not what the test expected. This can be a real bug.
- **Navigation / network error** — the page or an API call did not load.
  Check the network log produced by the helpers in `utils/`.

## 2. Open the trace

The trace is a step-by-step recording of the run: DOM snapshots before
and after every action, network requests, and console logs.

```bash
npx playwright show-trace <path-to-trace.zip>
```

In the trace viewer, check:

1. The DOM snapshot at the failing step — was the element actually
   present and visible?
2. The network tab — did a request fail, or return unexpected data?
3. The console — is there a JavaScript error on the page?

## 3. Compare screenshot and video

The screenshot shows the exact moment of failure; the video shows how
the test got there. A common pattern: a modal, banner, or loading
spinner is covering the element the test tried to click.

## 4. Reproduce locally, headed

```bash
npm run test:headed
```

Run only the failing spec while debugging, and use Playwright's debug
mode to step through actions one by one:

```bash
PWDEBUG=1 npx playwright test tests/<spec>.spec.ts
```

## 5. Fix the cause, not the symptom

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Element found sometimes, not always | Page not finished loading | Wait for a visible state with `expect(locator).toBeVisible()` |
| Click intercepted by another element | Overlay, modal, or banner | Dismiss or wait for the overlay to disappear |
| Text assertion mismatch | Dynamic or localized text | Assert on a stable part, or use a role-based locator |
| Passes alone, fails in the full suite | Shared state between tests | Keep tests independent; do not depend on another test's data |
| Session expired mid-run | Saved auth state is stale | Re-run the auth setup so `.auth/user.json` is refreshed |

## Checklist before pushing a fix

- [ ] The failing test passes locally, headed and headless
- [ ] No fixed sleeps (`waitForTimeout`) were added as a "fix"
- [ ] The full suite still passes, not only the one spec
- [ ] If it was a real application bug, it is reported — not hidden by
      weakening the assertion
