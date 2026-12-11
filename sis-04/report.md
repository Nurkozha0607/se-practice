# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

<!-- The ONLY file you write prose in. Keep every numbered heading (## 1. … ## 10.), every
     ### sub-heading and every **Label:** word — the checker finds your answers by them.
     Replace every "ChatGPT" and "RUN  v3.2.7 C:/Users/gggbo/OneDrive/Desktop/se-practice/se-practice/sis-04/app

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/dist/**, **/cypress/**, **/.{idea,git,cache,output,temp}/**, **/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build,eslint,prettier}.config.*". Delete these <!-- --> comments if you like. -->

## 1. Setup and starting point

<!-- Model: the exact model with its version, as the tool shows it ("ChatGPT" is a tool, not a
     model). If the tool does not show it, write: not displayed
     Starting point: week-08 | week-07 | sis-03 | starter   (README section 3)
     Baseline commit: the commit that brings your starting point into sis-04/app/ UNCHANGED —
     git rev-parse --short HEAD right after that commit. It is your "initial version". -->

| Item | Value |
| --- | --- |
| Assistant (tool) | GPT-6.2 |
| Assistant model | starter |
| Starting point | 1695d96 |
| Baseline commit | ts |
| Language (ts or js) | 3.2.7 |
| Vitest version | Windows, VS Code, PowerShell (sis-04/app) |
| Where I ran the tests | (write here) |

### 1.1 Baseline run

<!-- Before you change anything: run the tests of your starting point inside app/ and paste the
     REAL output. No tests yet (starter, sis-03)? Paste the run anyway: Vitest prints
     "No test files found". That is your honest "original" number, 0/0. -->

```text
- src/App.tsx: room data, booking validation, UI and state.
- src/index.css: application styling.
- src/main.tsx: React entry point.
- package.json: dependencies and scripts.
- vite.config.ts: Vite configuration.
```

## 2. Context for the assistant

### 2.1 Repository map

<!-- The concise map you gave the assistant: the files that matter and one line each on what
     they do. A tree is fine:  src/App.tsx — the page, holds the rooms and the form … -->

```text
Analyze my SIS 04 Smart Campus Room Availability Checker baseline (commit 1695d96).

Repository map:
- src/App.tsx: room data, booking validation, UI and state.
- src/index.css: application styling.
- src/main.tsx: React entry point.
- package.json: dependencies and scripts.
- vite.config.ts: Vite configuration.

Preserve AC1-AC6:
AC1: Valid time interval, start strictly after now, end no later than 1440.
AC2: Maximum booking duration is 120 minutes.
AC3: Blocked rooms are unavailable.
AC4: Overlapping bookings are unavailable; touching intervals are allowed.
AC5: Availability checks must not mutate existing bookings.
AC6: Clear and responsive UI feedback.

Implement F1-F5:
F1: Room capacity must be greater than or equal to attendees.
F2: Rooms must contain ALL selected equipment.
F3: Blocked rooms must never be reported available.
F4: Show a clear empty state when no rooms match.
F5: Changing the selected room refreshes availability using that room's own bookings.

Constraints: at least four fictional rooms, no login, payments, live APIs or database. Use TypeScript, React and Vitest. Separate rooms.ts, booking.ts, filter.ts and UI. Analyze the baseline code I provided, identify maintainability risks with concrete evidence, and suggest a numbered improvement plan. Do not modify source code yet.
```

### 2.2 The context message as sent

<!-- The whole first message of your analysis chat: the map, AC1–AC6, F1–F5 and the constraints
     (no login, payments, live APIs or database; fictional data only). Unedited. -->

```text
(paste here)
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

<!-- At least three, found in YOUR starting code. "Where" names a file or a function(),
     e.g. src/App.tsx, check(). Evidence is what you saw, not what the assistant said.
     Priority: High / Medium / Low. -->

| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | Mixed responsibilities | src/App.tsx | ROOMS, React state, check() and JSX share one file. | High |
| 2 | Limited testability | src/App.tsx, check() | Booking rules are inside a React event handler. | High |
| 3 | Stale result | src/App.tsx, room selector | onChange only calls setRoomId; result is not recalculated. | High |
| 4 | Blocked state ownership | src/App.tsx, check() | else if (blocked) reads UI state, not room.blocked. | High |
| 5 | Limited catalog | src/App.tsx, ROOMS | Two rooms; Room has no capacity or equipment. | Medium |
| 6 | Repeated validation | src/App.tsx, check() | s < e is checked in both error handling and the booking decision. | Medium |

### 3.2 Improvement plan — before editing

<!-- Numbered, in the order you will do it, smallest safe step first. Written BEFORE you change
     code: the commit that adds this section comes before the commit that changes app/src. -->

1. Preserve the baseline and record the original test output.
2. Commit this analysis before editing source files.
3. Write tests for booking rules and boundary cases before implementing the modules.
4. Extract canBook into booking.ts and run the tests.
5. Move room data into rooms.ts and extend the fictional catalog.
6. Implement and test filterRooms using capacity and every selected equipment item.
7. Implement and test checkRoom using the selected room's own blocked status and bookings.
8. Update the UI with filters, empty state and refreshed availability; run the suite after each change.
9. Remove repeated interval validation and update architecture diagrams.
10. Collect real test output, screenshots and quality measurements, then validate the submission.

### 3.3 One AI suggestion I rejected or modified

| Suggestion (as the assistant made it) | Decision | Why — with the AC, F-rule, test or file behind it |
| --- | --- | --- |
| Automatically exclude blocked rooms from `filterRooms()` so users only see rooms that can potentially be booked. | Rejected | F1 and F2 filter by capacity and equipment; F3 requires blocked rooms to be unavailable. I reject excluding blocked rooms: they should remain visible but must be reported as unavailable according to F3. |

## 4. Feature extension (Task 2)

### 4.1 What I added

<!-- Short: the catalog (how many rooms, which equipment), how the filter is chosen on the page,
     what the empty state says, what happens to an old result when the room changes. -->

(write here)

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | (write here) |
| `evidence/filter-empty.png` | (write here) |
| `evidence/switch-a.png` | (write here) |
| `evidence/switch-b.png` | (write here) |
| `evidence/narrow.png` | (write here) |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | (write here) |
| `src/booking.ts` | (write here) |
| `src/filter.ts` | (write here) |
| (write here) | (write here) |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| (write here) | (write here) | (write here) |
| (write here) | (write here) | (write here) |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| (write here) | (write here) |

## 6. Automated tests (Task 4)

### 6.1 Test plan

<!-- One row per required ID. A test may carry several IDs in its title,
     e.g. test('T06 B1 AC2: exactly 120 minutes is available', …) covers B1 and AC2. -->

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | (write here) | (write here) |
| AC2 | (write here) | (write here) |
| AC3 | (write here) | (write here) |
| AC4 | (write here) | (write here) |
| AC5 | (write here) | (write here) |
| F1 | (write here) | (write here) |
| F2 | (write here) | (write here) |
| F3 | (write here) | (write here) |
| F4 | (write here) | (write here) |
| F5 | (write here) | (write here) |
| B1 | (write here) | (write here) |
| B2 | (write here) | (write here) |
| B3 | (write here) | (write here) |
| B4 | (write here) | (write here) |
| B5 | (write here) | (write here) |
| B6 | (write here) | (write here) |
| INT | (write here) | (write here) |

### 6.2 Commands

<!-- The commands exactly as you typed them, from app/. -->

```text
(paste here)
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
(paste here)
```

## 7. Quality evaluation (Task 5)

<!-- Original = your baseline commit. Final = what you submit. "How I obtained it" says how you
     measured, so someone else could repeat it: "1.1 and 6.3 runs", "counted in 5.3",
     "git ls-files app/src". Do not invent a metric. Tests: write passed/total, e.g. 19/19. -->

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | (write here) | (write here) | (write here) |
| Duplicated logic locations removed | (write here) | (write here) | (write here) |
| Code structure: modules and their responsibilities | (write here) | (write here) | (write here) |
| Remaining limitation | (write here) | (write here) | (write here) |

## 8. AI evidence appendix

<!-- At least three exchanges, one ### 8.N block each: the analysis (Task 1), the plan, and at
     least one implementation, refactoring or test exchange. Copy the block for more.
     The prompt as you sent it; the output may be cut to the part you used, with "[…]" where
     you cut. Verified by: the test, run, file or check that confirmed it — not "it looked right". -->

### 8.1 Exchange 1

**Tool and model:** ChatGPT, GPT-6.2
**Date:** 2026-12-11
**Purpose:** Baseline analysis and improvement plan.

**Prompt:**

```text
Analyze my SIS 04 Smart Campus Room Availability Checker baseline (commit 1695d96).

Repository map:
- src/App.tsx: room data, booking validation, UI and state.
- src/index.css: application styling.
- src/main.tsx: React entry point.
- package.json: dependencies and scripts.
- vite.config.ts: Vite configuration.

Preserve AC1-AC6:
AC1: Valid time interval, start strictly after now, end no later than 1440.
AC2: Maximum booking duration is 120 minutes.
AC3: Blocked rooms are unavailable.
AC4: Overlapping bookings are unavailable; touching intervals are allowed.
AC5: Availability checks must not mutate existing bookings.
AC6: Clear and responsive UI feedback.

Implement F1-F5:
F1: Room capacity must be greater than or equal to attendees.
F2: Rooms must contain ALL selected equipment.
F3: Blocked rooms must never be reported available.
F4: Show a clear empty state when no rooms match.
F5: Changing the selected room refreshes availability using that room's own bookings.

Constraints: at least four fictional rooms, no login, payments, live APIs or database. Use TypeScript, React and Vitest. Separate rooms.ts, booking.ts, filter.ts and UI. Analyze the baseline code I provided, identify maintainability risks with concrete evidence, and suggest a numbered improvement plan. Do not modify source code yet.
```

**Output used:**

```text
The baseline application combines room data, availability rules, user interface rendering and state management inside App.tsx. This makes independent testing and future feature extension more difficult.
[…]
Suggestion: Automatically exclude blocked rooms from filterRooms() so users only see rooms that can potentially be booked.
[…]
Instead, keep blocked rooms in matching filter results and make checkRoom() return false for them.
```

**Problems found:** The proposed exclusion would mix filtering and availability responsibilities.
**Changes made:** I rejected the exclusion suggestion; source changes are pending.
**Verified by:** Baseline source and supplied terminal output; final F3 verification is pending.

### 8.2 Exchange 2

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.3 Exchange 3

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

## 9. Checker results and known fails

<!-- Every check still FAIL or ERROR in your last run of python tests/check_sis.py, and why.
     The same IDs go in submission.yml known_fails. None left? Write: none. -->

| Check | Why it still fails |
| --- | --- |
| (write here) | (write here) |

## 10. AI reflection (Task 6)

<!-- 200–300 words, your own words, no assistant. Answer all five:
     What context did you provide the AI assistant? Which generated suggestions were useful or
     incorrect? What did you personally verify? How did tests influence your engineering
     decisions? What would you improve next? -->

(write here)
