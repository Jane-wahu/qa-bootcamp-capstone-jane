# QA Bootcamp Capstone – Toolshop

## Project Overview

This project tests the product search, filtering and sorting features of the Toolshop website using manual testing and Playwright automation with TypeScript.

The aim is to identify risks, verify requirements and provide evidence for a release recommendation.

## Prerequisites

- Node.js (current LTS version)
- Git

## How to Run the Tests

Clone this repository and open the project folder:

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane

Run the following three commands from the project folder:

```bash
npm ci
npx playwright install chromium
npm test
```

The tests use the standard live Toolshop environment.

- Website: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com

Optional environment settings are available in `.env.example`.

Never commit your personal `.env` file.

## Automated Test Coverage

| Test file | Scenario | Coverage |
|---|---|---|
| `tests/smoke.spec.ts` | Smoke test | Verifies that the Toolshop home page loads successfully. |
| `tests/search-partial.spec.ts` | S02 | Verifies that partial search returns all expected matching product names for the selected search term. |
| `tests/search-api.spec.ts` | S03 | Verifies API search results, matching product names and valid prices against the product catalogue. |

## Manual Test Coverage

Manual testing covered:

- Full product name search.
- Category filtering.
- Combined category and price filtering.
- Price range filtering.
- UI and API search result comparison.
- Search combined with filters.
- API category and price filtering.
- Name sorting with an active search.
- Price sorting with active filters.

## Scenario Execution Summary

| Result | Number of scenarios |
|---|---:|
| Total planned scenarios | 23 |
| Automated scenarios | 2 |
| Manually tested scenarios | 10 |
| Passed | 10 |
| Partial passes | 2 |
| Not executed | 11 |

The smoke test is additional to the 23 planned scenarios.

## Known Defects and Observations

No confirmed product defects were identified during the executed scenarios.

Intermittent API and CI failures were observed and investigated.

CI was configured to run tests sequentially to reduce concurrent API requests. Two consecutive successful CI runs followed this change, but the original root cause has not been confirmed.

There are currently no tests marked as expected failures using `test.fail()`.

See [Defect Report and Confidence Gaps](docs/defects.md) for details.

## Coverage Limitations

The following areas remain unverified or only partially verified:

- Exact inclusive price boundaries due to limited test data.
- Eleven medium-priority scenarios that were not executed.
- Sorting across multiple result pages.
- Equal-price sorting behaviour.
- Mobile and accessibility testing.
- Search performance under different conditions.
- Long-term stability of the intermittent API and CI failures.

The automated suite covers selected high-priority scenarios and does not represent complete feature coverage.

## Project Structure

| Folder or file | Purpose |
|---|---|
| `tests/` | Automated UI, API and smoke tests. |
| `pages/` | Page Object Model classes. |
| `docs/` | Test plan, defect reports and AI usage documentation. |
| `scripts/` | Environment and API connectivity checks. |
| `.github/workflows/` | GitHub Actions CI configuration. |
| `playwright.config.ts` | Playwright test configuration. |

## Continuous Integration

GitHub Actions runs the automated tests using Chromium.

Tests run sequentially in CI, and the Playwright HTML report is uploaded as an artifact.

[View GitHub Actions](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions)

## Supporting Documentation

- [Test Plan](docs/test-plan.md)
- [Defect Report](docs/defects.md)
- [AI Usage Log](docs/ai-log.md)

## Author

Jane W. Kitavi

QA Bootcamp – Week 4 Capstone
