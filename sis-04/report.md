# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

 comments if you like. -->

## 1. Setup and starting point

| Item | Value |
| --- | --- |
| Assistant (tool) | ChatGPT |
| Assistant model | GPT-6.2 |
| Starting point | starter |
| Baseline commit | 1695d96 |
| Language (ts or js) | ts |
| Vitest version | 3.2.7 |
| Where I ran the tests | Windows, VS Code, PowerShell (sis-04/app) |

### 1.1 Baseline run

```text
RUN  v3.2.7 C:/Users/gggbo/OneDrive/Desktop/se-practice/se-practice/sis-04/app

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/dist/**, **/cypress/**, **/.{idea,git,cache,output,temp}/**, **/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build,eslint,prettier}.config.*
```

## 2. Context for the assistant

### 2.1 Repository map

```text
- src/App.tsx: room data, booking validation, UI and state.
- src/index.css: application styling.
- src/main.tsx: React entry point.
- package.json: dependencies and scripts.
- vite.config.ts: Vite configuration.
```

### 2.2 The context message as sent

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

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks



| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | Mixed responsibilities | src/App.tsx | ROOMS, React state, check() and JSX share one file. | High |
| 2 | Limited testability | src/App.tsx, check() | Booking rules are inside a React event handler. | High |
| 3 | Stale result | src/App.tsx, room selector | onChange only calls setRoomId; result is not recalculated. | High |
| 4 | Blocked state ownership | src/App.tsx, check() | else if (blocked) reads UI state, not room.blocked. | High |
| 5 | Limited catalog | src/App.tsx, ROOMS | Two rooms; Room has no capacity or equipment. | Medium |
| 6 | Repeated validation | src/App.tsx, check() | s < e is checked in both error handling and the booking decision. | Medium |

### 3.2 Improvement plan — before editing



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

Four fictional rooms (A-101, B-204, C-305, D-410) have capacities of 10, 20, 30 and 50. The catalog includes Projector, Whiteboard and Computers. Attendee count and all selected equipment determine matches. Blocked rooms remain visible but unavailable. No matches produces an explicit empty state. Changing the selected room refreshes the availability result using its own bookings.

### 4.2 Demonstration

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | 20 attendees and Computers selected; C-305 and D-410 match, including the blocked room. |
| `evidence/filter-empty.png` | 100 attendees and no equipment selected; zero matches and an empty-state message. |
| `evidence/switch-a.png` | A-101 selected for 10:00–11:00; existing booking makes it unavailable. |
| `evidence/switch-b.png` | B-204 selected for the same interval; availability changes to available. |
| `evidence/narrow.png` | Application displayed in mobile emulation; current saved image is landscape and fails E3. |

## 5. Refactoring (Task 3)



### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | Fictional catalog and room/interval types. |
| `src/booking.ts` | Availability rules and selected-room lookup. |
| `src/filter.ts` | Capacity and all-equipment filtering. |
| `src/App.tsx` | UI state, selection, filters and feedback. |
| `src/index.css` | Responsive layout and styling. |
| `src/booking.test.ts` | Automated regression, feature, boundary and integration tests. |

### 5.2 Design decisions

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| Extract pure booking rules | Keep rules inside React handler | AC1–AC5 can be tested independently without rendering the interface. |
| Keep blocked rooms visible | Exclude blocked rooms from filter results | F3 concerns availability while F1 and F2 define catalog matching. |
| Derive result from selected room | Store a stale independent result | F5 requires the result to reflect the selected room's own bookings. |

### 5.3 Duplication removed

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| `src/App.tsx`, check(): start-before-end comparison repeated in validation and booking decision. | Booking interval rule centralized in `canBook`; UI derives feedback without repeating the same interval comparison. |

## 6. Automated tests (Task 4)

### 6.1 Test plan

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | AC1: start equal to now is invalid | start = now → false |
| AC2 | AC2 B1: exactly 120 minutes is available | 120 minutes → true |
| AC3 | AC3: blocked room is unavailable | blocked → false |
| AC4 | AC4 B4: overlapping is unavailable | overlap 630–690 → false |
| AC5 | AC5: booking data remains unchanged | bookings unchanged |
| F1 | F1: capacity meets attendee requirement | 20 attendees → b,c,d |
| F2 | F2: all selected equipment is required | projector and whiteboard → a,d |
| F3 | F3: blocked room stays visible but unavailable | blocked c matches but unavailable |
| F4 | F4: no matching rooms returns empty array | 100 attendees → empty |
| F5 | F5: selected room uses its own bookings | 600–660: a false, b true |
| B1 | AC2 B1: exactly 120 minutes is available | 120 minutes → true |
| B2 | AC2 B2: 121 minutes is unavailable | 121 minutes → false |
| B3 | AC4 B3: touching after is available | 660–720 → true |
| B4 | AC4 B4: overlapping is unavailable | 630–690 → false |
| B5 | B5: capacity equal to attendees is included | capacity 10, attendees 10 → included |
| B6 | B6: capacity one below attendees is excluded | capacity 10, attendees 11 → excluded |
| INT | INT: filter rooms then check availability | filter 20/projector then check b → true |

### 6.2 Commands

```text
npx vitest run
npm run build
```

### 6.3 Final run

```text
RUN  v3.2.7 C:/Users/gggbo/OneDrive/Desktop/se-practice/se-practice/sis-04/app

 ✓ src/booking.test.ts (19 tests) 4ms
   ✓ Booking rules > AC1: start equal to now is invalid 1ms
   ✓ Booking rules > AC1: zero duration is invalid 0ms
   ✓ Booking rules > AC1: reversed interval is invalid 0ms
   ✓ Booking rules > AC1: end after midnight is invalid 0ms
   ✓ Booking rules > AC2 B1: exactly 120 minutes is available 0ms
   ✓ Booking rules > AC2 B2: 121 minutes is unavailable 0ms
   ✓ Booking rules > AC3: blocked room is unavailable 0ms
   ✓ Booking rules > AC4 B3: touching after is available 0ms
   ✓ Booking rules > AC4: touching before is available 0ms
   ✓ Booking rules > AC4 B4: overlapping is unavailable 0ms
   ✓ Booking rules > AC5: booking data remains unchanged 1ms
   ✓ Room catalog and filters > F1: capacity meets attendee requirement 0ms
   ✓ Room catalog and filters > F2: all selected equipment is required 0ms
   ✓ Room catalog and filters > F3: blocked room stays visible but unavailable 1ms
   ✓ Room catalog and filters > F4: no matching rooms returns empty array 0ms
   ✓ Room catalog and filters > F5: selected room uses its own bookings 0ms
   ✓ Room catalog and filters > B5: capacity equal to attendees is included 0ms
   ✓ Room catalog and filters > B6: capacity one below attendees is excluded 0ms
   ✓ Room catalog and filters > INT: filter rooms then check availability 0ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  23:36:17
   Duration  582ms (transform 41ms, setup 0ms, collect 51ms, tests 4ms, environment 0ms, prepare 105ms)
```

## 7. Quality evaluation (Task 5)

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | 0/0 | 19/19 | Baseline and final Vitest output in sections 1.1 and 6.3. |
| Duplicated logic locations removed | 0 removed | 1 removed | Counted the repeated validation location described in section 5.3. |
| Code structure: modules and their responsibilities | App.tsx combines data, rules and UI | rooms.ts, booking.ts, filter.ts, App.tsx separate responsibilities | Compared baseline and final source structure and diagrams. |
| Remaining limitation | Two fixed rooms and no filters | Fictional in-memory catalog; no automated browser UI tests | Inspected catalog and test scope; UI demonstrated manually. |

## 8. AI evidence appendix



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
**Changes made:** I rejected the exclusion suggestion; the implementation retains blocked rooms.
**Verified by:** Baseline source and supplied terminal output; F3 test passed in the final run.

### 8.2 Exchange 2

**Tool and model:** ChatGPT, GPT-6.2
**Date:** 2026-12-11
**Purpose:** Test-first implementation

**Prompt:**

```text
Implement the approved SIS 04 improvement plan. Preserve AC1-AC6 and implement F1-F5. Write Vitest tests before implementing rooms.ts, booking.ts and filter.ts. Keep blocked rooms visible but unavailable. Use a fixed fictional catalog and explain the implementation steps.
```

**Output used:**

```text
Implementation output included 19 Vitest tests and separate rooms.ts, booking.ts and filter.ts modules. [Summary of output, not a verbatim transcript.]
```

**Problems found:** Initial test run could not import booking because the module had not been created.
**Changes made:** Created the three modules and retained blocked rooms in filter results.
**Verified by:** Test-first failure and subsequent 19/19 run; commit 2ab58b5.

### 8.3 Exchange 3

**Tool and model:** ChatGPT, GPT-6.2
**Date:** 2026-12-11
**Purpose:** Review checker failures

**Prompt:**

```text
SIS #04 - the room catalog, the refactoring, the tests, the report

PASS   A1   project in app/: package.json, src/booking with canBook                     app/src/booking.ts, canBook
PASS   A2   src/rooms: ROOMS with 4+ rooms, every field                                 4 rooms, every field
PASS   A3   src/filter: filterRooms reads capacity and equipment                        filterRooms reads capacity and equipment
PASS   A4   checkRoom in src/booking reuses canBook with the chosen room                checkRoom reuses canBook
PASS   A5   the UI imports the rules and holds no room data or rule of its own          UI in 2 file(s), rules imported
PASS   A6   canBook still enforces AC1-AC5                                              AC1-AC5 rules in place
FAIL   A7   clean and in scope: no node_modules, .env, network, storage, login          app contains node_modules/ - delete it
ERROR  A8   app/README.md: setup, run and test commands                                 no README.md in app/ - setup, run and test commands
PASS   S1   test files import vitest and the real modules                               1 test file(s)
PASS   S2   nothing mocked, skipped, focused or table-driven                            every test runs
PASS   S3   10 tests or more                                                            19 tests
PASS   S4   regression tests AC1-AC5                                                    AC1-AC5 each have a test
PASS   S5   feature tests F1-F5 on filterRooms / checkRoom                              F1-F5 each have a test
PASS   S6   boundary tests B1-B6                                                        B1-B6 each have a test
PASS   S7   an INT integration or UI behaviour test                                     integration test present
PASS   D1   diagrams/before.puml and after.puml are PlantUML                            two PlantUML diagrams
PASS   D2   after.puml names rooms, booking, filter and the UI, and differs             the four parts are named
PASS   E1   evidence: filter-match and filter-empty                                     evidence/filter-match.png, evidence/filter-empty.png
PASS   E2   evidence: switch-a and switch-b                                             evidence/switch-a.png, evidence/switch-b.png
FAIL   E3   evidence: narrow (portrait), five distinct screenshots                      narrow is 1871x1005 - take it at phone width in portrait
FAIL   R1   report 1.1: the baseline run                                                section 1.1 has no Vitest output - run the tests of your starting point before changing anything (no tests yet: paste the 'No test files found' run)
FAIL   R2   report 6.3: the final run, all passing, same tests                          section 6.3 has no Vitest output of the final tests
FAIL   R3   report 7: tests passed / total match the two runs                           section 7: write both values as passed/total, e.g. 19/19
FAIL   L1   report 1: assistant, model, starting point, baseline commit                 section 1: no value for: where you ran the tests; starting point must be one of week-08 | week-07 | sis-03 | starter; baseline commit must be a hash (git rev-parse --short HEAD)
FAIL   L2   report 2: repository map and the context as sent                            section 2.2: the context message as sent (40+ words)
PASS   L3   report 3.1: three or more risks, each with a file or function               6 risks, each located
PASS   L4   report 3.2-3.3: a plan before editing, one suggestion rejected or modified  plan of 10 steps, a suggestion rejected
FAIL   L5   report 4.2: what each screenshot shows                                      section 4.2: say what filter-match, filter-empty, switch-a, switch-b, narrow shows (4+ words each)
FAIL   L6   report 5: responsibilities, two design decisions, duplication               section 5.1: 4+ modules with their responsibility (found 0); 5.2: 2+ design decisions, each with 8+ words of why (found 0); 5.3: at least one duplicated location you removed
FAIL   L7   report 6.1-6.2: the test plan and the commands                              section 6.1: no filled row for AC1, AC2, AC3, AC4, AC5, F1, F2, F3, F4, F5, B1, B2, B3, B4, B5, B6, INT; 6.2: the commands you ran (npx vitest run ...)
FAIL   L8   report 7: the quality table, with how each measure was obtained             section 7 needs 'Automated tests passed / total': the final value and how you obtained it; 'Duplicated logic locationsremoved': the final value and how you obtained it; 'Code structure': the final value and how you obtained it; 'Remaining limitation': the final value and how you obtained it
FAIL   L9   report 8: three or more AI exchanges, every field                           section 8 needs 3+ exchanges with every field, the prompt and the output (20+ words) - found 1
FAIL   L10  report 10: reflection of 200-300 words                                      section 10 has 2 words, the brief asks for 200-300
------------------------------------------------------------------------------
SUMMARY pass=19 fail=13 error=1   (33 checks)
Every FAIL or ERROR you keep goes in report.md section 9 and in submission.yml known_fails.
One you report and explain costs you nothing. One you hide costs the whole criterion.
```

**Output used:**

```text
Большинство ошибок связано с незаполненным отчётом, а не с кодом. […] Папку `node_modules` нужно удалить **после финального запуска тестов и сборки**, иначе приложение не запустится.
```

**Problems found:** A7, A8 and E3 failed or errored; report sections incomplete.
**Changes made:** Added app README and removed node_modules after tests and build.
**Verified by:** Next checker run: A7 and A8 PASS; E3 remains FAIL.

## 9. Checker results and known fails



| Check | Why it still fails |
| --- | --- |
| E3 | The narrow screenshot includes the desktop viewport and has dimensions of 1871x1005 instead of portrait orientation. |

Final checker result: 32 PASS, 1 FAIL, 0 ERROR.

## 10. AI reflection (Task 6)

During this assignment, I provided ChatGPT with the original source code, repository structure, acceptance criteria AC1–AC6, feature requirements F1–F5, and project constraints. Providing detailed context helped the assistant understand the existing application and suggest relevant improvements without introducing unnecessary functionality.

The most useful suggestions were separating the application into independent modules, improving the room catalog, and writing automated tests before implementing the business logic. However, I rejected the suggestion to exclude blocked rooms from the filtered catalog. According to F3, blocked rooms should remain visible but must never be reported as available.

I personally ran the tests and build commands using PowerShell in Visual Studio Code. I also checked the application interface, tested capacity and equipment filters, verified room switching, and collected screenshots demonstrating the implemented features.

Writing tests before implementation helped identify missing functionality and establish clear expected behavior. Initially, the tests failed because the required modules did not exist. After implementing the modules, all 19 tests passed. Boundary tests were particularly useful for verifying booking duration, overlapping intervals, and room capacity. The production build also completed successfully.

This assignment demonstrated how AI can support software engineering through code analysis, planning, implementation, and testing. However, generated suggestions still require human review and verification. In the future, I would improve the application by adding automated user interface tests, improving accessibility, and strengthening input validation. I would also provide more precise context to the assistant to reduce unnecessary changes and improve the reliability of generated solutions.
