# Capstone AI Usage Log

Author: Jane W. Kitavi
Project: Toolshop Release 2.4

## Day 18 – 9 December 2026

### 1. Understanding the Requirements

**Prompt summary:**
I asked ChatGPT to explain and rewrite the capstone requirements in simple words.

**Why I asked:**
I wanted to understand what the project required before preparing the test plan.

**How I used the response:**
I used the explanation to organise the requirements into search, filtering, sorting, accuracy, performance and usability.

**What I learned:**
A requirement describes what the product should do, while a test scenario describes how I will verify it.

**Limitation:**
AI helped draft the feature-specific requirements. I did not complete all the requirement notes independently before using AI.

### 2. UI and API Feature Exploration

**Prompt summary:**
I asked ChatGPT to guide me step by step through exploring Toolshop using the website and API documentation.

**Why I asked:**
I wanted to understand the current behaviour of the application before designing test scenarios.

**How I used the response:**
I performed the practical exploration, entered search terms, applied filters, checked sorting, executed an API request and captured screenshots.

I compared the UI and API results for the search term "pliers".

**What I learned:**
The UI and API can be compared to check whether shoppers receive consistent product information.

**Limitation:**
The current behaviour of the application is not automatically the expected behaviour. Expected results must come from the brief, API documentation, product owner clarification or a stated assumption.

### 3. Product Owner Questions

**Prompt summary:**
I asked ChatGPT to help identify and organise questions about unclear requirements.

**Why I asked:**
The brief did not explain every detail of search, filtering, sorting and performance.

**How I used the response:**
AI helped draft questions about partial searches, capital letters, price boundaries, combined filters, pagination and response times.

**What I learned:**
Asking specific questions before writing tests helps prevent incorrect assumptions.

**Limitation:**
The questions are not confirmed requirements. Product owner answers are still pending.

### 4. Risk Assessment

**Prompt summary:**
I asked ChatGPT to draft and rank the risks associated with search, filtering and sorting.

**Why I asked:**
I wanted to identify which scenarios should receive the highest testing priority.

**How I used the response:**
AI suggested risk rankings, likelihood and impact ratings, business consequences and test ideas.

**What I learned:**
Testing should prioritise problems that could have the greatest impact on shoppers and the business.

**Limitation:**
The likelihood ratings are estimates, not measured failure rates. The identified risks are possible problems, not confirmed defects.

### 5. Scope, Exclusions and Assumptions

**Prompt summary:**
I asked ChatGPT to prepare the testing scope, exclusions and assumptions.

**Why I asked:**
I wanted to keep the capstone focused on the release requirements and available testing time.

**How I used the response:**
AI helped organise the testing areas, suggested exclusions and drafted temporary assumptions.

**What I learned:**
Excluding unrelated features allows QA to focus on the most important release risks.

**Limitation:**
The assumptions must be reviewed after receiving the product owner's answers.

### 6. Draft Test Plan

**Prompt summary:**
I asked ChatGPT to guide me through creating the test plan in VS Code and preparing the initial content.

**Why I asked:**
I wanted to combine the morning deliverables into one structured test plan.

**How I used the response:**
AI drafted the Markdown test plan using seven sections:

- Scope
- Exclusions
- Assumptions
- Risks
- Scenarios
- Test data and environment
- Release criteria

AI also proposed eight initial test scenarios and release criteria.

I created the file in VS Code, pasted the draft, saved it and opened the Markdown preview.

**What I learned:**
A test plan should connect requirements, risks, test scenarios, expected results and release decisions.

**Limitation:**
The draft is AI-assisted and still requires my review, workshop feedback and product owner clarification.

### 7. AI Limitations and Corrections

AI suggested several expected behaviours before the product owner confirmed them.

These behaviours are documented as assumptions rather than confirmed requirements.

AI also previously described some exploration results that were not independently verified from the available screenshots. These observations require verification before being used as testing evidence.

I need to ensure that:

- Expected results have a reliable source.
- Proposed scenarios are not reported as executed tests.
- Potential risks are not reported as confirmed defects.
- Changing product counts and IDs are not hard-coded.
- AI-generated suggestions are reviewed before implementation.

### 8. Technical Interruption and Recovery

My laptop unexpectedly crashed and restarted during Day 18.

Windows Reliability Monitor reported error code 0x0000000A (IRQL_NOT_LESS_OR_EQUAL), an unexpected shutdown and two failed Windows updates.

The exact cause has not been confirmed.

After restarting, I reopened the capstone repository and confirmed that the draft test plan was still visible.

I will save my work frequently and use GitHub checkpoints to reduce the risk of losing completed work.

### 9. Current Status

- Morning deliverables completed in Notion.
- Draft test plan created in VS Code.
- AI usage documented.
- Workshop feedback pending.
- Product owner clarification pending.
- Final test plan review pending.
- Automation selection pending.

This log will be updated as the capstone progresses.
### 10. Test Plan Review and Scenario Expansion

**Prompt summary:**
I asked ChatGPT to review the initial test scenarios, identify missing coverage and expand Section 5 of my test plan.

**Why I asked:**
I wanted to identify gaps before the afternoon workshop and ensure that the planned scenarios covered the project requirements and identified risks.

**Changes made:**
- Expanded the test plan from 8 to 21 proposed scenarios.
- Added case-insensitive search, empty search, spaces and special characters.
- Added individual category filtering and search combined with filters.
- Added ascending and descending sorting.
- Added API category filtering, price filtering and sorting.
- Added basic response time testing.
- Added a scenario coverage summary.
- Added test design considerations.

**What I learned:**
A test plan should cover positive, negative and boundary scenarios.

Checking only that returned products are correct is not enough. I should also check that valid matching products have not been incorrectly excluded.

**AI limitations:**
AI proposed 21 scenarios, but the trainer did not specify a required number.

The proposed scenarios still require review against confirmed requirements and available test data.

Performance thresholds and some expected behaviours remain unconfirmed.

These changes are based on an AI-assisted review, not feedback received from the live workshop.

All 21 scenarios are planned scenarios and have not yet been executed as formal tests.

## 11.Workshop Feedback and Final Test Plan Review

### Purpose

To improve my test plan using the workshop discussion and prepare it for test implementation.

### AI Prompts Used (Summarised)

- Help me prepare a presentation based on my existing test plan.
- Review the workshop transcript and identify relevant improvements.
- Help me document my workshop participation and planned fixes.
- Review my existing test plan and provide a complete corrected version incorporating the improvements.

### Why I Used AI

I wanted to ensure that the workshop improvements were properly incorporated without losing existing requirements or duplicating information.

### Changes Made

- Clarified the standard Toolshop testing environment and release assumption.
- Separated UI and API testing within the scope.
- Improved the explanation of risk rankings.
- Added assumption A16 for preserving active search terms and filters during sorting.
- Added S22 for sorting with an active search.
- Added S23 for sorting with active category and price filters.
- Expanded the test plan from 21 to 23 scenarios.
- Updated the automation selection and scenario priorities.
- Improved the release criteria.
- Corrected a Markdown heading formatting error.

### Automation Decisions

S02 and S03 were selected for automation because they cover the highest-ranked search risk through both the UI and API.

S04 will initially remain manual because combined filtering requires additional implementation time and test data preparation.

It may be automated after the required UI and API tests are working.

### What I Learned

I learned that testing features individually is not always enough. Sorting should also be tested while search terms and filters are active.

I also learned that documenting the correct testing environment is important because different versions of the same application may behave differently.

### AI Limitations and Verification

AI drafted the revised test plan, including additional scenarios, assumptions and proposed execution priorities.

These suggestions are not confirmed product owner requirements and must be reviewed after clarification.

The initial PowerShell verification command counted 26 rows because it included three entries from the automation selection table.

A more specific command confirmed that the main scenario table contains 23 scenarios.

### Workshop Participation

I attended the workshop and participated in the group discussion but did not get time to present my own test plan.

The improvements were based on peer presentations and general workshop guidance rather than direct feedback on my own work.

### Current Status

The two planned workshop improvements have been incorporated into the test plan.

All 23 scenarios remain planned scenarios. Formal test execution has not yet been completed.

Product owner clarification is still pending.



---

## Day 19 – Capstone Implementation and Validation

Preparation started on 9 December 2026 ahead of the scheduled Day 19 activities on 10 December 2026.

### 1. Product Owner Answers and Test Plan Review

**AI prompts used (summarised):**

- Help me review the product owner's answers in simple words.
- Compare the confirmed requirements with my existing test plan.
- Provide a complete updated test plan without removing yesterday's work.
- Guide me through verifying the updated file.

**Why I used AI:**

I wanted to understand which assumptions had been confirmed and update my test plan before starting automation.

**How I used the response:**

AI helped draft my review of the product owner's answers, which I read and confirmed.

AI also reviewed my existing test plan and prepared an updated version based on the confirmed requirements.

**Changes made:**

- Separated confirmed requirements from remaining assumptions.
- Updated the expected results and requirement sources.
- Confirmed that sorting applies across all result pages.
- Updated the performance expectation to about two seconds under normal conditions.
- Clarified the expected handling of special characters.
- Updated the risk table.
- Retained assumptions for undecided requirements.
- Retained all 23 test scenarios.

### 2. Automation Selection and Order

**Automation order:**

1. S02 – Partial product search through the UI.
2. S03 – Product search through the API.
3. S04 – Combined category and price filtering, optional automation.

**Reason:**

Search remains the highest-ranked risk because shoppers need to find the correct products.

I will prioritise S02 and S03 because they cover the required UI and API automation.

S04 will initially be tested manually and considered for automation if time allows.

AI helped review and organise the automation order.

### 3. Markdown Formatting Problem and Resolution

**Problem encountered:**

After replacing the test plan, the verification command returned zero scenarios instead of 23.

The scenario content was present, but the Markdown table formatting was missing from the repository file.

**How I resolved it:**

- Checked the saved file using PowerShell.
- Identified that the correctly formatted downloaded file had a duplicate .md extension.
- Used the Copy-Item command to replace the repository file directly.
- Reran the scenario verification command.
- Reviewed the Git diff summary.

**Verification results:**

- Scenario count: 23
- Files changed: 1
- Insertions: 72
- Deletions: 56

**AI limitations:**

The initial file replacement instructions did not preserve the Markdown formatting.

AI initially repeated the verification command before identifying that the downloaded file and repository file were different.

The problem was resolved by checking the actual file contents and copying the correctly formatted file directly.

### 4. What I Learned

- Product owner answers help turn assumptions into confirmed requirements.
- Expected results must come from reliable sources rather than AI suggestions.
- Sorting should be checked across all result pages.
- An approximate performance requirement should not automatically be treated as a strict cutoff.
- Checking the actual saved file is important when verification returns unexpected results.
- Markdown formatting must be preserved when updating documentation.

### 5. Current Status

- Product owner answers reviewed.
- Test plan updated.
- Remaining assumptions documented.
- Automation order confirmed.
- All 23 scenarios verified in the test plan.
- UI automation pending.
- API automation pending.
- Formal test execution pending.
- GitHub backup pending.

This log will be updated as Day 19 progresses.

### 6. UI Automation – S02

**AI prompts used (summarised):**

- Guide me through identifying website locators using Playwright Inspector.
- Help me understand test.fail() and test.fixme().
- Create a Page Object and automated test for partial product search.
- Improve the test to detect missing matching products.

**Why I used AI:**

I wanted to implement a maintainable UI automated test that checks both the relevance and completeness of search results.

**How I used the response:**

AI drafted the SearchPage class and the initial automated test.

I used Playwright Inspector to identify the website locators, created the files in VS Code and executed the test.

The initial test passed but only checked whether the displayed products matched the search term.

AI identified that the test could still pass if some matching products were missing.

The improved test retrieves the full catalogue and compares the expected matching products against the UI results.

**Actual results:**

Initial test:
- Search term: pli
- Products returned: 4
- Tests passed: 1
- Total execution time: 9.5 seconds

Improved test:
- Catalogue pages checked: 6
- Catalogue products checked: 50
- Expected matching products: 4
- Actual matching products: 4
- Tests passed: 1
- Total execution time: 8.2 seconds

**AI limitations and corrections:**

The initial test did not check for missing matching products.

The initial example locators were not confirmed, so I used Playwright Inspector to identify the actual data-test attributes.

The improved test depends on the accuracy of the catalogue API and currently checks one UI results page.

**What I learned:**

A passing test can still have coverage gaps. Search testing should check for missing products as well as incorrect products.

**GitHub commit:** ad5b3f4

### 7. API Automation – S03

**AI prompts used (summarised):**

- Guide me through checking the search API response.
- Create a Playwright API automated test for S03.
- Include assertions for status, product names, prices, pagination and completeness.
- Help me document the execution results.

**Why I used AI:**

I wanted to verify that the API returns accurate and complete search results without hard-coding product counts or IDs.

**How I used the response:**

I checked the API response using PowerShell.

AI drafted the automated test using the Playwright request fixture.

I implemented the code, executed the test and verified the results.

The test retrieves the catalogue dynamically and compares matching product names and prices against the search API response.

**Actual results:**

- HTTP method: GET
- Endpoint: /products/search
- Search term: pliers
- HTTP status: 200 OK
- Expected matching products: 4
- Actual matching products: 4
- Reported total: 4
- Product names and prices matched the catalogue.
- Tests passed: 1
- Test duration: 4.4 seconds
- Total execution time: 5.6 seconds

**Cleanup:**

No cleanup was required because the test only uses read-only GET requests.

**AI limitations:**

The test depends on the accuracy of the catalogue API.

Checking non-negative prices is a basic data-validity check rather than a confirmed product owner requirement.

The UI and API tests used different search terms, so their matching results do not establish complete same-query consistency.

**What I learned:**

Checking HTTP status alone is not enough. API tests should also verify response content, completeness and data consistency.

**GitHub commit:** 44f2545

### 8. Technical Interruption and Recovery

My laptop unexpectedly shut down again during Day 19 preparation.

The exact cause has not been confirmed.

The successful API test result was available, and I backed up the completed test to GitHub.

Both compulsory automated tests are now safely stored in the remote repository.

To reduce the risk of further interruptions, I will avoid unnecessary local test executions and use GitHub Actions to check the automated suite.

### 9. Updated Progress

- Product owner answers reviewed.
- Test plan updated with 23 scenarios.
- S02 UI automation implemented and passed.
- S03 API automation implemented and passed.
- Both automated tests pushed to main.
- UI and API Notion documentation completed.
- Test plan execution status update pending.
- Full suite and CI verification pending.
- Remaining manual scenarios pending.
- Workshop participation pending.
- Fresh clone verification pending.
- Defect documentation pending.

Both compulsory automated tests have passed individually.

This log will be updated as the remaining capstone activities are completed.


### 10. Full Automated Suite and CI Verification

**Purpose:**

To verify that the automated UI test, API test and smoke test work together locally and in GitHub Actions.

**AI prompts (summarised):**

- Guide me through checking my GitHub Actions results.
- Help me understand the test execution logs.
- Guide me through running the complete automated suite.
- Explain the GitHub Actions warning.

**How AI helped:**

AI guided me through checking the workflow status, expanding the execution logs and verifying the number of passed tests.

**Actual results:**

- Local automated suite: 3 tests passed.
- Local execution time: 18.2 seconds.
- GitHub Actions run number 8: Successful.
- CI automated tests: 3 passed.
- Playwright HTML report artifact generated successfully.

**AI limitations and decisions:**

A GitHub Actions warning about Node.js 20 was identified. The warning did not prevent the workflow from passing.

I did not change the workflow dependencies because the existing workflow was working and unnecessary changes could introduce additional problems.

The successful CI result relates to the earlier commit. The latest documentation commit still requires CI verification.

**What I learned:**

A test passing individually does not guarantee that the entire suite will pass. Both local and CI execution should be checked.


### 11. S04 – Combined Category and Price Filtering

**AI prompts (summarised):**

- Guide me through testing category and price filters together.
- Help me compare the filtered results with the category baseline.
- Help me investigate the unusual product in the Hammer category.

**How AI helped:**

AI provided the manual testing steps, helped compare product names and prices, and guided the investigation of the unusual product.

**Actual results:**

- Category: Hammer.
- Price range: $1–$20.
- Category baseline: 8 products.
- Expected filtered products: 6.
- Actual filtered products: 6.
- Products incorrectly included: 0.

An unusual product with a pliers image appeared under the Hammer category. Its description identified it as a synthetic product provisioned by Test Data Orchestration.

**Classification:**

Test data anomaly. No filtering defect was confirmed.

**Result:** PASS.

**What I learned:**

An unusual product image does not automatically mean that category filtering is broken. I should investigate the underlying product information before reporting a defect.


### 12. S05 – Price Boundary Testing and API Error Investigation

**AI prompts (summarised):**

- Help me retrieve all catalogue products and identify suitable boundary values.
- Explain the HTTP 500 errors.
- Help me correct the PowerShell pagination command.
- Help me compare expected products with the UI results.

**How AI helped:**

AI generated PowerShell commands for retrieving catalogue products, checking prices and identifying products within the selected range.

**Problem identified:**

The initial pagination command encountered HTTP 500 errors.

The original command could potentially reuse a previous response after a failed request, making the collected results unreliable.

**Correction:**

AI provided a revised command using try/catch, ErrorAction Stop and a short delay between requests.

The unreliable initial results were discarded.

The revised command successfully retrieved all six catalogue pages.

The reason for the initial HTTP 500 errors was not established. The successful retry does not prove that the delay fixed the underlying issue.

**Actual results:**

- Selected price range: $12–$20.
- Expected matching products: 14.
- Actual matching products: 14.
- UI pages checked: 2.
- Missing products: 0.
- Products outside the range: 0.

**Limitation:**

No products priced exactly $12 or $20 were available in the inspected catalogue.

The inclusive boundary requirement could not be fully verified.

**Result:** PARTIAL PASS.

**What I learned:**

A failed API request should not be ignored when collecting test data.

A test should also not receive a full pass when an important part of its expected behaviour remains unverified.


### 13. S06 – UI and API Search Consistency

**AI prompts (summarised):**

- Guide me through comparing UI and API search results.
- Generate a command to retrieve products matching pliers.
- Help me compare product names and prices.

**How AI helped:**

AI generated the API request command and helped compare the results against the UI.

**Actual results:**

- Search term: pliers.
- UI results: 4 products.
- API results: 4 products.
- Missing products: 0.
- Unexpected products: 0.
- Price differences: 0.

The UI and API returned the same product names and prices.

**Result:** PASS.

**Limitation:**

Only one search term and one results page were verified.

**What I learned:**

Comparing the number of products alone is not enough. The actual product names and prices should also match.


### 14. S01 – Full Product Name Search

**AI prompts (summarised):**

- Guide me through testing a full product name.
- Help me verify the expected result.

**How AI helped:**

AI provided the manual testing steps and helped document the observed result.

**Actual results:**

- Search term: Combination Pliers.
- Products returned: 1.
- Product name: Combination Pliers.
- Price: $14.15.

**Result:** PASS.


### 15. S13 and S18 – UI and API Category Filtering

**AI prompts (summarised):**

- Guide me through testing the Hammer category.
- Generate a PowerShell command that retrieves the category ID dynamically.
- Help me verify that every returned product belongs to the correct category.
- Help me investigate the incorrect category verification results.

**How AI helped:**

AI generated commands to retrieve categories, identify the Hammer category dynamically and retrieve its products.

**First AI-generated command problem:**

The initial Invoke-WebRequest command produced a PowerShell security warning because UseBasicParsing was not included.

I cancelled the command and used the corrected version.

**Second AI-generated command problem:**

The initial verification checked category_id.

This was incorrect because the API response contained category information inside a nested category object.

The incorrect verification reported seven products as belonging to the wrong category.

**Correction:**

The actual JSON response was inspected using ConvertTo-Json.

The verification was corrected to check category.id instead of category_id.

The corrected verification used the existing API response.

**Actual results:**

- HTTP status: 200.
- UI category products: 7.
- API category products: 7.
- Incorrect category products after correction: 0.

**Classification:**

The incorrect category results were caused by the verification command, not a confirmed product defect.

**Results:**

- S13: PASS.
- S18: PASS.

**What I learned:**

AI can generate commands that look correct but use fields that do not exist in the actual response.

I should inspect the response structure before trusting AI-generated validation logic.


### 16. S14 – Search Combined with Filters

**AI prompts (summarised):**

- Guide me through testing search, category and price filters together.
- Help me investigate why the initial results were unexpected.

**How AI helped:**

AI provided the testing sequence and helped identify that the initial search might not have been submitted.

**Correction:**

The search was submitted before applying the category and price filters.

The active search heading was checked to confirm that the search was applied.

**Actual results:**

- Search term: claw.
- Search baseline: 3 products.
- Category: Hammer.
- Price range: $1–$20.
- Expected combined results: 2.
- Actual combined results: 2.

The product priced at $20.14 was correctly excluded.

**Result:** PASS.

**What I learned:**

Before reporting unexpected behaviour, I should confirm that every required test action was actually performed.


### 17. S19 – API Price Range Filtering

**AI prompts (summarised):**

- Generate a PowerShell command to test API price filtering.
- Retrieve all matching pages.
- Check whether returned products are within the selected price range.
- Check whether products exist at the exact boundary values.

**How AI helped:**

AI generated the pagination and price verification commands.

**Actual results:**

- API parameter: between=price,10,20.
- Last HTTP status: 200.
- Pages retrieved: 2.
- Reported products: 17.
- Retrieved products: 17.
- Lowest price: $10.07.
- Highest price: $18.63.
- Products outside the range: 0.
- Products priced exactly $10: 0.
- Products priced exactly $20: 0.

**Limitation:**

Exact boundary inclusivity could not be confirmed using the returned products.

**Result:** PARTIAL PASS.

**What I learned:**

All returned products being within a range does not prove that products at the exact minimum and maximum values would be included.


### 18. S22 and S23 – Sorting with Active Search and Filters

**AI prompts (summarised):**

- Guide me through checking name sorting with an active search.
- Guide me through checking price sorting with active category and price filters.
- Help me compare ascending and descending results.

**How AI helped:**

AI provided the testing steps and helped compare the order of the returned products.

**S22 actual results:**

- Search term: pliers.
- Products returned: 4.
- Name ascending: Correct.
- Name descending: Correct.
- Matching product set preserved: Yes.

**S23 actual results:**

- Category: Hammer.
- Price range: $1–$20.
- Products returned: 6.
- Price ascending: Correct.
- Price descending: Correct.
- Active filters preserved: Yes.

**Results:**

- S22: PASS.
- S23: PASS.

**Limitations:**

Both scenarios were verified using single-page result sets.

Sorting across multiple pages and sorting products with equal prices remain unverified.

**What I learned:**

Sorting tests should check both the order of products and whether the original matching product set remains unchanged.


### 19. Documentation and GitHub Backup

**AI prompts (summarised):**

- Help me document the manual execution results in my test plan.
- Help me prepare my consolidated Notion deliverable.
- Tell me which screenshots to save and where to place them.
- Guide me through verifying, committing and pushing my work.

**How AI helped:**

AI drafted the manual execution records, organised the Notion documentation, provided screenshot names and placement instructions, and generated Git commands.

AI also helped calculate the overall testing coverage and identify remaining confidence gaps.

**My practical contributions:**

- Executed the manual UI testing steps.
- Ran the PowerShell API commands.
- Captured and shared actual test results.
- Saved the required evidence screenshots.
- Applied the corrected verification commands.
- Updated the repository documentation.
- Committed and pushed the changes.
- Created the consolidated Notion page and uploaded the evidence.

**Documentation commits:**

- 577efe8: Document S04 S05 and S06 manual testing results.
- 239f3d2: Document remaining high-priority manual testing results.

**Notion deliverable:**

Manual Testing and High-Priority Scenario Results – Day 19.

The consolidated page contains 20 screenshots supporting the manual testing activities.


### 20. AI Contributions and Limitations

AI contributed to:

- Planning the testing sequence.
- Drafting and improving automated test code.
- Generating PowerShell commands.
- Investigating unexpected results.
- Comparing expected and actual results.
- Drafting test execution records.
- Preparing Notion documentation.
- Organising evidence screenshots.
- Generating Git commands.
- Identifying testing limitations and remaining risks.

**Examples of incorrect or incomplete AI assistance:**

1. The initial catalogue pagination command did not safely handle failed requests.
2. The initial Invoke-WebRequest command omitted UseBasicParsing.
3. The category verification command checked category_id instead of the nested category.id field.
4. The initial S02 automated test checked whether returned names matched the search but did not adequately verify whether all expected matching products were returned.

These issues were investigated and corrected using actual execution results and response information.

**What I learned:**

AI-generated code, commands and documentation should be checked against actual evidence.

AI can help me work faster, but a generated command or explanation is not proof that a requirement has passed.

I should continue improving my ability to understand and independently verify the commands and tests I execute.


### 21. Updated Testing Status

- Total planned scenarios: 23.
- High-priority scenarios: 12.
- High-priority scenarios executed: 12.
- Passed scenarios: 10.
- Partial passes: 2.
- Remaining unexecuted scenarios: 11.
- Overall execution coverage: 52.2%.
- Confirmed product defects: 0.
- Required automated UI test: Passed.
- Required automated API test: Passed.
- Full local automated suite: 3 tests passed.
- Earlier GitHub Actions execution: Successful.
- Latest manual testing documentation: Pushed to main.
- Consolidated manual testing Notion page: Completed.

**Remaining confidence gaps:**

- Exact price boundary inclusivity.
- Sorting across multiple pages.
- Sorting products with equal prices.
- Eleven unexecuted medium-priority scenarios.
- Unknown cause of the intermittent HTTP 500 errors.

**Remaining Day 19 activities:**

- Final defect and confidence gap documentation.
- Fresh clone verification.
- Latest GitHub Actions verification.
- Consolidated AI usage Notion documentation.
- Workshop participation and feedback status confirmation.
- Final deliverable review.
- End-of-day update.

This status reflects the work completed at this point and does not represent final release approval.

### 22. Defect Documentation and Confidence Gaps

**AI prompts (summarised):**

- Help me document the unexpected results encountered during testing.
- Help me distinguish product defects from test execution errors.
- Prepare the defect report and remaining confidence gaps.

**How AI helped:**

AI drafted the complete defects.md file using the actual testing results and previous investigations.

The report distinguishes between intermittent API errors, test data anomalies, incorrect verification commands and suspected test execution errors.

**Actual outcome:**

- No confirmed product defects.
- Two partially verified high-priority scenarios.
- Eleven unexecuted medium-priority scenarios.
- Remaining confidence gaps documented.

**GitHub commit:** 16ae96d

**What I learned:**

Finding no confirmed defects does not mean that the application is defect-free. Testing limitations and unexecuted scenarios must also be communicated.


### 23. Fresh Clone Verification

**AI prompts (summarised):**

- Guide me through cloning my repository into a separate folder.
- Help me follow the existing README instructions.
- Explain the dependency installation warning.
- Help me verify the setup and automated test results.

**How AI helped:**

AI reviewed the existing README, identified outdated instructions and guided me through the fresh clone process one command at a time.

**Commands executed:**

- git clone
- npm install
- npx playwright install chromium
- cp .env.example .env
- npm run check
- npm test

**Actual results:**

- Repository cloned successfully.
- Eleven packages installed.
- Zero vulnerabilities reported by npm.
- Environment file created from the provided template.
- Setup check returned HTTP 200 and 50 products.
- Setup verification passed.
- All three automated tests passed.
- Total automated execution time: 12.1 seconds.

**README limitations identified:**

- Outdated Week 2 starter title.
- Incorrect statement that the repository contains no tests.
- Placeholder repository URL.
- Incorrect project folder name.
- Outdated folder descriptions.
- Missing testing coverage and confidence gaps.
- npm install used instead of npm ci.

The actual repository URL and a separate folder name were substituted during verification.

The existing Chromium installation was available on my laptop, so installation on a completely new machine was not independently verified.

**Installation warning:**

npm displayed a warning about the esbuild installation script.

No additional script permissions were approved because the setup and tests completed successfully.

**Decision:**

README improvements were deferred to Day 20 repository tidy-up.

**What I learned:**

A working project should also have accurate setup instructions so another person can reproduce the results.


### 24. Latest GitHub Actions Verification

**AI prompts (summarised):**

- Guide me through checking the latest GitHub Actions workflow.
- Help me verify the individual test results.
- Tell me which screenshots to capture for submission.

**How AI helped:**

AI guided me through the workflow summary and test execution logs.

**Actual results:**

- Workflow run: 12.
- Verified commit: 16ae96d.
- Branch: main.
- Workflow status: Success.
- Total workflow duration: 43 seconds.
- Test job duration: 40 seconds.
- Automated tests passed: 3.
- Automated execution time: 6.6 seconds.
- Playwright report artifact: 195 KB.

**Workflow link:**

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48399397582

**CI warning:**

A Node.js 20 deprecation warning was present.

The warning did not prevent the workflow from passing.

No workflow dependency changes were made.

**Evidence captured:**

- day19-fresh-clone-tests-passed.png
- day19-final-ci-tests-passed.png
- day19-final-ci-summary.png

**Notion deliverable:**

Fresh Clone and Final CI Verification – Day 19.

**Limitation:**

The verified workflow relates to commit 16ae96d. A subsequent documentation commit will require another CI status check.


### 25. Final Test Plan Status Update

**AI prompts (summarised):**

- Help me update the final execution status in the test plan.
- Summarise completed testing and remaining coverage gaps.
- Help me distinguish successful automated execution from overall release readiness.

**How AI helped:**

AI drafted the final execution summary, automated verification results, unexecuted scenario list, confidence gaps and release readiness notes.

The summary was appended to the existing test plan without deleting previous execution records.

**Final testing results:**

- Planned scenarios: 23.
- Executed scenarios: 12.
- Manual scenarios executed: 10.
- Automated scenarios executed: 2.
- Passed scenarios: 10.
- Partial passes: 2.
- Failed scenarios: 0.
- Unexecuted scenarios: 11.
- Execution coverage: 52.2%.
- Confirmed product defects: 0.

The additional smoke test is not counted as one of the 23 planned scenarios.

**What I learned:**

Passing the automated suite does not automatically mean that every release requirement has been satisfied.


### 26. Workshop and Feedback Status

The practical testing and documentation were prepared in advance of the official Day 19 session.

The following activities remain pending until the scheduled session:

- Morning stand-up.
- Midday Slack update.
- Live afternoon workshop.
- Workshop presentation and discussion.
- Giving and receiving peer feedback.
- Trainer feedback.

No workshop attendance, presentation or feedback has been claimed.

AI initially treated the workshop as an activity that might already have happened. I corrected this because the official Day 19 session had not started.


### 27. Overall AI Reflection

AI assisted throughout Day 19 with planning, automated test code, manual testing instructions, API commands, troubleshooting, result interpretation, Git commands and documentation.

AI also helped draft the Notion deliverables and organise the evidence screenshots.

I executed the practical tests, captured the actual results, applied corrections, saved the evidence and updated the repository.

**Important lessons:**

- AI-generated commands should be checked against actual API responses.
- Unexpected results should be investigated before reporting product defects.
- Test data should be retrieved dynamically where possible.
- Failed requests should be handled properly.
- Testing limitations should be documented instead of claiming complete coverage.
- Successful local tests should also be verified in CI and a fresh clone.
- AI-generated documentation must reflect what actually happened.

**Future improvements:**

I want to improve my ability to write API verification commands independently, understand nested JSON responses, design stronger boundary tests and review automated assertions before executing them.


### 28. Prepared Day 19 Deliverable Status

**Completed:**

- Product owner review.
- Updated test plan.
- Automation selection.
- Required UI automation.
- Required API automation.
- Local automated suite verification.
- High-priority manual testing.
- Manual testing evidence and Notion documentation.
- Defect report and confidence gaps.
- Fresh clone verification.
- Successful CI verification for commit 16ae96d.
- Fresh clone and CI Notion documentation.
- Updated test plan execution summary.
- Repository AI usage documentation.

**Pending:**

- Final documentation commit and CI verification.
- Consolidated AI usage Notion page.
- Final deliverable review.
- Scheduled Day 19 live activities and feedback.
- Slack updates at the appropriate times.

The final release recommendation and README improvements will be completed during Day 20.
## 29. Final CI Failures and AI-Assisted Investigation

### Purpose

To investigate why the automated suite failed in GitHub Actions after previously passing locally, in a fresh clone and in CI.

### Initial Results

GitHub Actions run 13 failed during two consecutive attempts.

First attempt:

- S02 and S03 reached the 30-second test timeout during catalogue retrieval.
- The smoke test passed.
- Overall result: 1 passed, 2 failed.

Second attempt:

- S03 and the smoke test passed.
- S02 displayed nine products instead of the four expected matching products.
- Five unrelated products were included.
- Overall result: 2 passed, 1 failed.

### AI Assistance

I shared the failed CI results with AI to help investigate the failures.

AI guided me through reviewing the following files:

- tests/search-partial.spec.ts
- pages/SearchPage.ts
- playwright.config.ts
- .github/workflows/playwright.yml

I retrieved the actual file contents through the VS Code terminal and shared them for review.

### AI Contributions

AI identified two possible weaknesses:

1. S02 and S03 both retrieve the complete catalogue from the live API. Concurrent execution may contribute to delayed API responses.
2. The SearchPage method does not explicitly wait for the search API response. The search heading may update before the filtered products finish loading.

AI also reviewed the existing product comparison assertion and recommended retaining it because it correctly detects missing and unexpected products.

### Limitations of the AI Analysis

AI could suggest possible explanations based on the available logs and code, but it could not establish the actual root cause.

The unexpected products appeared consistent with unfiltered catalogue results, but this explanation was not confirmed through network evidence.

The failures were therefore not classified as confirmed product defects.

## 30. Controlled CI Configuration Change

### Purpose

To investigate whether reducing simultaneous API requests improves CI reliability.

### AI Assistance

AI recommended running the automated tests sequentially using one worker before making any changes to the test code.

AI provided the complete updated GitHub Actions workflow and the commands for reviewing, committing and pushing the change.

### Configuration Change

Previous command:

    npm test -- --reporter=list,html

Updated command:

    npm test -- --workers=1 --reporter=list,html

### My Verification

I updated the workflow file and reviewed the Git diff.

The only functional change was the addition of --workers=1.

I committed and pushed the change to the main branch.

Commit: 2e98238

Commit message: Run CI tests sequentially to reduce API concurrency

The working tree was clean after the push.

### Changes Deliberately Avoided

- Removing or weakening assertions.
- Introducing fixed waits.
- Increasing test timeouts without further evidence.
- Adding retries to hide intermittent failures.
- Marking tests as expected failures without a confirmed product defect.

The purpose was to investigate one change at a time.

## 31. CI Recovery Verification

### Actual Results

GitHub Actions run 14 completed successfully.

| Test | Result | Duration |
|---|---|---|
| S03 - API search | PASS | 2.5 seconds |
| S02 - UI partial search | PASS | 5.1 seconds |
| Smoke test | PASS | 1.6 seconds |

- Workers: 1
- Total tests: 3
- Passed: 3
- Failed: 0
- Skipped: 0
- Test execution duration: 10.7 seconds
- Workflow duration: 1 minute 8 seconds

Both search tests retrieved six catalogue pages containing 50 products.

The expected and actual search results matched.

### AI Assistance

AI helped interpret the successful CI results and explained that one successful execution does not establish the root cause of the earlier failures.

AI recommended retaining the single-worker configuration while documenting the remaining reliability risk.

### Supporting Evidence

- day19-final-ci-timeout-failure.png
- day19-final-ci-search-mismatch.png
- day19-ci-recovery-summary.png
- day19-ci-recovery-tests-passed.png

Successful CI execution:

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48408504295/job/148677301905

## 32. Final Documentation Updates

### AI Assistance

AI drafted the updated defect report and the final CI investigation section for the test plan.

The documentation was based on the existing repository files, terminal outputs and CI screenshots.

### Documents Updated

- docs/defects.md
- docs/test-plan.md
- docs/ai-log.md

The CI failures were recorded as OBS-05 in the defect report.

The earlier unsuccessful executions were preserved rather than removed from the testing history.

The test plan was updated with the successful recovery results, remaining risks and the latest successful CI link.

### Final Testing Status

- Total planned scenarios: 23
- Executed scenarios: 12
- Passed scenarios at latest verification: 10
- Partial passes: 2
- Unexecuted scenarios: 11
- Confirmed product defects: 0
- Overall execution coverage: 52.2%
- Latest automated suite: 3 passed

The earlier fresh clone verification was completed using commit 16ae96d.

A new fresh clone has not been performed following the CI configuration change.

The final fresh clone verification remains scheduled for Day 20.

## 33. What I Learned from the CI Investigation

I learned that tests passing locally does not guarantee that they will always pass in CI.

I also learned that:

- A failed automated test does not automatically mean there is a product defect.
- Concurrent requests may affect testing against a shared live environment.
- Changing one configuration setting at a time makes investigations easier to evaluate.
- A successful retry does not prove that an intermittent issue has been permanently resolved.
- Strong assertions should be preserved even when they expose unexpected failures.
- Previous failures should remain documented after a successful recovery.
- AI suggestions should be checked against actual code, logs and execution results.

The remaining automation reliability risk will be considered when preparing the final release recommendation.

## 34. Updated Day 19 Preparation Status

The practical testing, CI investigation and repository documentation updates have been prepared in advance of the scheduled Day 19 session.

The latest verified CI execution is successful.

The following activities remain pending:

- Final documentation commit and CI verification.
- Final Notion evidence and AI usage consolidation.
- Scheduled Day 19 stand-up.
- Live workshop participation.
- Presentation and peer feedback.
- Trainer feedback.

No live workshop participation or feedback has been claimed before the scheduled session.
# Day 20 - Final Verification, Release Recommendation and Handover

Date: 11 December 2026

## 35. Interview Preparation and Group Exercise

### Purpose

To understand how to approach unclear requirements, prioritise testing and explain QA decisions during an interview.

### Prompt Summary

- What should I answer in my group?
- What questions should we ask the Product Owner?
- What should come first?
- What should we automate?

### AI Assistance

AI helped identify unclear requirements in the group ordering and payment exercise.

The discussion included:

- Equal payment splitting compared with individual payments.
- Payment deadlines and delayed payment confirmations.
- Duplicate payment risks.
- Order cancellation and payment recalculation.
- Prioritising important payment-related scenarios for automation.

AI also helped organise the interview preparation notes.

### What I Learned

Requirements should be clarified before test cases are written.

Scenarios involving payments and financial calculations should receive high priority because mistakes can directly affect customers.

Not every scenario needs to be automated.

## 36. Repository Review and README Preparation

### Purpose

To prepare the repository for someone else to clone, understand and execute the tests.

### Prompt Summary

I requested step-by-step guidance on reviewing the repository and completing the final documentation.

### AI Assistance

AI provided PowerShell and Git commands to:

- Confirm the repository location and branch.
- Check the working tree.
- Review the existing automated test files.
- Search for unfinished test markers.
- Review the README.
- Verify documentation changes.

AI drafted the updated README using the actual repository structure and completed testing results.

### Verification

The repository contained three automated tests:

- S02 - UI partial search.
- S03 - API search.
- Toolshop smoke test.

The review found no matching unfinished test markers, skipped tests, exclusive tests or expected-failure annotations.

The README was updated to explain:

- Installation and execution commands.
- Automated and manual testing coverage.
- Known observations.
- Coverage limitations.
- Repository structure.
- Supporting documentation.

### What I Learned

A README should describe the actual project rather than retain outdated starter instructions.

Someone unfamiliar with the repository should be able to understand what was tested and how to execute the tests.

## 37. Final Scenario Execution Status

### Purpose

To ensure that all planned scenarios had an accurate execution status.

### AI Assistance

AI helped consolidate the existing manual and automated testing results into a final scenario execution table.

The table was based on the previously recorded testing evidence.

### Verified Results

- Total planned scenarios: 23.
- Automated scenarios: 2.
- Manual scenarios executed: 10.
- Total executed scenarios: 12.
- Passed scenarios at latest verification: 10.
- Partial passes: 2.
- Not executed: 11.
- Confirmed product defects: 0.
- Execution coverage: 52.2%.

S05 and S19 remained partial passes because exact price boundary inclusivity could not be fully verified.

### What I Learned

A partially verified requirement should not be reported as a complete pass.

Unexecuted scenarios must remain clearly identified.

## 38. Release Recommendation Preparation

### Purpose

To compare the completed testing against the agreed release criteria.

### Prompt Summary

I requested guidance on preparing a release recommendation supported by the actual testing evidence.

### AI Assistance

AI helped compare the available evidence against the three release options:

- Ship.
- Hold.
- Ship with known risks.

AI drafted the release recommendation and helped explain the remaining functional and reliability risks.

### Recommendation

HOLD (Conditional).

The main reason for the initial recommendation was that two high-priority price boundary scenarios remained partially verified.

The recommendation was later updated to include the recurring Day 20 search reliability failures.

### What I Learned

A release recommendation should be based on the quality and completeness of the evidence, not only the number of passing tests.

A green automated test run does not automatically mean that all release criteria have been met.

## 39. Handover Presentation Preparation

### Purpose

To prepare a short presentation explaining the testing completed, findings, risks and release recommendation.

### AI Assistance

AI helped organise the presentation into five sections:

1. Release recommendation.
2. What was tested and why.
3. Findings and supporting evidence.
4. Remaining coverage gaps and risks.
5. Recommended next actions.

AI also drafted a speaking script and suggested which repository documents and test evidence to display.

### Status

The presentation outline and speaking script were prepared.

The rehearsal and recording were postponed.

No completed presentation recording or peer feedback is claimed in this entry.

### What I Learned

A QA handover should communicate the recommendation clearly and support it with evidence.

The audience should understand what was tested, what remains uncertain and what should happen next.

## 40. Final Fresh Clone Verification

### Purpose

To verify that the repository could be cloned and executed in a separate folder.

### AI Assistance

AI provided the commands for cloning the repository, installing dependencies and running the automated tests.

The verification was performed using commit ac3e19f.

### Commands Executed

    npm ci
    npx playwright install chromium
    npm test

### Initial Results

- S02: FAIL.
- S03: PASS.
- Smoke test: PASS.
- Overall result: 2 passed, 1 failed.
- Execution duration: 31.6 seconds.

S02 reached the 30-second test timeout while waiting for the first product name to become visible.

### AI-Assisted Investigation

AI guided the inspection of the Playwright error-context.md file.

The error context showed:

- An active search heading for "pli".
- Missing product names.
- Empty product headings.
- Unpopulated category and brand options.

AI identified possible explanations involving API response delays, product loading and UI synchronisation.

These were treated as possible causes rather than confirmed findings.

### Supporting Evidence

- day20-final-fresh-clone-test-failure.png

### What I Learned

A fresh clone can reveal problems that were not observed during earlier successful executions.

Error context should be inspected before changing test code.

## 41. Sequential Local Recovery

### Purpose

To determine whether the automated suite could complete successfully when executed sequentially.

### AI Assistance

AI recommended changing one execution variable by running the suite with one worker.

### Command Executed

    npm test -- --workers=1

### Results

- Total tests: 3.
- Passed: 3.
- Failed: 0.
- Execution duration: 28.5 seconds.
- Catalogue pages checked: 6.
- Catalogue products checked: 50.
- Expected matching products: 4.
- Actual matching products: 4.

No test code, assertions or timeouts were changed.

### Supporting Evidence

- day20-fresh-clone-sequential-tests-passed.png

### What I Learned

Sequential execution can reduce simultaneous requests to the live environment.

However, a successful sequential execution does not establish that concurrency caused the earlier failure.

## 42. Day 20 CI Failure Investigation

### Purpose

To investigate the failed GitHub Actions execution.

### AI Assistance

AI helped interpret the workflow logs and compare the failure with the earlier Day 19 CI investigation.

### Actual Results

Workflow: Playwright Tests #17, attempt 1.

Commit: ac3e19f.

- S03: PASS.
- Smoke test: PASS.
- S02: FAIL.
- Overall result: 2 passed, 1 failed.
- Expected matching products: 4.
- Actual displayed products: 9.

The five unexpected products were:

- Bolt Cutters.
- Claw Hammer.
- Claw Hammer with Shock Reduction Grip.
- Hammer.
- Thor Hammer.

The failure occurred despite the workflow using one worker.

The same unexpected product names had appeared during an earlier CI failure.

### Investigation Decision

The existing product comparison assertion was retained because it detects both missing and unexpected products.

No fixed waits, increased timeouts, weakened assertions or expected-failure annotations were introduced.

### Supporting Evidence

- day20-ci-run17-test-failure.png

Failed CI execution:

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827/job/149886752885

### What I Learned

The recurrence showed that sequential execution had not eliminated the reliability issue.

The original cause remained unconfirmed.

## 43. Controlled CI Recovery

### Purpose

To check whether the same workflow could complete successfully without code changes.

### AI Assistance

AI recommended one controlled rerun of the existing workflow.

### Results

Workflow: Playwright Tests #17, attempt 2.

- Workers: 1.
- Total tests: 3.
- Passed: 3.
- Failed: 0.
- Test execution duration: 14.8 seconds.
- Workflow duration: 1 minute 18 seconds.
- Catalogue pages checked: 7.
- Catalogue products checked: 55.
- Expected matching products: 4.
- Actual matching products: 4.

The Playwright HTML report was uploaded successfully.

### Supporting Evidence

- day20-ci-run17-recovery-summary.png
- day20-ci-run17-recovery-tests-passed.png

CI workflow:

https://github.com/Jane-wahu/qa-bootcamp-capstone-jane/actions/runs/48756956827

### What I Learned

The live catalogue contained 55 products during CI compared with 50 during the earlier local execution.

Dynamic test data retrieval is useful when testing against a changing catalogue.

The successful rerun does not prove that the intermittent failure has been permanently resolved.

## 44. Final Repository Documentation

### Purpose

To ensure that the final documentation accurately reflected the completed testing and outstanding risks.

### AI Assistance

AI drafted the final documentation updates using the existing repository files, terminal outputs and GitHub Actions evidence.

The following documents were updated:

- README.md.
- docs/defects.md.
- docs/test-plan.md.
- docs/release-recommendation.md.
- docs/ai-log.md.

### README Updates

The recommended test execution command was changed to:

    npm test -- --workers=1

The README was updated to explain the Day 20 failures, recovery results, limitations and release recommendation.

### Defect Report Updates

Two additional observations were documented:

- OBS-06 - Day 20 Fresh Clone UI Search Timeout.
- OBS-07 - Recurring CI Search Result Mismatch.

The previous five observations were preserved.

The new observations were not classified as confirmed product defects because their underlying cause remained unconfirmed.

### Test Plan Updates

The final verification results were appended without removing the previous scenario tables or manual testing evidence.

### Release Recommendation Updates

The HOLD recommendation was retained.

The final recommendation included both the incomplete price boundary verification and recurring search reliability issues.

### What I Learned

Documentation should preserve unsuccessful executions as well as successful ones.

Removing failed results after a successful retry would give an incomplete picture of testing reliability.

## 45. AI Corrections and Limitations

### Repository Location

During the documentation review, the terminal was still pointing to the fresh clone folder.

The terminal output was checked, and the original repository location was confirmed before editing the documentation.

This reinforced the importance of checking the working directory before making changes.

### Formatting Correction

The AI-generated release recommendation contained trailing spaces on three lines.

Git identified these through:

    git diff --check

AI provided a PowerShell command to remove the trailing whitespace.

The command was executed, and the formatting errors were no longer reported.

### Unconfirmed Root Cause

AI suggested possible explanations for the intermittent failures, including concurrent requests and UI synchronisation.

The Day 20 CI failure occurred despite sequential execution.

Therefore, the earlier concurrency explanation could not be accepted as a confirmed root cause.

Sequential execution was retained as a mitigation rather than described as a permanent fix.

### AI Limitations

AI could help interpret the supplied evidence, suggest commands and draft documentation.

However, AI could not independently establish the underlying cause of the intermittent failures from the available logs.

The actual terminal outputs, browser observations and CI results remained the basis for reporting the outcomes.

## 46. Overall AI Usage Reflection

Throughout the capstone, AI assisted with:

- Understanding and clarifying requirements.
- Preparing test scenarios and prioritising risks.
- Drafting and reviewing automated tests.
- Preparing API verification commands.
- Investigating unexpected results.
- Interpreting terminal outputs and CI logs.
- Preparing repository documentation.
- Organising Notion evidence.
- Drafting the release recommendation.
- Preparing the handover presentation.
- Providing step-by-step guidance throughout the project.

AI generated substantial portions of the code suggestions, commands and documentation used during the project.

I executed the practical steps, supplied the observed results, reviewed the suggested changes and saved the supporting evidence.

The testing results were based on actual executions rather than assumed successful outcomes.

### Important Lessons

- AI-generated commands should be checked against actual API response structures.
- AI-generated tests should be reviewed for weak or incomplete assertions.
- AI-generated documentation should be checked for accuracy and formatting.
- Possible explanations should not be reported as confirmed root causes without evidence.
- Successful retries should not erase earlier failures.
- Release decisions should reflect outstanding risks and incomplete requirements.

In future projects, I intend to use AI as a supporting tool while continuing to develop my own test design, debugging and decision-making skills.

## 47. Day 20 Repository Status

### Latest Verified Testing Results

- Total planned scenarios: 23.
- Executed scenarios: 12.
- Passed at latest verification: 10.
- Partial passes: 2.
- Not executed: 11.
- Confirmed product defects: 0.
- Execution coverage: 52.2%.
- Latest sequential local execution: 3 passed.
- Latest CI recovery execution: 3 passed.
- Release recommendation: HOLD.

The fresh clone and CI verification results relate to commit ac3e19f.

### Remaining Activities at the Time of This Entry

- Commit and push the final documentation.
- Verify the CI execution for the final documentation commit.
- Complete the final repository verification.
- Complete the Day 20 Notion evidence.
- Submit the repository and required supporting evidence.
- Rehearse and record the handover presentation.
- Complete the remaining reflection and feedback activities.

The intermittent search reliability issue remains unresolved.

The successful recovery executions have been documented without claiming that the underlying issue has been permanently fixed.


