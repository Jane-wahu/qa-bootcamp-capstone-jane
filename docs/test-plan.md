# Toolshop Release 2.4 – Test Plan

Author: Jane W. Kitavi
Date: 9 December 2026
Status: Draft – awaiting workshop feedback and product owner clarification

## 1. Scope

The purpose of this test plan is to verify that shoppers can search, filter and sort products accurately, quickly and easily.

The following areas are in scope:

- Product search using full and partial names.
- Search using capital letters, empty inputs, spaces and special characters.
- Category filtering.
- Price range filtering, including boundary values.
- Combined category and price filtering.
- Search combined with filters.
- Sorting by name in ascending and descending order.
- Sorting by price in ascending and descending order.
- Sorting and filtering across multiple pages.
- No matching results and user feedback.
- API search, filtering and sorting.
- Consistency between UI and API results.
- Basic response time checks.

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

## 3. Assumptions

These assumptions will be reviewed after receiving the product owner's answers.

| ID | Assumption |
|---|---|
| A01 | Search supports full and partial product names. |
| A02 | Search is case-insensitive. |
| A03 | An empty search displays the available catalogue. |
| A04 | Extra spaces should not prevent valid searches, and special characters should not break the page. |
| A05 | Minimum and maximum price boundaries are inclusive. |
| A06 | Combined filters return products that meet all selected conditions. |
| A07 | Sorting applies to all matching products, including additional pages. |
| A08 | No matching results display a clear message. |
| A09 | Out-of-stock products may appear if their availability is clearly displayed. |
| A10 | UI and API results should be consistent when equivalent search conditions are used. |
| A11 | The live Toolshop website represents release 2.4. |
| A12 | The product catalogue may change during testing. |
| A13 | No fixed ordering is assumed for products with equal prices until clarified. |
| A14 | Response times will be measured, but no fixed pass threshold will be used until clarified. |
| A15 | No specific maximum search length is assumed until clarified. |

## 4. Risks

The following risks are ranked according to their estimated likelihood and impact.

| Rank | Risk | Likelihood | Impact | Reason | Test idea |
|---|---|---|---|---|---|
| 1 | Incorrect or missing search results | High | High | Shoppers may fail to find available products, causing lost sales. | Search using full and partial product names. |
| 2 | Incorrect combined filtering | Medium | High | Products may appear outside the selected category or budget. | Apply category and price filters together. |
| 3 | Incorrect price boundaries | Medium | High | Suitable products may be excluded or expensive products included. | Test below, at and above price boundaries. |
| 4 | UI and API inconsistency | Medium | High | Shoppers may receive inaccurate product information. | Compare equivalent UI and API search results. |
| 5 | Incorrect category filtering | Medium | High | Shoppers may see unrelated products. | Select a category and verify the results. |
| 6 | Incorrect sorting across pages | Medium | Medium | Shoppers may miss cheaper or relevant products. | Verify sorting within and across pages. |
| 7 | Incorrect handling of search inputs | Medium | Medium | Valid products may not be found. | Test capital letters, spaces and special characters. |
| 8 | Slow result loading | Medium | Medium | Shoppers may become frustrated and leave. | Measure response times. |
| 9 | Unclear no-results feedback | Low | Medium | Shoppers may think the website is broken. | Search for a nonexistent product. |
| 10 | Inconsistent ordering of equal prices | Low | Low | Product ordering may appear inconsistent. | Check products with equal prices after clarification. |

The ratings represent possible risks, not confirmed defects or measured failure rates.

## 5. Scenarios

The following scenarios cover positive, negative, boundary, integration and basic performance testing.

Expected results are based on the project brief, API documentation and documented assumptions. Assumptions will be reviewed after product owner clarification.

| ID | Scenario | Steps | Expected result | Source | UI/API | Automate? |
|---|---|---|---|---|---|---|
| S01 | Search using a full product name | Identify an existing product, enter its full name and submit the search. | The matching product appears in the results. | Project brief | UI | Yes – proposed |
| S02 | Search using a partial product name | Confirm that products containing "pli" exist. Search for "pli" and inspect all results. | At least one result appears and returned product names contain the search term. | A01 | UI | Yes – proposed |
| S03 | Search through the API | Send GET /products/search with q=pliers. Inspect the status, response body and all result pages. | HTTP 200 is returned. The response contains matching products with valid names and prices. At least one result appears if matching products exist. | API documentation, project brief and A01 | API | Yes – proposed |
| S04 | Combined category and price filtering | Select Hammer and set the price range to $1–$20. Inspect all result pages. | Returned products belong to the selected category and fall within the selected price range. Known matching products are not incorrectly excluded. | A05 and A06 | UI | Yes – proposed |
| S05 | Price boundary filtering | Identify products priced below, exactly at and above selectable price boundaries. Apply the price filter and inspect the results. | Products exactly at the boundaries are included. Products outside the range are excluded. | A05 | UI | To be decided |
| S06 | UI and API search consistency | Search for the same term through the UI and API under equivalent conditions. Compare all matching results. | Product names, prices and total result counts are consistent. | A10 | UI and API | To be decided |
| S07 | Search for a nonexistent product | Use a search term that does not match any current product. | No matching products are displayed and a clear message appears. | A08 | UI | To be decided |
| S08 | Sort products by price ascending | Select price ascending and inspect prices within and across result pages. | Prices are arranged from lowest to highest throughout the results. | Project brief and A07 | UI | To be decided |
| S09 | Case-insensitive search | Search for "pliers", "PLIERS" and "Pliers". Compare the matching product sets. | All three searches return equivalent matching products when the catalogue remains unchanged. | A02 | UI | To be decided |
| S10 | Empty search | Clear the search input and submit an empty search without active filters. | The available product catalogue is displayed. | A03 | UI | To be decided |
| S11 | Search with extra spaces | Search for "pliers" and then repeat the search with leading and trailing spaces. | Both searches return equivalent matching products when the catalogue remains unchanged. | A04 | UI | To be decided |
| S12 | Search with special characters | Enter special characters such as @#$% and submit the search. | The page remains functional and handles the input without an application error. | A04 | UI | To be decided |
| S13 | Category filtering | Select an existing product category without other active filters. Inspect all result pages. | Returned products belong to the selected category and known matching products are not incorrectly excluded. | Project brief | UI | To be decided |
| S14 | Search combined with filters | Search for an existing product name or partial name, select a relevant category and apply a price range. | Returned products satisfy the search term, selected category and price range together. | A01, A05 and A06 | UI | To be decided |
| S15 | Sort products by name ascending | Select name ascending and inspect product names within and across result pages. | Product names are arranged in ascending alphabetical order. | Project brief and A07 | UI | To be decided |
| S16 | Sort products by name descending | Select name descending and inspect product names within and across result pages. | Product names are arranged in descending alphabetical order. | Project brief and A07 | UI | To be decided |
| S17 | Sort products by price descending | Select price descending and inspect prices within and across result pages. | Prices are arranged from highest to lowest. Products with equal prices are allowed in either order until clarified. | Project brief, A07 and A13 | UI | To be decided |
| S18 | API category filtering | Retrieve a valid category ID dynamically. Send GET /products using the documented by_category parameter. Inspect all result pages. | HTTP 200 is returned and the products belong to the requested category. | API documentation and project brief | API | To be decided |
| S19 | API price range filtering | Send GET /products using between=price,10,20. Inspect product prices across all result pages. | HTTP 200 is returned. Prices fall within the requested range, including both boundaries where matching products exist. | API documentation and A05 | API | To be decided |
| S20 | API sorting | Send GET /products using the documented sort values name,asc; name,desc; price,asc; and price,desc in separate requests. Inspect ordering across pages. | HTTP 200 is returned for each valid request and products follow the requested sorting order. | API documentation and A07 | API | To be decided |
| S21 | Basic response time | Measure the time from submitting a search, filter or sort action until the results are displayed. Repeat under similar conditions. | Results load successfully. Response times are recorded for comparison against the performance requirement once confirmed. | Project brief and A14 | UI | To be decided |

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

### Test Design Considerations

- Verify that matching test data exists before executing positive scenarios.
- Avoid hard-coding product IDs and fixed product counts.
- Check all relevant result pages rather than only the first page.
- Confirm that results are not empty when matching products are known to exist.
- Check that valid matching products are not incorrectly excluded.
- Record unavailable boundary test data as a coverage limitation.
- Do not treat observed application behaviour as a confirmed requirement.
- Do not assign a performance pass or fail result until an acceptable response time has been confirmed.
- Review all assumptions after receiving product owner clarification.

All 21 scenarios are currently planned scenarios, not completed test executions.

Automation selections will be finalised after reviewing risk, available time, test data and technical feasibility.

Additional changes may be made after the live workshop.


## 6. Test data and environment

- Application: Toolshop Practice Website.
- Website: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com/
- Browser: Chromium.
- Automation framework: Playwright.
- Programming language: TypeScript.
- Version control: Git and GitHub.
- Continuous integration: GitHub Actions.
- Repository: https://github.com/Jane-wahu/qa-bootcamp-capstone-jane

Test data will include:

- Existing product names.
- Partial product names.
- Nonexistent search terms.
- Different capitalisation and spaces.
- Product categories.
- Current product prices.
- Minimum and maximum price boundaries.

Product IDs and fixed catalogue counts will not be hard-coded because the live catalogue may change.

## 7. Release criteria

Proposed criteria, to be reviewed after the workshop.

### Ship

- All critical and high-priority scenarios have been tested and passed.
- No unresolved critical or high-severity defects affect the release features.
- At least one UI and one API automated scenario have been implemented successfully.
- The required automated tests pass locally and in CI.
- Remaining limitations are documented.

### Hold

- A critical or high-severity defect prevents shoppers from reliably searching, filtering or sorting products.
- Important release requirements cannot be verified.
- There is insufficient evidence to support a safe release recommendation.

### Ship with known risks

- Core functionality works as expected.
- Remaining defects or coverage gaps do not prevent the main shopping activities.
- The remaining risks, their impact and recommended follow-up actions are clearly documented for the product owner.

The final recommendation will depend on actual testing evidence and will be conditional on the live Toolshop website accurately representing release 2.4.
