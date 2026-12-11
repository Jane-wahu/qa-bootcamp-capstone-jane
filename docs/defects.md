# Defect Report and Confidence Gaps

## 1. Testing Information

- Project: Toolshop Search, Filtering and Sorting
- Testing dates: 9-11 December 2026
- Environment: Live Toolshop practice website
- Website: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com
- Browsers: Google Chrome and Playwright Chromium
- Testing methods: Manual UI, manual API and automated testing
- CI environment: GitHub Actions, Ubuntu

## 2. Confirmed Product Defects

No product defects were confirmed during the executed scenarios.

However, this does not mean that the application is completely defect-free. Some requirements remain partially verified, several planned scenarios have not been executed, and intermittent CI failures were observed.

## 3. Unexpected Results and Investigations

### OBS-01 - Intermittent API HTTP 500 Errors

**Related scenario:** S05

**Steps:**

1. Retrieve catalogue products through the GET /products endpoint.
2. Request subsequent catalogue pages.
3. Observe the API responses.

**Expected result:**

Successful catalogue retrieval with HTTP 200 responses.

**Actual result:**

Two HTTP 500 errors occurred during the initial catalogue retrieval.

A later attempt using improved error handling successfully retrieved all six catalogue pages.

**Classification:** Intermittent API error.

**Status:** Not reproduced during the retry.

**Impact:**

Intermittent API errors could affect catalogue availability and the reliability of testing.

**Limitation:**

The underlying cause was not established. Further investigation would be needed if the error occurs again.

**Evidence:**

- day19-s05-api-500-initial-error.png
- day19-s05-api-recovery-success.png

### OBS-02 - Unusual Product in the Hammer Category

**Related scenario:** S04

**Observation:**

A product with a pliers image appeared under the Hammer category.

The product details identified it as a synthetic product provisioned by Test Data Orchestration.

**Classification:** Test data anomaly.

**Status:** Investigated. No filtering defect confirmed.

**Impact:**

Synthetic or changing test data may affect expected product counts and make comparisons less reliable.

**Evidence:**

- day19-s04-hammer-category-baseline.png
- day19-s04-category-anomaly-investigation.png

### OBS-03 - Incorrect API Category Verification

**Related scenario:** S18

**Observation:**

The initial verification incorrectly reported seven products as belonging to the wrong category.

**Cause:**

The verification command checked category_id instead of the nested category.id field.

**Correction:**

The actual JSON response was inspected, and the verification command was corrected.

**Result:**

All seven returned products belonged to the requested category.

**Classification:** Test verification error, not a product defect.

**Status:** Resolved.

**Evidence:**

- day19-s18-api-category-filter.png

### OBS-04 - Unexpected Combined Search and Filter Results

**Related scenario:** S14

**Observation:**

The initial attempt returned six products instead of the expected two products.

**Possible cause:**

The search might not have been submitted before applying the filters.

**Correction:**

The search was submitted and the active search heading was verified before applying the category and price filters.

**Result:**

The expected two products were returned.

**Classification:** Suspected test execution error.

**Status:** Expected behaviour verified on retry. No product defect confirmed.

**Evidence:**

- day19-s14-search-baseline.png
- day19-s14-search-combined-filters.png

### OBS-05 - Intermittent CI Execution Failures

**Related scenarios:** S02 and S03

**Environment:**

- GitHub Actions
- Ubuntu runner
- Playwright Chromium
- Live Toolshop website and API
- Initial commit: 6a673d3
- Initial workflow: Playwright Tests #13

**Steps:**

1. Push the final Day 19 documentation updates to the main branch.
2. Allow GitHub Actions to execute the automated test suite.
3. Review the failed test logs.
4. Rerun the failed workflow without changing the test code.
5. Compare the results from both attempts.

**Expected result:**

All three automated tests should pass.

The catalogue should be retrieved successfully, and the UI and API search results should contain all matching products without unrelated products.

The search expectation is based on the product owner clarification that partial search should match anywhere in the product name, regardless of capitalisation.

**Actual result - First attempt:**

- S02 failed after reaching the 30-second test timeout.
- S03 failed after reaching the 30-second test timeout.
- Both failures occurred during catalogue retrieval.
- The smoke test passed.
- Overall result: 1 passed, 2 failed.

**Actual result - Second attempt:**

- S03 passed.
- The smoke test passed.
- S02 failed because the displayed product names did not match the expected product names.
- Expected matching products: 4.
- Actual displayed products: 9.
- The assertion timed out after five seconds.
- Overall result: 2 passed, 1 failed.

**Expected products for S02:**

- Combination Pliers
- Long Nose Pliers
- Pliers
- Slip Joint Pliers

**Additional unexpected products:**

- Bolt Cutters
- Claw Hammer
- Claw Hammer with Shock Reduction Grip
- Hammer
- Thor Hammer

**Investigation:**

The following files were reviewed:

- tests/search-partial.spec.ts
- pages/SearchPage.ts
- playwright.config.ts
- .github/workflows/playwright.yml

The existing product comparison assertion was retained because it correctly checks for missing and unexpected products.

Both S02 and S03 retrieve the complete catalogue from the live API. Running these tests concurrently may increase simultaneous requests to the API.

Another possible weakness is that the UI search heading may update before the filtered product results finish loading. The SearchPage method does not explicitly wait for the search API response.

Neither possible cause was conclusively established.

**Corrective action:**

The GitHub Actions workflow was updated to execute the tests sequentially using one worker.

Previous command:

    npm test -- --reporter=list,html

Updated command:

    npm test -- --workers=1 --reporter=list,html

No test assertions were removed or weakened.

No fixed waits, additional retries, increased timeouts or expected-failure annotations were introduced.

**Recovery verification:**

- Commit: 2e98238
- Workflow: Playwright Tests #14
- Workers: 1
- Total tests: 3
- Passed: 3
- Failed: 0
- Skipped: 0
- Test execution duration: 10.7 seconds
- Workflow duration: 1 minute 8 seconds

| Test | Result | Duration |
|---|---|---|
| S03 - API search | PASS | 2.5 seconds |
| S02 - UI partial search | PASS | 5.1 seconds |
| Smoke test | PASS | 1.6 seconds |

Both search tests successfully checked six catalogue pages containing 50 products.

The expected and actual search results matched in both tests.

**Classification:** Intermittent test execution and CI reliability issue. No confirmed product defect.

**Status:** Successful recovery observed. Root cause remains unconfirmed.

**Impact:**

Intermittent failures reduce confidence in automated test reliability and may make genuine product failures more difficult to distinguish from test or environment problems.

**Remaining risk:**

One successful sequential execution does not prove that concurrency caused the failures or that the issue has been permanently resolved.

If the issue occurs again, investigate the UI search network response, catalogue request durations and product result synchronisation.

**Evidence:**

- day19-final-ci-timeout-failure.png
- day19-final-ci-search-mismatch.png
- day19-ci-recovery-summary.png
- day19-ci-recovery-tests-passed.png

**Successful CI execution:**

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48408504295/job/148677301905

### OBS-06 - Day 20 Fresh Clone UI Search Timeout

**Related scenario:** S02

**Environment:**

- Windows local fresh clone
- Playwright Chromium
- Commit: ac3e19f
- Live Toolshop website and API

**Steps:**

1. Clone the repository into a new folder.
2. Run npm ci.
3. Run npx playwright install chromium.
4. Run npm test.
5. Review the failed test and Playwright error context.

**Expected result:**

The partial search for "pli" should display all four matching products without unrelated products.

**Actual result:**

- S03 API search passed.
- The smoke test passed.
- S02 exceeded the 30-second test timeout.
- The product-name locator did not find a visible product.
- Overall result: 2 passed, 1 failed.
- Total execution time: 31.6 seconds.

**Investigation:**

The Playwright error context showed that the search heading displayed "Searched for: pli".

However, product names were missing, several product headings were empty, and the category and brand options were not populated.

The failure occurred at line 70 of tests/search-partial.spec.ts while waiting for the first product name to become visible.

Possible causes include delayed API responses, incomplete product loading or UI synchronisation issues.

The underlying cause was not established.

**Controlled recovery:**

The suite was executed sequentially using:

    npm test -- --workers=1

All three tests passed in 28.5 seconds.

The catalogue contained 50 products across six pages. The expected and actual search results contained four matching products.

No test code, assertions or timeouts were changed.

**Classification:** Intermittent UI search and automated execution reliability issue.

**Status:** Successful recovery observed. Root cause remains unresolved.

**Impact:**

Customers might experience missing or delayed search results if the observed behaviour also occurs during normal shopping.

The automated test failure alone does not establish whether the underlying problem is in the product, test synchronisation or live environment.

**Evidence:**

- day20-final-fresh-clone-test-failure.png
- day20-fresh-clone-sequential-tests-passed.png

### OBS-07 - Recurring CI Search Result Mismatch

**Related scenario:** S02

**Environment:**

- GitHub Actions
- Ubuntu runner
- Playwright Chromium
- Commit: ac3e19f
- Workflow: Playwright Tests #17
- Sequential execution using one worker

**Expected result:**

The UI should return only the four products matching the partial search term "pli".

**Actual result - Attempt 1:**

- S03 API search passed.
- The smoke test passed.
- S02 failed at the product comparison assertion.
- Expected matching products: 4.
- Actual displayed products: 9.
- Overall result: 2 passed, 1 failed.
- Total test execution time: 15.1 seconds.

**Unexpected products:**

- Bolt Cutters
- Claw Hammer
- Claw Hammer with Shock Reduction Grip
- Hammer
- Thor Hammer

**Investigation:**

The mismatch was similar to the failure observed during Day 19 CI run 13.

The failure occurred despite sequential execution being enabled.

This shows that sequential execution has not eliminated the intermittent reliability issue.

The existing assertion was retained because it correctly detected unexpected products.

**Controlled recovery - Attempt 2:**

The same workflow was rerun once without changing the code.

| Test | Result | Duration |
|---|---|---|
| S03 - API search | PASS | 4.6 seconds |
| S02 - UI partial search | PASS | 5.9 seconds |
| Smoke test | PASS | 345 milliseconds |

- Overall result: 3 passed.
- Workers: 1.
- Test execution duration: 14.8 seconds.
- Workflow duration: 1 minute 18 seconds.
- Catalogue pages checked: 7.
- Catalogue products checked: 55.
- Expected matching products: 4.
- Actual matching products: 4.

The catalogue had changed since the earlier local execution, which contained 50 products across six pages.

Dynamic catalogue retrieval allowed the tests to calculate the expected results without relying on a fixed product count.

**Classification:** Recurring intermittent UI search and CI reliability issue.

**Status:** Successful recovery observed, but the issue remains unresolved.

**Impact:**

Intermittent search results reduce confidence in release readiness and make it difficult to distinguish product failures from test or environment problems.

**Recommended next actions:**

- Investigate the UI search network response.
- Compare catalogue and search request durations.
- Investigate whether the search heading updates before the filtered results are ready.
- Capture network and browser diagnostic evidence during future failures.
- Retain the existing product comparison assertions.
- Avoid treating a successful rerun as proof of a permanent fix.

**Evidence:**

- day20-ci-run17-test-failure.png
- day20-ci-run17-recovery-summary.png
- day20-ci-run17-recovery-tests-passed.png

**CI execution:**

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827

**Failed first attempt:**

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827/job/149886752885

## 4. Testing Summary

| Metric | Result |
|---|---:|
| Total planned scenarios | 23 |
| High-priority scenarios | 12 |
| Executed scenarios | 12 |
| Passed scenarios at latest verification | 10 |
| Partial passes | 2 |
| Failed scenarios at latest verification | 0 |
| Unexecuted scenarios | 11 |
| Confirmed product defects | 0 |
| Overall execution coverage | 52.2% |

The scenario results reflect the latest successful verification. Earlier and recurring intermittent automated failures are retained under OBS-05, OBS-06 and OBS-07. S02 passed at the latest verification but remains intermittently unreliable.

The smoke test is an additional automated environment check and is not counted as one of the 23 planned scenarios.

## 5. Remaining Confidence Gaps

| Confidence Gap | Related Scenario | Risk | Recommended Next Action |
|---|---|---|---|
| Exact UI price boundaries | S05 | Products at the minimum or maximum price might be incorrectly excluded. | Test using products priced exactly at the selected boundaries. |
| Exact API price boundaries | S19 | The inclusive price requirement remains partially verified. | Identify suitable boundary test data and repeat the API checks. |
| Sorting across multiple pages | S22, S23 | Sorting might work on one page but not across the complete result set. | Repeat sorting with a larger matching product set. |
| Equal-price sorting | S23 | Products with identical prices may have inconsistent ordering. | Confirm the expected tie-breaking behaviour with the product owner. |
| Intermittent API errors | S05 | Catalogue retrieval may occasionally fail. | Monitor for recurrence and investigate if reproduced. |
| Changing catalogue data | S04, S13, S18 | Expected product counts may change between executions. | Retrieve current test data dynamically before comparisons. |
| Intermittent CI failures | S02, S03 | Automated results may be unreliable when API or UI responses are delayed. | Retain sequential execution as a mitigation and investigate the recurring failures using network and browser diagnostic evidence. |
| UI search synchronisation | S02 | The test may observe catalogue products before filtered results finish loading. | Investigate the search network response and product rendering because the mismatch has recurred. |
| Unexecuted medium-priority scenarios | S07, S08, S09, S10, S11, S12, S15, S16, S17, S20, S21 | Additional defects may remain undiscovered. | Execute the remaining scenarios in risk order. |

## 6. Outstanding Product Owner Decisions

The following areas remain undecided:

- Sorting behaviour when products have equal prices.
- Maximum supported search length.
- Mobile testing requirements.
- Accessibility testing requirements.

These areas should not be treated as fully confirmed requirements until clarification is received.

## 7. Confidence Assessment

The executed tests provide evidence that the main search, filtering and sorting features work for the tested data.

However, two high-priority scenarios remain partially verified because exact price boundary values were unavailable. Eleven medium-priority scenarios have not been executed.

Sorting was also verified using single-page result sets, leaving multi-page sorting behaviour unverified.

The automated suite passed during the latest sequential local execution and the second attempt of CI run 17.

However, the initial Day 20 fresh clone execution and the first attempt of CI run 17 both failed. These failures occurred without changes to the automated test code.

The successful recovery executions do not establish that the underlying reliability issue has been permanently resolved.

No confirmed product defects were identified, but the current evidence does not establish that every release requirement has passed.

The current release recommendation is HOLD because exact price boundary requirements remain partially verified and intermittent search reliability issues require further investigation.

## 8. Supporting Documentation

- Test plan: [test-plan.md](test-plan.md)
- AI usage log: [ai-log.md](ai-log.md)
- UI automated test: [search-partial.spec.ts](../tests/search-partial.spec.ts)
- API automated test: [search-api.spec.ts](../tests/search-api.spec.ts)
- CI workflow: [playwright.yml](../.github/workflows/playwright.yml)
- GitHub Actions: https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions
- Successful recovery CI execution: https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48408504295/job/148677301905
- Manual testing evidence: Notion - Manual Testing and High-Priority Scenario Results - Day 19
- CI investigation evidence: Notion - Fresh Clone and Final CI Verification - Day 19
- Release recommendation: [release-recommendation.md](release-recommendation.md)
- Day 20 CI verification: https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827
