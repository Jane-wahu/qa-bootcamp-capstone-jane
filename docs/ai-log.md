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
