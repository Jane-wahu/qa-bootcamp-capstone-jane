# Toolshop Release 2.4 – Test Plan

Author: Jane W. Kitavi
Date: 9 December 2026
Status: Day 19 preparation – product owner answers reviewed; test execution pending
Updated: 9 December 2026 (working ahead of Day 19)

## 1. Scope

The purpose of this test plan is to verify that shoppers can search, filter and sort products accurately, quickly and easily.

### UI Testing

The following areas are in scope:

- Product search using full and partial names.
- Search using capital letters, empty inputs, spaces and special characters.
- Category filtering.
- Price range filtering, including boundary values.
- Combined category and price filtering.
- Search combined with filters.
- Sorting by name in ascending and descending order.
- Sorting by price from low to high and high to low.
- Sorting and filtering across multiple pages.
- Sorting while search terms are active.
- Sorting while category and price filters are active.
- No matching results and user feedback.
- Basic response time observations.

### API Testing

- Product search through the API.
- Category filtering.
- Price range filtering.
- Sorting by name and price.
- HTTP response status and response body validation.
- Pagination and result accuracy.

### UI and API Consistency

- Compare equivalent search results.
- Verify consistency of product names, prices and result counts.

Testing will include manual exploration, positive testing, negative testing, boundary testing and UI and API automation.

## 2. Exclusions

| Excluded area | Reason |
|---|---|
| Registration and login | Outside the release requirements. |
| Shopping cart | The release focuses on finding products. |
| Checkout and payments | Outside the project brief. |
| Order management | Not part of search, filtering or sorting. |
| User profile management | Not related to the release requirements. |
| Brand and rental filtering | Not specifically requested in the brief. |
| Security and penetration testing | Requires additional tools, permission and time. |
| Load and stress testing | Outside the available testing time. |
| Full cross-browser testing | Chromium will be prioritised. |
| Full mobile and accessibility testing | Detailed requirements have not been provided. |
| Database and source code testing | The underlying database and source code are unavailable. |
| Intentionally buggy Toolshop version | Does not represent the intended live testing environment. |

## 3. Confirmed Requirements and Remaining Assumptions

### Confirmed requirements

| ID | Requirement | Source |
|---|---|---|
| A01 | Full or partial search matches anywhere in the product name. | Product owner answers |
| A02 | Search is case-insensitive. | Product owner answers |
| A03 | Empty search shows the full catalogue. | Product owner answers |
| A04 | Leading and trailing spaces are ignored; special characters are plain text and must never break the page. | Product owner answers |
| A05 | Both price boundaries are inclusive. | Product owner answers |
| A06 | Search, category and price conditions apply together. | Product owner answers |
| A07 | Sorting applies to all results, across pages. | Product owner answers |
| A08 | No results must show a clear message, never a blank page. | Product owner answers |
| A14 | Results should load within about two seconds under normal conditions. | Product owner answers |

### Remaining assumptions

| ID | Assumption | Reason |
|---|---|---|
| A09 | Out-of-stock products may appear if availability is clear. | Not addressed. |
| A10 | UI and API results should agree under equivalent conditions. | Not explicitly confirmed. |
| A11 | The standard live Toolshop website and corresponding API represent release 2.4. | Environment assumption. |
| A12 | The live catalogue may change during testing. | Test data is not controlled. |
| A13 | Equal-price products may appear in either order. | Tie-breaking not decided. |
| A15 | No specific maximum search length is assumed. | Maximum length not decided. |
| A16 | Sorting preserves active search terms and filters. | Not explicitly confirmed. |
| A17 | Full mobile and accessibility testing remain outside the planned scope. | Requirements not decided. |

Original IDs are retained for traceability. Confirmed requirements are no longer treated as assumptions.

## 4. Risks

The following risks are ranked according to their estimated likelihood and impact.

| Rank | Risk | Likelihood | Impact | Reason | Test idea |
|---|---|---|---|---|---|
| 1 | Incorrect or missing search results | High | High | Shoppers may fail to find available products, causing lost sales. | Search using full and partial product names. |
| 2 | Incorrect combined filtering | Medium | High | Products may appear outside the selected category or budget. | Apply category and price filters together, then combine them with search. |
| 3 | Incorrect price boundaries | Medium | High | Suitable products may be excluded or expensive products included. | Test below, at and above price boundaries. |
| 4 | UI and API inconsistency | Medium | High | Shoppers may receive inaccurate product information. | Compare equivalent UI and API search results. |
| 5 | Incorrect category filtering | Medium | High | Shoppers may see unrelated products. | Select a category and verify the results. |
| 6 | Incorrect sorting across pages | Medium | Medium | Shoppers may miss cheaper or relevant products. | Verify sorting within and across pages. |
| 7 | Incorrect handling of search inputs | Medium | Medium | Valid products may not be found, or special characters may break the page. | Test capital letters, spaces and special characters. |
| 8 | Slow result loading | Medium | Medium | Shoppers may become frustrated and leave. | Measure repeated response times against the approximate two-second expectation under normal conditions. |
| 9 | Unclear no-results feedback | Low | Medium | Shoppers may think the website is broken. | Search for a nonexistent product. |
| 10 | Inconsistent ordering of equal prices | Low | Low | Product ordering may appear inconsistent. | Check price order while allowing either order for equal prices (A13). |

The ratings represent possible risks, not confirmed defects or measured failure rates.

### Risk Ranking Justification

Incorrect search results are ranked first because search is one of the main ways shoppers find products.

Combined filtering is ranked second because shoppers may depend on category and price filters to find products that meet their needs.

Price boundaries are ranked third because incorrect boundaries may exclude suitable products or include products outside the shopper's budget.

Although several risks have the same likelihood and impact, their ranking considers how directly they affect shoppers' ability to find suitable products.

Sorting remains important, but correct sorting cannot compensate for incorrect or missing search results.

### Additional Risk Identified During the Workshop

| Risk | Likelihood | Impact | Reason | Test idea |
|---|---|---|---|---|
| Sorting removes active search terms or filters | Medium | High | Shoppers may receive unrelated products or products outside their selected budget. | Apply search or filters, then sort and verify that the original conditions remain active. |

## 5. Scenarios

The following scenarios cover positive, negative, boundary, integration and basic performance testing.

Expected results are based on the project brief, product owner answers, API documentation and remaining documented assumptions.

Confirmed requirements and remaining assumptions are listed in Section 3.

| ID | Scenario | Steps | Expected result | Source | UI/API | Automate? |
|---|---|---|---|---|---|---|
| S01 | Search using a full product name | Identify an existing product, enter its full name and submit the search. | The matching product appears in the results. | Project brief | UI | No – manual |
| S02 | Search using a partial product name | Confirm that products containing "pli" exist. Search for "pli" and inspect all results. | At least one result appears and returned product names contain the search term. Known matching products are not incorrectly excluded. | A01 (product owner answers: A01) | UI | Yes |
| S03 | Search through the API | Send GET /products/search with q=pliers. Inspect the status, response body and all result pages. | HTTP 200 is returned. The response contains matching products with valid names and prices. At least one result appears if matching products exist. Known matching products are not incorrectly excluded. | API documentation, project brief and A01 (product owner answers: A01) | API | Yes |
| S04 | Combined category and price filtering | Select Hammer and set the price range to $1–$20. Inspect all result pages. | Returned products belong to the selected category and fall within the selected price range. Known matching products are not incorrectly excluded. | A05 and A06 (product owner answers: A05, A06) | UI | Optional – manual first |
| S05 | Price boundary filtering | Identify products priced below, exactly at and above selectable price boundaries. Apply the price filter and inspect the results. | Products exactly at the boundaries are included. Products outside the range are excluded. | A05 (product owner answers: A05) | UI | No – manual |
| S06 | UI and API search consistency | Search for the same term through the UI and API under equivalent conditions. Compare all matching results. | Product names, prices and total result counts are consistent. | A10 | UI and API | No – manual |
| S07 | Search for a nonexistent product | Use a search term that does not match any current product. | No matching products are displayed and a clear message appears. | A08 (product owner answers: A08) | UI | No – manual |
| S08 | Sort products by price ascending | Select price ascending and inspect prices within and across result pages. | Prices are arranged from lowest to highest throughout the results. | Project brief and A07 (product owner answers: A07) | UI | No – manual |
| S09 | Case-insensitive search | Search for "pliers", "PLIERS" and "Pliers". Compare the matching product sets. | All three searches return equivalent matching products when the catalogue remains unchanged. | A02 (product owner answers: A02) | UI | No – manual |
| S10 | Empty search | Clear the search input and submit an empty search without active filters. | The full catalogue is displayed with no active filters. | A03 (product owner answers: A03) | UI | No – manual |
| S11 | Search with extra spaces | Search for "pliers" and then repeat the search with leading and trailing spaces. | Both searches return equivalent matching products when the catalogue remains unchanged. | A04 (product owner answers: A04) | UI | No – manual |
| S12 | Search with special characters | Enter special characters such as @#$% and submit the search. | The input is treated as literal text; matching results or a clear no-results message appear, and the page remains functional without an application error. | A04 (product owner answers: A04) | UI | No – manual |
| S13 | Category filtering | Select an existing product category without other active filters. Inspect all result pages. | Returned products belong to the selected category and known matching products are not incorrectly excluded. | Project brief | UI | No – manual |
| S14 | Search combined with filters | Search for an existing product name or partial name, select a relevant category and apply a price range. | Returned products satisfy the search term, selected category and price range together. | A01, A05 and A06 (product owner answers: A01, A05, A06) | UI | No – manual |
| S15 | Sort products by name ascending | Select name ascending and inspect product names within and across result pages. | Product names are arranged in ascending alphabetical order. | Project brief and A07 (product owner answers: A07) | UI | No – manual |
| S16 | Sort products by name descending | Select name descending and inspect product names within and across result pages. | Product names are arranged in descending alphabetical order. | Project brief and A07 (product owner answers: A07) | UI | No – manual |
| S17 | Sort products by price descending | Select price descending and inspect prices within and across result pages. | Prices are arranged from highest to lowest. Products with equal prices are allowed in either order until clarified. | Project brief, A07 and A13 (product owner answers: A07) | UI | No – manual |
| S18 | API category filtering | Retrieve a valid category ID dynamically. Send GET /products using the documented by_category parameter. Inspect all result pages. | HTTP 200 is returned and the products belong to the requested category. | API documentation and project brief | API | No – manual |
| S19 | API price range filtering | Send GET /products using between=price,10,20. Inspect product prices across all result pages. | HTTP 200 is returned. Prices fall within the requested range, including both boundaries where matching products exist. | API documentation and A05 (product owner answers: A05) | API | No – manual |
| S20 | API sorting | Send GET /products using the documented sort values name,asc; name,desc; price,asc; and price,desc in separate requests. Inspect ordering across pages. | HTTP 200 is returned for each valid request and products follow the requested sorting order. | API documentation and A07 (product owner answers: A07) | API | No – manual |
| S21 | Basic response time | Measure the time from submitting a search, filter or sort action until the results are displayed. Repeat under similar conditions. | Results load within about two seconds under normal conditions. Record repeated timings and conditions; investigate material delays rather than treating two seconds as a strict cutoff. | Project brief and A14 (product owner answers: A14) | UI | No – manual |
| S22 | Sorting with an active search | Search for "pliers", record matching products, then apply name ascending and descending sorting separately. Inspect all relevant pages. | Products continue to match the search term, the matching product set is preserved when the catalogue is unchanged, and names follow the selected sorting direction. | Project brief, A01, A07 and A16 (product owner answers: A01, A07) | UI | No – manual |
| S23 | Sorting with active category and price filters | Select Hammer and apply a suitable price range. Record matching products, then sort by price ascending and descending separately. Inspect all relevant pages. | Products remain within the selected category and price range, the matching product set is preserved when the catalogue is unchanged, and prices follow the selected sorting direction. | Project brief, A05, A06, A07, A13 and A16 (product owner answers: A05, A06, A07) | UI | No – manual |

### Scenario Coverage Summary

| Testing area | Scenario IDs |
|---|---|
| Product search | S01, S02, S03, S09, S10, S11, S12 |
| Category filtering | S13, S18 |
| Price filtering and boundaries | S05, S19 |
| Combined filtering | S04, S14 |
| UI and API consistency | S06 |
| No matching results | S07 |
| Sorting and pagination | S08, S15, S16, S17, S20 |
| Basic performance | S21 |
| Sorting with active search or filters | S22, S23 |

### Scenario Execution Priorities

| Priority | Scenario IDs | Reason |
|---|---|---|
| High | S01, S02, S03, S04, S05, S06, S13, S14, S18, S19, S22, S23 | Cover search accuracy, filtering, price boundaries and consistency between features. |
| Medium | S07, S08, S09, S10, S11, S12, S15, S16, S17, S20, S21 | Cover sorting, search variations, feedback and basic response time observations. |

Priorities reviewed after product owner clarification. Search and combined filtering remain the highest risks; performance and literal input handling now have clearer expectations.

### Automation Selection and Order

| Order / scenario ID | Scenario | Decision | Reason |
|---|---|---|---|
| 1 – S02 | Partial product search | Automate | Covers the highest-ranked risk through the UI. |
| 2 – S03 | API product search | Automate | Verifies backend search accuracy and response information. |
| 3 – S04 | Combined category and price filtering | Optional automation | Covers the second-highest risk but requires additional implementation. |

S02 and S03 will be prioritised to meet the minimum requirement of one UI and one API automated scenario.

S04 will initially be tested manually. It will be considered for automation after the required tests have been implemented and verified.

S05 will remain manual initially because suitable products and selectable price boundaries must first be identified.

The remaining scenarios are planned for manual testing, subject to available time.

Any scenarios that cannot be executed will be documented as coverage gaps.

### Test Design Considerations

- Verify that matching test data exists before executing positive scenarios.
- Avoid hard-coding product IDs and fixed product counts.
- Check all relevant result pages rather than only the first page.
- Confirm that results are not empty when matching products are known to exist.
- Check that valid matching products are not incorrectly excluded.
- Use a suitable independent catalogue reference where feasible to verify completeness.
- Record any limitations when complete matching results cannot be independently established.
- Record unavailable boundary test data as a coverage limitation.
- Do not treat observed application behaviour as a confirmed requirement.
- Assess repeated timings against the approximate two-second expectation, record conditions and investigate material delays.
- Use reliable, user-facing UI locators.
- Avoid unnecessary fixed waiting times.
- Ensure automated tests can run independently.
- Include meaningful assertions and capture failure evidence.
- Retain and review unresolved assumptions when further clarification becomes available.

All 23 scenarios are currently planned scenarios, not completed test executions.

## 6. Test data and environment

### Testing Environment

| Item | Details |
|---|---|
| Application | Toolshop Practice Website |
| Release under test | Release 2.4 |
| Environment | Standard live Toolshop website |
| Website URL | https://practicesoftwaretesting.com/ |
| API URL | https://api.practicesoftwaretesting.com/ |
| API documentation | https://api.practicesoftwaretesting.com/api/documentation |
| Browser | Chromium |
| Automation framework | Playwright |
| Programming language | TypeScript |
| Version control | Git and GitHub |
| Continuous integration | GitHub Actions |
| Repository | https://github.com/Jane-wahu/qa-bootcamp-capstone-jane |

### Environment and Release Assumption

Testing will be performed against the standard live Toolshop website and its corresponding API.

The version containing intentionally introduced bugs will not be used for this release assessment.

The test plan assumes that the live Toolshop environment represents release 2.4, as documented in assumption A11.

The final release recommendation will be conditional on this assumption.

Before executing tests, the website and API URLs will be checked to ensure that testing is performed against the intended environment.

Any suspected defect must be reproduced in the intended testing environment before being reported as a release defect.

### Test Data

Test data will include:

- Existing product names.
- Partial product names.
- Nonexistent search terms.
- Different capitalisation and spaces.
- Special characters.
- Product categories.
- Current product prices.
- Minimum and maximum price boundaries.
- Products suitable for combined search, filtering and sorting.

### Test Data Considerations

- Product IDs and fixed catalogue counts will not be hard-coded because the live catalogue may change.
- Suitable test data will be identified before executing positive and boundary scenarios.
- Equivalent search and filtering conditions will be used when comparing UI and API results.
- Unavailable test data will be documented as a testing limitation.
- Changes in the live catalogue will be considered when comparing test results.

## 7. Release criteria

The release recommendation will be based on actual test results, defect severity, testing coverage and remaining risks.

### Ship

Recommend shipping when:

- All high-priority scenarios have been executed and passed.
- The main search, category filtering, price filtering and sorting requirements have been verified successfully.
- No unresolved critical or high-severity defects affect the release features.
- At least one UI and one API automated scenario have been implemented successfully.
- The required automated tests pass locally and in GitHub Actions.
- Remaining minor limitations are documented.
- Sufficient evidence is available to support the recommendation.

### Hold

Recommend holding the release when:

- A critical or high-severity defect prevents shoppers from reliably searching, filtering or sorting products.
- A high-priority scenario fails because of a confirmed serious product defect.
- Important release requirements cannot be verified.
- Required automation is incomplete or has unresolved failures that prevent reliable verification.
- There is insufficient evidence to support a safe release recommendation.

### Ship with Known Risks

Recommend shipping with known risks when:

- Core search, filtering and sorting functionality has been verified and works as expected.
- No unresolved critical or high-severity defect prevents the main shopping activities.
- The required UI and API automated tests pass locally and in CI.
- Remaining lower-severity defects or coverage gaps do not prevent the main shopping activities.
- Remaining risks, their impact and recommended follow-up actions are clearly documented for the product owner.

### Evidence Required

The final recommendation will be supported by:

- Manual test execution results.
- UI and API automated test results.
- GitHub Actions results.
- Defect reports and supporting evidence.
- Documented testing limitations.
- Product owner clarification where available.

The final recommendation will depend on actual testing evidence and will be conditional on the live Toolshop website accurately representing release 2.4.

### Workshop Improvements

| ID | Improvement | Action Taken | Status |
|---|---|---|---|
| F01 | Clarify the testing environment | Updated Section 6 to identify the standard Toolshop environment, website URL, API URL and release assumption. | Implemented in plan |
| F02 | Test sorting while search terms or filters are active | Added S22 and S23, updated the scope, assumptions, risks and scenario coverage summary. | Implemented in plan |

### Additional Improvements

- Separated UI and API testing within the scope.
- Clarified sorting directions.
- Improved the justification for risk rankings.
- Corrected the scenario coverage summary heading.
- Updated the automation selection.
- Added scenario execution priorities.
- Strengthened the release criteria.

These improvements were identified through the workshop discussion and subsequent review of the test plan.

Direct feedback on my own presentation was not received because I did not get enough time to present.

Product owner answers reviewed during Day 19 preparation. Remaining undecided requirements are documented in Section 3.

### Day 19 plan changes

- Updated confirmed requirement sources and retained unresolved assumptions.
- Updated risk test ideas for combined filtering, special characters, performance and equal-price ordering.
- Updated scenario sources and expected results for empty search, special characters and performance.
- Confirmed automation order: S02, S03, then optional S04.
- All 23 scenarios remain planned; no execution results have been recorded yet.



---

## Appendix – Day 19 Test Execution Results

### Automated Test Results

| Scenario ID | Test type | Status | Actual result | Evidence |
|---|---|---|---|---|
| S02 | UI automation | PASS | Checked 50 catalogue products across 6 pages. All 4 expected matching products were returned in the UI. | [Test file](../tests/search-partial.spec.ts) |
| S03 | API automation | PASS | HTTP 200 returned. All 4 expected matching products were returned, and their names and prices matched the catalogue. | [Test file](../tests/search-api.spec.ts) |

### Execution Summary

| Metric | Result |
|---|---|
| Total planned scenarios | 23 |
| Formally executed scenarios | 2 |
| Passed scenarios | 2 |
| Failed scenarios | 0 |
| Pending scenarios | 21 |
| Required UI automation | Passed |
| Required API automation | Passed |
| Full suite verification | Pending |
| Final CI verification | Pending |

### Known Coverage Limitations

- S02 currently checks one UI search results page.
- Both automated tests depend on the accuracy of the catalogue API.
- The UI and API tests use different search terms.
- Search response time has not been formally measured.
- The remaining 21 scenarios have not yet been formally executed.

### Evidence

- S02 initial execution: day19-s02-ui-test-passed.png
- S02 improved execution: day19-s02-ui-improved-test-passed.png
- S03 execution: day19-s03-api-test-passed.png

Screenshots are stored in the corresponding Day 19 Notion deliverables.

### Current Release Status

A final release recommendation cannot yet be made because the remaining high-priority scenarios, full suite execution and final CI verification are pending.
### S04 – Manual Execution Result

- Status: PASS
- Category: Hammer
- Price range: $1–$20
- Baseline products: 8
- Expected matching products: 6
- Actual matching products: 6
- Missing eligible baseline products: 0
- Incorrectly included products: 0
- Products above $20 correctly excluded: 2

**Investigation:**

The baseline contained a synthetic product named TDO 38f6c26f, priced at $49.99, with a pliers image but an assigned Hammer category. Its description confirmed that it was provisioned by Test Data Orchestration.

**Classification:**

Test-data anomaly. No confirmed filtering defect.

**Limitations:**

Completeness was checked against the displayed category baseline. Exact price-boundary inclusivity was not verified.

**Evidence:**

- day19-s04-combined-filter-results.png
- day19-s04-hammer-category-baseline.png
- day19-s04-category-anomaly-investigation.png

Evidence is stored for the Day 19 manual testing deliverable.

### S05 – Manual Execution Result

- Status: PARTIAL PASS
- Selected price range: $12–$20
- Catalogue pages checked: 6
- Catalogue products checked: 50
- Expected matching products: 14
- Actual matching products: 14
- Page 1 results: 9
- Page 2 results: 5
- Missing expected products: 0
- Incorrectly included products: 0

**Boundary observations:**

- Claw Hammer ($11.48) was correctly excluded.
- Pliers ($12.01) was correctly included.
- Claw Hammer with Fiberglass Handle ($20.14) was correctly excluded.
- Adjustable Wrench ($20.33) was correctly excluded.

**Limitations:**

No whole-number product prices were found in the retrieved catalogue. Near-boundary filtering passed, but exact boundary inclusivity remains unverified.

**API failure investigation:**

Two HTTP 500 Internal Server Error responses occurred during the initial catalogue retrieval.

The diagnostic retry successfully retrieved all six catalogue pages with a two-second delay between requests.

Classification: Intermittent API/server error. The failure was not reproduced during the retry, and the root cause remains unconfirmed.

**Evidence:**

- day19-s05-api-500-initial-error.png
- day19-s05-api-recovery-success.png
- day19-s05-price-boundary-page1.png
- day19-s05-price-boundary-page2.png

### S06 – Manual Execution Result

- Status: PASS
- Search term: pliers
- Requirement source: A10 (test plan assumption)
- UI price range: $0–$200
- UI category and brand filters: None selected
- API endpoint: GET /products/search?q=pliers&page=1
- UI result count: 4
- API result count: 4
- API result pages: 1
- Missing products: 0
- Unexpected products: 0
- Price differences: 0

| Product | UI Price | API Price | Result |
|---|---:|---:|---|
| Combination Pliers | $14.15 | $14.15 | PASS |
| Pliers | $12.01 | $12.01 | PASS |
| Long Nose Pliers | $14.24 | $14.24 | PASS |
| Slip Joint Pliers | $9.17 | $9.17 | PASS |

**Conclusion:**

The UI and API returned the same four products with identical names and prices. No search consistency defect was identified.

**Limitations:**

Consistency was verified using one search term with a single page of results. Other search terms and multi-page results remain unverified.

**Evidence:**

- day19-s06-ui-search-results.png
- day19-s06-api-search-results.png



### S01 – Manual Execution Result

- Status: PASS
- Requirement source: Project brief
- Search term: Combination Pliers
- Expected result: The matching product appears.
- Actual result: Combination Pliers was displayed.
- Product count: 1
- Product price: $14.15
- Displayed price range: $1–$100

**Conclusion:**

Searching using the full product name returned the correct product. No defect was identified in this scenario.

**Evidence:**

- day19-s01-full-name-search.png


### S13 – Manual Execution Result

- Status: PASS
- Requirement source: Project brief
- Selected category: Hammer
- Displayed price range: $1–$200
- Expected result: All matching Hammer products are displayed.
- Actual UI product count: 7
- API product count: 7
- UI result pages: 1
- Missing products: 0
- Unexpected products: 0
- Price differences: 0

**Observation:**

The earlier category baseline contained eight products, including a synthetic test product. The current UI and API returned seven products. The reason for the catalogue change was not established.

**Conclusion:**

All seven UI products matched the current API category results. No category filtering defect was identified.

**Evidence:**

- day19-s13-category-filter-results.png
- day19-s18-api-category-filter.png

### S18 – Manual Execution Result

- Status: PASS
- Requirement source: API documentation and project brief
- Endpoint: GET /products
- Parameter: by_category
- Selected category: Hammer
- Category ID: Retrieved dynamically from GET /categories
- Expected HTTP status: 200
- Actual HTTP status: 200
- Result pages: 1
- Total reported: 7
- Total retrieved: 7
- Incorrect category products: 0

**Verification corrections:**

The initial AI-generated PowerShell command was missing the UseBasicParsing option.

The initial category check used category_id instead of category.id. After inspecting the JSON response, the verification was corrected.

These were test execution and verification issues, not product defects.

**Conclusion:**

All seven returned products belonged to the requested Hammer category. No API category filtering defect was identified.

**Evidence:**

- day19-s18-api-category-filter.png



### S14 – Manual Execution Result

- Status: PASS
- Requirement source: Product owner answers A01, A05 and A06
- Search term: claw
- Selected category: Hammer
- Price range: $1–$20
- Search baseline count: 3
- Expected combined result count: 2
- Actual combined result count: 2
- Missing products: 0
- Unexpected products: 0

| Product | Price | Result |
|---|---:|---|
| Claw Hammer with Shock Reduction Grip | $13.41 | PASS |
| Claw Hammer | $11.48 | PASS |

**Observation:**

The initial attempt returned six products. The search may not have been submitted correctly. After submitting the search and applying the filters, the expected two products were returned.

Claw Hammer with Fiberglass Handle ($20.14) was correctly excluded because its price exceeded the selected maximum.

**Conclusion:**

The search, category and price conditions worked together in the verified execution. No product defect was confirmed.

**Evidence:**

- day19-s14-search-baseline.png
- day19-s14-search-combined-filters.png


### S19 – Manual Execution Result

- Status: PARTIAL PASS
- Requirement source: API documentation and product owner answer A05
- Endpoint: GET /products
- Parameter: between=price,10,20
- Expected HTTP status: 200
- Last HTTP status: 200
- Result pages retrieved: 2
- Total reported: 17
- Total retrieved: 17
- Lowest returned price: $10.07
- Highest returned price: $18.63
- Products outside the requested range: 0
- Products returned at exactly $10: 0
- Products returned at exactly $20: 0

**Conclusion:**

All 17 retrieved products were within the requested price range. The retrieved product count matched the reported total.

**Limitation:**

Exact boundary inclusivity could not be confirmed. No products priced exactly $10 or $20 were returned, and the earlier catalogue inspection found no whole-number prices.

No price filtering defect was confirmed.

**Evidence:**

- day19-s19-api-price-filter.png
- day19-s19-api-price-verification.png


### S22 – Manual Execution Result

- Status: PASS
- Requirement source: Project brief, A01, A07 and A16
- Product owner confirmed: A01 and A07
- Remaining assumption: A16
- Search term: pliers
- Baseline product count: 4
- Ascending product count: 4
- Descending product count: 4
- Missing products: 0
- Unexpected products: 0

| Position | Name Ascending | Name Descending |
|---|---|---|
| 1 | Combination Pliers | Slip Joint Pliers |
| 2 | Long Nose Pliers | Pliers |
| 3 | Pliers | Long Nose Pliers |
| 4 | Slip Joint Pliers | Combination Pliers |

**Conclusion:**

Both name sorting directions returned the correct alphabetical order while preserving the active search and all four matching products.

No sorting defect was identified.

**Limitation:**

The search returned a single page of results. Sorting across multiple pages remains unverified by this scenario.

**Evidence:**

- day19-s22-name-ascending.png
- day19-s22-name-descending.png


### S23 – Manual Execution Result

- Status: PASS
- Requirement source: Project brief, A05, A06, A07, A13 and A16
- Product owner confirmed: A05, A06 and A07
- Remaining assumptions: A13 and A16
- Selected category: Hammer
- Price range: $1–$20
- Baseline product count: 6
- Ascending product count: 6
- Descending product count: 6
- Missing products: 0
- Unexpected products: 0
- Products outside price range: 0

| Position | Price Ascending | Price Descending |
|---|---:|---:|
| 1 | $11.14 | $18.63 |
| 2 | $11.48 | $17.75 |
| 3 | $12.58 | $13.41 |
| 4 | $13.41 | $12.58 |
| 5 | $17.75 | $11.48 |
| 6 | $18.63 | $11.14 |

**Conclusion:**

Both price sorting directions worked correctly. The Hammer category and selected price range remained active, and all six matching products were preserved.

No sorting defect was identified.

**Limitations:**

Sorting was verified on a single page of results. Equal-price sorting and sorting across multiple pages were not verified in this scenario.

**Evidence:**

- day19-s23-price-ascending.png
- day19-s23-price-descending.png

## Final Day 19 Execution Status

### Overall Testing Summary

| Metric | Result |
|---|---:|
| Total planned scenarios | 23 |
| High-priority scenarios | 12 |
| High-priority scenarios executed | 12 |
| Manual scenarios executed | 10 |
| Automated scenarios executed | 2 |
| Passed scenarios | 10 |
| Partial passes | 2 |
| Failed scenarios | 0 |
| Unexecuted scenarios | 11 |
| Confirmed product defects | 0 |
| Overall execution coverage | 52.2% |

The smoke test provides additional automated coverage but is not counted as one of the 23 planned scenarios.

### Automated Suite Verification

| Verification | Result |
|---|---|
| Original local automated suite | 3 passed |
| Fresh clone setup check | PASS |
| Fresh clone automated suite | 3 passed |
| Fresh clone execution time | 12.1 seconds |
| GitHub Actions run 12 | Success |
| CI automated tests | 3 passed |
| CI execution time | 6.6 seconds |
| Playwright report artifact | Generated successfully |

Verified CI commit: 16ae96d.

CI workflow:
https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48399397582

These results supersede the earlier pending execution and CI statuses recorded in this test plan.

### Partially Verified Scenarios

| Scenario | Status | Reason |
|---|---|---|
| S05 | PARTIAL PASS | Exact UI price boundary inclusivity could not be verified using the available test data. |
| S19 | PARTIAL PASS | Exact API price boundary inclusivity could not be verified using the returned products. |

### Unexecuted Scenarios

The following medium-priority scenarios remain unexecuted:

| Scenario | Status |
|---|---|
| S07 | NOT RUN |
| S08 | NOT RUN |
| S09 | NOT RUN |
| S10 | NOT RUN |
| S11 | NOT RUN |
| S12 | NOT RUN |
| S15 | NOT RUN |
| S16 | NOT RUN |
| S17 | NOT RUN |
| S20 | NOT RUN |
| S21 | NOT RUN |

Testing was prioritised according to risk and available time, with high-priority scenarios executed first.

These scenarios remain coverage gaps and must not be treated as passed.

### Defects and Remaining Risks

No confirmed product defects were identified during the executed scenarios.

The following confidence gaps remain:

- Exact price boundary inclusivity.
- Sorting across multiple pages.
- Sorting products with equal prices.
- Eleven unexecuted medium-priority scenarios.
- Intermittent API HTTP 500 errors with an unknown cause.
- Changing live catalogue data.

Further details are documented in [defects.md](defects.md).

### Fresh Clone Verification

The repository was successfully cloned into a separate folder.

Dependencies were installed, the environment file was created from the provided template, and the setup check passed.

All three automated tests passed without manually copying files from the original project.

The README contains outdated starter-project information. The actual repository URL and fresh clone folder name were substituted during verification.

README improvements are scheduled for Day 20.

### Release Readiness

The required automated UI and API tests have passed locally, in a fresh clone and in GitHub Actions.

However, not all release criteria have been fully satisfied because two high-priority scenarios remain partially verified and eleven medium-priority scenarios remain unexecuted.

The final release recommendation will be prepared during Day 20 using the available testing evidence and documented risks.

### Workshop Status

The practical testing and documentation were prepared in advance of the scheduled Day 19 session.

Live workshop participation, presentation and peer feedback remain pending until the scheduled session.

No workshop feedback has been recorded or claimed.

### Supporting Documentation

- [Defect report and confidence gaps](defects.md)
- [AI usage log](ai-log.md)
- [UI automated test](../tests/search-partial.spec.ts)
- [API automated test](../tests/search-api.spec.ts)
- [Successful CI workflow](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48399397582)

## Final CI Investigation and Recovery - Day 19

### 1. Background

The original local automated suite, fresh clone verification and GitHub Actions run 12 completed successfully.

However, after committing the final Day 19 documentation, GitHub Actions run 13 failed during two consecutive attempts.

These failures required further investigation before the automated suite could be considered successfully verified again.

### 2. CI Failure Results

| Execution | S02 - UI Search | S03 - API Search | Smoke Test | Overall Result |
|---|---|---|---|---|
| CI run 12 | PASS | PASS | PASS | 3 passed |
| CI run 13 - Attempt 1 | FAIL | FAIL | PASS | 1 passed, 2 failed |
| CI run 13 - Attempt 2 | FAIL | PASS | PASS | 2 passed, 1 failed |
| CI run 14 | PASS | PASS | PASS | 3 passed |

During the first attempt, S02 and S03 reached the 30-second test timeout while retrieving catalogue products.

During the second attempt, S02 returned nine displayed products instead of the four expected matching products.

The five additional products did not match the partial search term.

### 3. Investigation

The UI automated test, SearchPage object, Playwright configuration and GitHub Actions workflow were reviewed.

The existing assertion correctly compared the complete set of displayed product names against the expected matching products.

Two possible reliability issues were identified:

- Concurrent catalogue requests from S02 and S03 may contribute to delayed API responses.
- The UI search heading may update before the filtered product results finish loading.

The underlying cause was not conclusively established.

The failures were documented as OBS-05 in defects.md rather than classified as confirmed product defects.

### 4. Corrective Action

The GitHub Actions workflow was updated to run the automated tests sequentially using one worker.

Previous command:

    npm test -- --reporter=list,html

Updated command:

    npm test -- --workers=1 --reporter=list,html

Commit: 2e98238

The original automated test code and assertions were preserved.

No fixed waits, additional retries, increased timeouts or expected-failure annotations were introduced.

### 5. Successful CI Recovery

| Verification | Result |
|---|---|
| Workflow | Playwright Tests #14 |
| Commit | 2e98238 |
| Branch | main |
| Workers | 1 |
| Total automated tests | 3 |
| Passed | 3 |
| Failed | 0 |
| Skipped | 0 |
| Test execution duration | 10.7 seconds |
| Workflow duration | 1 minute 8 seconds |
| Playwright report upload | Successful |
| CI status | SUCCESS |

### 6. Individual Automated Test Results

| Scenario | Expected Result | Actual Result | Duration | Status |
|---|---|---|---|---|
| S03 - API search | All matching products returned with valid prices | Four matching products returned, with names and prices matching the catalogue | 2.5 seconds | PASS |
| S02 - UI partial search | All matching product names displayed without unrelated products | Four expected product names displayed | 5.1 seconds | PASS |
| Smoke test | Toolshop home page loads successfully | Home page loaded successfully | 1.6 seconds | PASS |

Both search tests successfully retrieved six catalogue pages containing 50 products.

The expected and actual search results matched.

### 7. Updated Scenario Execution Summary

| Metric | Result |
|---|---:|
| Total planned scenarios | 23 |
| High-priority scenarios | 12 |
| High-priority scenarios executed | 12 |
| Manual scenarios executed | 10 |
| Automated scenarios executed | 2 |
| Passed scenarios at latest verification | 10 |
| Partial passes | 2 |
| Failed scenarios at latest verification | 0 |
| Unexecuted scenarios | 11 |
| Confirmed product defects | 0 |
| Overall execution coverage | 52.2% |

The earlier automated failures remain documented even though the latest execution passed.

The smoke test is an additional automated check and is not counted as one of the 23 planned scenarios.

### 8. Remaining Automation Reliability Risk

The sequential CI execution completed successfully.

However, one successful execution does not prove that concurrent requests caused the previous failures or that the issue has been permanently resolved.

If the failures occur again, further investigation should include:

- Catalogue API response times.
- UI search network responses.
- Search result synchronisation.
- Live environment stability.

The single-worker configuration will be retained for now.

### 9. Fresh Clone Verification Status

The earlier fresh clone verification was completed successfully using commit 16ae96d.

All three automated tests passed in 12.1 seconds.

The subsequent workflow change only affected GitHub Actions execution settings. The automated test code was not changed.

A new fresh clone verification has not been performed following this workflow change.

The final fresh clone verification remains scheduled for Day 20.

### 10. Updated Release Readiness

The required UI and API automated tests have passed locally, in a fresh clone and in the latest sequential CI execution.

However, the following risks remain:

- Two partially verified high-priority price boundary scenarios.
- Eleven unexecuted medium-priority scenarios.
- Unverified multi-page sorting behaviour.
- Undecided equal-price sorting behaviour.
- Intermittent API errors.
- Changing live catalogue data.
- Intermittent CI failures with an unconfirmed root cause.

The successful CI recovery improves confidence in the current automated suite but does not remove the remaining testing risks.

The final release recommendation will be prepared during Day 20.

### 11. Supporting Evidence

- day19-final-ci-timeout-failure.png
- day19-final-ci-search-mismatch.png
- day19-ci-recovery-summary.png
- day19-ci-recovery-tests-passed.png

Evidence location: Notion - Fresh Clone and Final CI Verification - Day 19.

### 12. Supporting Links

- [Defect report and confidence gaps](defects.md)
- [AI usage log](ai-log.md)
- [UI automated test](../tests/search-partial.spec.ts)
- [API automated test](../tests/search-api.spec.ts)
- [CI workflow](../.github/workflows/playwright.yml)
- [Earlier successful CI run 12](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48399397582)
- [Successful CI recovery run 14](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48408504295/job/148677301905)

This section supersedes the earlier final CI status recorded in this test plan.

## Final Scenario Execution Status - Day 20

Date: 11 December 2026

This table consolidates the actual execution status of all 23 planned scenarios based on the testing completed during Day 19.

| ID | Test scenario | Execution method | Final result |
|---|---|---|---|
| S01 | Full product name search | Manual | PASS |
| S02 | Partial product name search | Automated - UI | PASS |
| S03 | API search | Automated - API | PASS |
| S04 | Combined category and price filtering | Manual | PASS |
| S05 | Price boundary filtering | Manual | PARTIAL PASS |
| S06 | UI and API search consistency | Manual | PASS |
| S07 | Search for a nonexistent product | Not executed | NOT RUN |
| S08 | Sort products by price ascending | Not executed | NOT RUN |
| S09 | Case-insensitive search | Not executed | NOT RUN |
| S10 | Empty search | Not executed | NOT RUN |
| S11 | Search with extra spaces | Not executed | NOT RUN |
| S12 | Search with special characters | Not executed | NOT RUN |
| S13 | Category filtering | Manual | PASS |
| S14 | Search combined with filters | Manual | PASS |
| S15 | Sort products by name ascending | Not executed | NOT RUN |
| S16 | Sort products by name descending | Not executed | NOT RUN |
| S17 | Sort products by price descending | Not executed | NOT RUN |
| S18 | API category filtering | Manual | PASS |
| S19 | API price range filtering | Manual | PARTIAL PASS |
| S20 | API sorting | Not executed | NOT RUN |
| S21 | Basic response time | Not executed | NOT RUN |
| S22 | Sorting with an active search | Manual | PASS |
| S23 | Sorting with active category and price filters | Manual | PASS |

### Execution Summary

| Metric | Result |
|---|---:|
| Total planned scenarios | 23 |
| Automated scenarios | 2 |
| Manual scenarios executed | 10 |
| Total executed scenarios | 12 |
| Passed scenarios | 10 |
| Partial passes | 2 |
| Failed scenarios at latest verification | 0 |
| Not executed | 11 |
| Confirmed product defects | 0 |
| Execution coverage | 52.2% |

### Automation Completion

The two required automated scenarios were implemented:

- S02: Partial product name search using Playwright UI automation.
- S03: Product search using Playwright API automation.

An additional smoke test verifies that the Toolshop home page loads successfully.

The Day 20 repository review identified no unfinished test markers, skipped tests, expected failures or exclusive tests in the existing test files.

S04 was completed manually rather than automated.

### Reasons for Remaining Gaps

- S05 and S19 received partial passes because the available product data did not allow exact price boundary inclusivity to be verified.
- The eleven medium-priority scenarios were not executed because testing focused on the high-priority scenarios within the available time.
- Multi-page sorting and equal-price sorting behaviour remain unverified.
- The root cause of the earlier intermittent API and CI failures remains unconfirmed.

The unexecuted scenarios must not be treated as passed.

### Latest Available CI Evidence

The final Day 19 documentation commit was f50e15f.

GitHub Actions run 15 completed successfully with all three automated tests passing using one worker.

This was the second consecutive successful CI run following the change to sequential execution.

The successful runs improve confidence in the automated suite but do not prove that the earlier intermittent failures have been permanently resolved.

[Day 19 final successful CI execution](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48410795724/job/148685511935)

### Final Verification Status

The final Day 20 fresh clone and CI verification are pending at the time of this update.

The release recommendation will consider the completed testing, remaining coverage gaps and final verification evidence.

## Final Fresh Clone and CI Verification - Day 20

Date: 11 December 2026

### 1. Verification Objective

The objective was to confirm that the repository could be cloned into a new folder, dependencies installed successfully and the automated tests executed using the documented instructions.

The final verification also checked the GitHub Actions workflow and identified any remaining reliability risks.

### 2. Fresh Clone Setup

- Repository: qa-bootcamp-capstone-jane
- Branch: main
- Verified commit: ac3e19f
- Fresh clone folder: qa-bootcamp-capstone-jane-final-check
- Environment: Windows and Playwright Chromium

The following commands were executed:

```bash
npm ci
npx playwright install chromium
npm test
```

Dependency installation completed successfully with zero reported vulnerabilities.

### 3. Initial Fresh Clone Results

| Test | Result |
|---|---|
| S02 - UI partial search | FAIL |
| S03 - API search | PASS |
| Smoke test | PASS |

- Total tests: 3
- Passed: 2
- Failed: 1
- Execution duration: 31.6 seconds

S02 reached the 30-second test timeout while waiting for the first product name to become visible.

The Playwright error context showed an active search heading but missing product names and empty product headings.

The underlying cause was not confirmed.

Evidence: day20-final-fresh-clone-test-failure.png

### 4. Sequential Local Verification

The suite was executed again using one worker:

```bash
npm test -- --workers=1
```

| Test | Result |
|---|---|
| S02 - UI partial search | PASS |
| S03 - API search | PASS |
| Smoke test | PASS |

- Total tests: 3
- Passed: 3
- Failed: 0
- Execution duration: 28.5 seconds
- Catalogue pages checked: 6
- Catalogue products checked: 50
- Expected matching products: 4
- Actual matching products: 4

No test code, assertions or timeouts were changed.

Evidence: day20-fresh-clone-sequential-tests-passed.png

### 5. Final CI Verification

GitHub Actions run 17 executed the automated suite against commit ac3e19f.

| Execution | Passed | Failed | Result |
|---|---:|---:|---|
| Run 17 - Attempt 1 | 2 | 1 | FAIL |
| Run 17 - Attempt 2 | 3 | 0 | PASS |

During the first attempt, S02 returned nine displayed products instead of the four expected matching products.

Five unrelated products were displayed.

The failure occurred despite sequential execution being enabled.

The same workflow was rerun once without changing the test code.

### 6. Successful CI Recovery Results

| Test | Result | Duration |
|---|---|---|
| S03 - API search | PASS | 4.6 seconds |
| S02 - UI partial search | PASS | 5.9 seconds |
| Smoke test | PASS | 345 milliseconds |

- Workers: 1
- Total tests: 3
- Passed: 3
- Failed: 0
- Test execution duration: 14.8 seconds
- Workflow duration: 1 minute 18 seconds
- Catalogue pages checked: 7
- Catalogue products checked: 55
- Expected matching products: 4
- Actual matching products: 4

The Playwright HTML report was uploaded successfully.

The catalogue contained more products than during the earlier local execution. Dynamic catalogue retrieval allowed the tests to calculate the expected results using current data.

Evidence:

- day20-ci-run17-test-failure.png
- day20-ci-run17-recovery-summary.png
- day20-ci-run17-recovery-tests-passed.png

### 7. Final Scenario Execution Summary

| Metric | Result |
|---|---:|
| Total planned scenarios | 23 |
| High-priority scenarios | 12 |
| Automated scenarios | 2 |
| Manual scenarios executed | 10 |
| Total executed scenarios | 12 |
| Passed at latest verification | 10 |
| Partial passes | 2 |
| Failed at latest verification | 0 |
| Not executed | 11 |
| Confirmed product defects | 0 |
| Execution coverage | 52.2% |

The smoke test is additional to the 23 planned scenarios.

S02 passed during the latest verification but remains intermittently unreliable.

S05 and S19 remain partial passes because exact price boundary inclusivity was not fully verified.

### 8. Remaining Risks

- Exact minimum and maximum price boundaries remain partially verified.
- Eleven medium-priority scenarios remain unexecuted.
- Intermittent UI search failures occurred during local and CI execution.
- Sequential execution has not eliminated the reliability issue.
- Multi-page sorting remains unverified.
- Equal-price sorting behaviour remains unconfirmed.
- Mobile, accessibility and broader performance testing remain outstanding.

A successful rerun does not prove that an intermittent issue has been permanently resolved.

### 9. Release Recommendation

**HOLD**

The main search, filtering and sorting features demonstrated expected behaviour during successful executions.

However, two high-priority price boundary scenarios remain partially verified, and recurring search reliability issues reduce confidence in release readiness.

Further investigation and suitable boundary test data are required before recommending release.

### 10. Recommended Next Actions

1. Obtain products priced exactly at the selected minimum and maximum boundaries.
2. Complete S05 and S19 using suitable test data.
3. Investigate the recurring UI search failures using network and browser diagnostic evidence.
4. Retain the existing product comparison assertions.
5. Execute the remaining medium-priority scenarios in risk order.
6. Confirm outstanding requirements with the product owner.
7. Repeat release verification after addressing the remaining risks.

### 11. Supporting Evidence

- [Defect Report](defects.md)
- [Release Recommendation](release-recommendation.md)
- [AI Usage Log](ai-log.md)
- [UI Automated Test](../tests/search-partial.spec.ts)
- [API Automated Test](../tests/search-api.spec.ts)
- [Day 20 CI Run 17](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827)
- [Day 20 Failed CI Attempt](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827/job/149886752885)

This section supersedes the earlier pending Day 20 verification status.

The fresh clone and CI results above relate to commit ac3e19f. Verification of the final documentation commit remains pending.




