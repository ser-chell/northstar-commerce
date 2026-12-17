# Northstar Commerce Engineering Guidelines

When fixing a bug or implementing a change in this repository:

*(Note: Read-only triage agents inspect code only; coding/Cloud Agents run tests and open PRs.)*

1. Keep changes minimal, focused, and strictly typed.
2. Add or update unit tests in `src/services/*.test.ts` covering the regression.
3. Run `npm run check`, `npm test`, and `npm run verify:checkout` before finishing.
4. `npm run verify:checkout` writes a markdown proof artifact to `/opt/cursor/artifacts/checkout-verification.md` when running in a Cursor Cloud Agent VM. Include the passing test summary and checkout verification results in your pull request description.
