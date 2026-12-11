# Release Recommendation: HOLD (Conditional)

Project: Toolshop Search, Filtering and Sorting
Author: Jane W. Kitavi
Date: 11 December 2026
Status: First draft

## 1. Recommendation

I recommend holding the release until the remaining important price filtering requirements have been verified.

Although the main functionality worked during testing and no confirmed serious product defects were identified, there are still important coverage gaps that prevent me from recommending an unconditional release.

## 2. What I Tested

I focused on high-priority scenarios that directly affect a customer's ability to find and compare products.

The areas tested included:

- Full and partial product name search.
- API product search.
- Category filtering.
- Price range filtering.
- Combined search and filtering.
- UI and API search consistency.
- Sorting with an active search.
- Sorting with active category and price filters.

I automated two high-priority scenarios using Playwright and TypeScript:

- S02: Partial product name search through the UI.
- S03: Product search through the API.

I also implemented a smoke test to verify that the Toolshop home page loads successfully.

## 3. Testing Results

| Metric | Result |
|---|---:|
| Total planned scenarios | 23 |
| High-priority scenarios executed | 12 |
| Automated scenarios | 2 |
| Manual scenarios executed | 10 |
| Passed scenarios | 10 |
| Partial passes | 2 |
| Not executed | 11 |
| Confirmed product defects | 0 |
| Overall execution coverage | 52.2% |

The smoke test is additional to the 23 planned scenarios.

Both required automated tests passed locally and in GitHub Actions during Day 19.

The latest Day 19 CI execution completed successfully with all three automated tests passing.

## 4. Comparison Against Release Criteria

| Release criterion | Status | Evidence |
|---|---|---|
| All high-priority scenarios executed | Met | All 12 were executed. |
| All high-priority scenarios passed | Not met | S05 and S19 received partial passes. |
| Core search functionality verified | Met within tested scope | S01, S02, S03 and S06 passed. |
| Category filtering verified | Met within tested scope | S04, S13 and S18 passed. |
| Price filtering fully verified | Partially met | Exact price boundaries remain unverified. |
| Sorting fully verified | Partially met | S22 and S23 passed, but broader sorting coverage remains incomplete. |
| No confirmed critical or high-severity defects | Met based on available evidence | No confirmed product defects were identified. |
| Required UI and API automation implemented | Met | S02 and S03 were implemented. |
| Required automation passes locally and in CI | Met based on Day 19 evidence | Both required tests and the smoke test passed. |
| Remaining risks documented | Met | Risks and observations are recorded in the test plan and defect report. |

The original Ship criteria have not been fully met.

The Hold criteria apply because important release requirements remain partially verified.

## 5. What I Found

The tested search, filtering and sorting scenarios generally worked as expected.

No confirmed product defects were identified during the executed scenarios.

However, the following observations were recorded:

- Intermittent HTTP 500 responses during API testing.
- A synthetic product appearing in the live catalogue.
- Intermittent CI failures involving catalogue API timeouts and unexpected UI search results.

The CI workflow was updated to run tests sequentially. Two consecutive successful CI runs followed this change.

However, the root cause of the earlier failures has not been confirmed, and the successful runs do not prove that the issue has been permanently resolved.

## 6. What I Did Not Fully Test

The following areas remain unverified or partially verified:

- Exact inclusive price boundaries in the UI and API.
- Eleven medium-priority scenarios.
- Sorting across multiple result pages.
- Equal-price sorting behaviour.
- Search performance under different conditions.
- Mobile and accessibility testing.
- Long-term stability of the live environment.

These gaps limit the confidence I have in recommending a release.

## 7. Biggest Remaining Risk

The biggest remaining functional risk is incorrect price filtering at the exact minimum and maximum price boundaries.

The Product Owner confirmed that both boundaries should be inclusive. However, the available test data did not contain products at the exact selected boundaries.

This means that S05 and S19 could only receive partial passes.

If the boundary behaviour is incorrect, customers may not see products that should be included in their selected price range.

There is also a reliability risk because the cause of the earlier intermittent API and CI failures remains unknown.

## 8. What Would Change My Recommendation

I would reconsider my recommendation if:

- Suitable test data becomes available to verify exact price boundaries.
- S05 and S19 are repeated and pass fully.
- The final fresh clone and CI verification pass successfully.
- The intermittent API and CI failures are investigated further.
- The Product Owner reviews and accepts any remaining non-blocking coverage gaps.

If these conditions are met and no serious defects are identified, I would reconsider shipping with known risks.

## 9. Recommended Next Steps

1. Obtain controlled test data for exact price boundary testing.
2. Repeat S05 and S19.
3. Complete the remaining medium-priority scenarios.
4. Verify sorting across multiple result pages.
5. Investigate intermittent API and CI failures.
6. Confirm the remaining requirements with the Product Owner.

## 10. Supporting Evidence

- [Test plan](test-plan.md)
- [Defect report and confidence gaps](defects.md)
- [UI automated test](../tests/search-partial.spec.ts)
- [API automated test](../tests/search-api.spec.ts)
- [Day 19 final successful CI execution](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48410795724/job/148685511935)

## 11. Conclusion

Passing automated tests alone does not mean that a feature is ready for release.

Although the testing completed provides confidence in the areas covered, important requirements remain partially verified.

My current recommendation is to hold the release until the outstanding high-priority price boundary requirements have been verified.

The final recommendation will be reviewed after the Day 20 fresh clone and CI verification.
