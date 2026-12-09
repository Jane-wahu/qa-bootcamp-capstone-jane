# Defect Report and Confidence Gaps

## 1. Testing Information

- Project: Toolshop Search, Filtering and Sorting
- Testing date: 9 December 2026
- Environment: Live Toolshop practice website
- Website: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com
- Browser: Google Chrome
- Testing methods: Manual UI, manual API and automated testing

## 2. Confirmed Product Defects

No product defects were confirmed during the executed scenarios.

However, this does not mean that the application is completely defect-free. Some requirements remain partially verified, and several planned scenarios have not been executed.

## 3. Unexpected Results and Investigations

### OBS-01 – Intermittent API HTTP 500 Errors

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

### OBS-02 – Unusual Product in the Hammer Category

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

### OBS-03 – Incorrect API Category Verification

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

### OBS-04 – Unexpected Combined Search and Filter Results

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

## 4. Testing Summary

| Metric | Result |
|---|---:|
| Total planned scenarios | 23 |
| High-priority scenarios | 12 |
| Executed scenarios | 12 |
| Passed scenarios | 10 |
| Partial passes | 2 |
| Failed scenarios | 0 |
| Unexecuted scenarios | 11 |
| Confirmed product defects | 0 |
| Overall execution coverage | 52.2% |

## 5. Remaining Confidence Gaps

| Confidence Gap | Related Scenario | Risk | Recommended Next Action |
|---|---|---|---|
| Exact UI price boundaries | S05 | Products at the minimum or maximum price might be incorrectly excluded. | Test using products priced exactly at the selected boundaries. |
| Exact API price boundaries | S19 | The inclusive price requirement remains partially verified. | Identify suitable boundary test data and repeat the API checks. |
| Sorting across multiple pages | S22, S23 | Sorting might work on one page but not across the complete result set. | Repeat sorting with a larger matching product set. |
| Equal-price sorting | S23 | Products with identical prices may have inconsistent ordering. | Confirm the expected tie-breaking behaviour with the product owner. |
| Intermittent API errors | S05 | Catalogue retrieval may occasionally fail. | Monitor for recurrence and investigate if reproduced. |
| Changing catalogue data | S04, S13, S18 | Expected product counts may change between executions. | Retrieve current test data dynamically before comparisons. |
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

No confirmed product defects were identified, but the current evidence does not establish that every release requirement has passed.

The remaining risks should be considered when preparing the final release recommendation.

## 8. Supporting Documentation

- Test plan: [test-plan.md](test-plan.md)
- AI usage log: [ai-log.md](ai-log.md)
- UI automated test: [search-partial.spec.ts](../tests/search-partial.spec.ts)
- API automated test: [search-api.spec.ts](../tests/search-api.spec.ts)
- GitHub Actions: https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions
- Manual testing evidence: Notion – Manual Testing and High-Priority Scenario Results – Day 19
