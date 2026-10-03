# First-version verification — 3 October 2026

- App unit suite: **65 passed** (`pnpm test`).
- Extension reader and worker suite: **6 passed** (`node --test extension/tests/*.test.cjs`).
- TypeScript and ESLint: passed with no warnings (`pnpm typecheck`, `pnpm lint`).
- JavaScript syntax and diff whitespace checks: passed.
- Optimized Next.js production compilation: passed in a separate test checkout against the local test environment, including the new `/import` route. This check used `next build` directly; it did not run production migration or recipe-repair scripts.
- Unpacked Manifest V3 extension: tested in extension-capable Chromium using Playwright. Seven browser scenarios passed: automatic metadata detection and badge; duplicate and multiple recipe handling; suggestions on/off; dismissal; email sign-in and draft handoff; real save plus database verification and reload; microdata, malformed metadata, URL fallback, dynamic metadata and invalid transfer recovery. No browser runtime errors occurred.
- Tests created one temporary chef per run in the isolated loopback `recipe_buddy_test` database, verified the saved original recipe, and removed that chef's data. No production account or production database was used.
- Popup, browser suggestion and editor renders were inspected, including the 390px editor and a check for horizontal overflow. Screenshots and the browser report are under `test-results/extension/` (ignored by Git).
- Complete metadata imports and saving the original were verified with the Groq key disabled. Automatic app translations remain pending without that key, as in the existing app.

Not yet verified: live deployment, Chrome Web Store installation, real Google OAuth (disabled in the local fixture), and recipe coverage across arbitrary publishers. Ingredient lines remain verbatim in the ingredient-name field; ambiguous yields need user review. See README for installation, permissions and limitations.

The ZIP at `test-results/recipe-buddy-extension.zip` contains the manifest, bundled local scripts/styles, popup and icons. Extract it and choose the extracted folder with **Load unpacked**, or load the repository's `extension/` folder directly. The live Recipe Buddy destination needs the new app import route deployed before it can receive these drafts.
