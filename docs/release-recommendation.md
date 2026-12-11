# Release Recommendation: HOLD (Conditional)

Project: Toolshop Search, Filtering and Sorting
Author: Jane W. Kitavi
Date: 11 December 2026
Status: Final recommendation based on completed testing

## 1. Recommendation

I recommend holding the release until the exact price boundary requirements have been fully verified and the recurring search reliability issues have been investigated.

Although the main search, filtering and sorting features worked during successful test executions, important requirements remain partially verified.

The successful automated test reruns provide useful evidence, but they do not prove that the intermittent failures have been permanently resolved.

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
| Total executed scenarios | 12 |
| Passed at latest verification | 10 |
| Partial passes | 2 |
| Failed at latest verification | 0 |
| Not executed | 11 |
| Confirmed product defects | 0 |
| Overall execution coverage | 52.2% |

The smoke test is additional to the 23 planned scenarios.

All high-priority scenarios were executed, but two received partial passes.

S02 passed during the latest verification but demonstrated intermittent failures during earlier executions.

### Day 20 Fresh Clone and CI Results

The fresh clone and CI verification were performed against commit ac3e19f.

| Execution | Passed | Failed | Result |
|---|---:|---:|---|
| Initial fresh clone | 2 | 1 | FAIL |
| Sequential fresh clone | 3 | 0 | PASS |
| CI run 17 - Attempt 1 | 2 | 1 | FAIL |
| CI run 17 - Attempt 2 | 3 | 0 | PASS |

The sequential local execution completed successfully in 28.5 seconds.

The successful CI rerun completed all three tests in 14.8 seconds using one worker.

No test assertions or timeouts were changed during these recovery executions.

Verification of the final documentation commit remains pending at the time of writing.

## 4. Comparison Against Release Criteria

| Release criterion | Status | Evidence |
|---|---|---|
| All high-priority scenarios executed | Met | All 12 were executed. |
| All high-priority scenarios passed | Not met | S05 and S19 received partial passes. |
| Core search functionality verified | Partially met | Successful executions were recorded, but S02 demonstrated intermittent failures. |
| Category filtering verified | Met within tested scope | S04, S13 and S18 passed. |
| Price filtering fully verified | Partially met | Exact price boundaries remain unverified. |
| Sorting fully verified | Partially met | S22 and S23 passed, but broader sorting coverage remains incomplete. |
| No confirmed critical or high-severity defects | Met based on available evidence | No product defects were conclusively confirmed. |
| Required UI and API automation implemented | Met | S02 and S03 were implemented. |
| Required automation passes locally and in CI | Met at latest execution | All three tests passed during the latest local and CI recovery executions. |
| Reliable automated verification | Not fully established | Intermittent failures occurred locally and in CI. |
| Remaining risks documented | Met | Risks and observations are recorded in the test plan and defect report. |

### Ship

The Ship criteria have not been fully met because two high-priority scenarios remain partially verified and reliable automated verification has not been established.

### Ship with Known Risks

This option is not recommended at present because the remaining risks involve important price filtering requirements and core search reliability.

These risks cannot yet be treated as minor or non-blocking.

### Hold

The Hold criteria apply because important release requirements remain partially verified and the recurring search failures require further investigation.

## 5. What I Found

The tested search, filtering and sorting scenarios generally worked as expected during successful executions.

No product defects were conclusively confirmed.

However, the following observations were recorded:

- Intermittent HTTP 500 responses during API testing.
- A synthetic product appearing in the live catalogue.
- Catalogue retrieval timeouts during Day 19 CI execution.
- Missing product names during Day 20 fresh clone verification.
- Unexpected products appearing in UI search results during Day 19 and Day 20 CI executions.

During the initial Day 20 fresh clone execution, S02 failed while waiting for the first product name to become visible.

During the first attempt of CI run 17, the UI displayed nine products instead of the four expected matching products.

The same five unexpected products had appeared during an earlier CI failure.

The CI workflow was previously updated to execute tests sequentially.

Although several successful executions followed this change, the Day 20 CI failure occurred while using one worker.

Sequential execution is therefore a mitigation rather than a confirmed permanent solution.

The underlying cause remains unconfirmed.

## 6. What I Did Not Fully Test

The following areas remain unverified or partially verified:

- Exact inclusive price boundaries in the UI and API.
- Eleven medium-priority scenarios.
- Sorting across multiple result pages.
- Equal-price sorting behaviour.
- Search performance under different conditions.
- Mobile and accessibility testing.
- Long-term stability of the live environment and automated suite.

These gaps limit my confidence in recommending a release.

## 7. Biggest Remaining Risks

### Functional Risk - Exact Price Boundaries

The biggest remaining functional coverage risk is incorrect price filtering at the exact minimum and maximum price boundaries.

The Product Owner confirmed that both boundaries should be inclusive.

However, the available test data did not contain products at the exact selected boundaries.

This means that S05 and S19 could only receive partial passes.

If the boundary behaviour is incorrect, customers may not see products that should be included in their selected price range.

### Reliability Risk - Intermittent Search Results

The recurring S02 failures are an additional concern because product search is a core shopping feature.

During unsuccessful executions, the UI either failed to display product names or displayed unrelated products.

If this behaviour occurs during normal shopping, customers may struggle to find the products they are looking for.

Further investigation is required to establish whether the cause is related to the application, test synchronisation or live environment.

## 8. What Would Change My Recommendation

I would reconsider my recommendation if:

- Suitable test data becomes available to verify exact price boundaries.
- S05 and S19 are repeated and pass fully.
- The recurring UI search and API reliability issues are investigated.
- Reliable local and CI execution is demonstrated.
- The final repository verification is completed successfully.
- The Product Owner reviews and accepts any remaining non-blocking coverage gaps.

If these conditions are met and no serious defects are identified, I would reconsider shipping with known risks.

An unconditional Ship recommendation would require the agreed Ship criteria to be fully satisfied.

## 9. Recommended Next Steps

1. Obtain controlled test data for exact price boundary testing.
2. Repeat S05 and S19 using suitable test data.
3. Investigate recurring UI search failures using network and browser diagnostic evidence.
4. Retain the existing product comparison assertions.
5. Verify that the search results finish loading correctly.
6. Complete the remaining medium-priority scenarios in risk order.
7. Verify sorting across multiple result pages.
8. Confirm the remaining requirements with the Product Owner.
9. Repeat release verification after addressing the outstanding risks.

## 10. Supporting Evidence

### Repository Documentation

- [README](../README.md)
- [Test Plan](test-plan.md)
- [Defect Report and Confidence Gaps](defects.md)
- [AI Usage Log](ai-log.md)
- [UI Automated Test](../tests/search-partial.spec.ts)
- [API Automated Test](../tests/search-api.spec.ts)
- [CI Workflow](../.github/workflows/playwright.yml)

### CI Evidence

- [Day 19 Successful CI Execution](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48410795724/job/148685511935)
- [Day 20 CI Run 17](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827)
- [Day 20 Failed CI Attempt](https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827/job/149886752885)

### Day 20 Screenshot Evidence

- day20-final-fresh-clone-test-failure.png
- day20-fresh-clone-sequential-tests-passed.png
- day20-ci-run17-test-failure.png
- day20-ci-run17-recovery-summary.png
- day20-ci-run17-recovery-tests-passed.png

## 11. Conclusion

Passing automated tests alone does not mean that a feature is ready for release.

The completed testing provides confidence in the areas successfully verified, but important price boundary requirements remain partially tested and intermittent search failures remain unresolved.

The successful recovery executions are useful evidence, but they do not remove the risks identified during the failed executions.

My final recommendation is HOLD until the outstanding high-priority price boundary requirements have been fully verified and the recurring search reliability issues have been investigated.
