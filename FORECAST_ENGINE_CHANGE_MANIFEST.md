# Forecast engine integration manifest

This release integrates Backend B's baseline forecast engine into the supplied backend snapshot while preserving all other project files as supplied.

## Existing files changed by this integration

- `package.json` — adds forecast utility/API test commands and includes the API schema test in `test:app`.
- `src/routes/index.js` — imports and mounts the coordinator-only forecast endpoints in the existing API router.

## New files

- `src/controllers/forecastRun.controller.js`
- `src/services/forecastRulesEngine.service.js`
- `src/services/forecastRulesEngine.utils.js`
- `src/utils/academic-calculations.js`
- `scripts/test-forecast-utils.js`
- `scripts/test-forecast-api.js`
- `docs/forecast-engine-backend-b.md`

No existing SQL query, migration, seed, student service, teammate controller/service, or teammate test file was edited by this integration. Shared SQL files are consumed as supplied; historical rates use a separate parameterized query where the existing aggregate does not satisfy the strict-before-cutoff and INC-denominator rules.

## Verification status

- Forecast utility tests: 21 passed, including empirical-model tests.
- JavaScript syntax checks: passed for all added/modified JavaScript files.
- API schema tests: included in the project test commands but could not be executed in this environment because dependency installation did not complete (`zod` was unavailable).
- PostgreSQL end-to-end forecast run: not executed; this environment has no PostgreSQL client/server or working project database connection.

## Custom model change (2026-11-29)

The active forecast path now uses `evaluateEmpiricalForecastPair` and historical eligible-opportunity rates rather than forcing all eligible official-sheet rows to `p = 1`. The original `evaluateForecastPair` remains in place for legacy comparison. The custom model has unit/syntax coverage but has not been run against the user's PostgreSQL database or validated by historical backtesting.
