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

The following scenarios are an initial draft. Expected results will be reviewed after product owner clarification.

| ID | Scenario | Steps | Expected result | Source | UI/API | Automate? |
|---|---|---|---|---|---|---|
| S01 | Search using a full product name | Open Toolshop, enter an existing product name and submit the search. | The matching product appears in the results. | Project brief | UI | Yes – proposed |
| S02 | Search using a partial product name | Search for "pli" and inspect the returned product names. | At least one matching product appears, provided matching products exist, and returned names contain the search term. | A01 | UI | Yes – proposed |
| S03 | Search through the API | Send GET /products/search with q=pliers and inspect the response. | HTTP 200 is returned and product names match the search term. | API documentation and A01 | API | Yes – proposed |
| S04 | Combined category and price filtering | Select Hammer and set the price range to $1–$20. Inspect all result pages. | Every returned product belongs to the selected category and is within the selected price range. | A05 and A06 | UI | Yes – proposed |
| S05 | Price boundary filtering | Identify current product prices and apply minimum and maximum boundaries around them. | Products at the boundaries are included and products outside the range are excluded. | A05 | UI | To be decided |
| S06 | UI and API search consistency | Search for the same term through the UI and API under equivalent conditions. Compare all matching results. | Product names, prices and total result counts are consistent. | A10 | UI and API | To be decided |
| S07 | Search for a nonexistent product | Enter a search term with no matching products. | No matching products are displayed and a clear message appears. | A08 | UI | To be decided |
| S08 | Sort products by price | Select price ascending and inspect prices within and across result pages. | Prices are arranged from lowest to highest throughout the results. | Project brief and A07 | UI | To be decided |

Additional scenarios will be added after the workshop to cover the remaining risks.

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
