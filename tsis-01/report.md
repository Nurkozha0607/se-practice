# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Nurkozha Kadyrbek
**Group:** Monday 16-19
**Date:** 2026-12-12

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | ChatGPT (plan not confirmed); InfinityFree free hosting |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, CSS3, Vanilla JavaScript |
| Languages of the site | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree Free — nurkozha-portfolio.gt.tc |


## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Recruiters, students, teachers and visitors |
| User goals | Learn about my education, skills, sporting achievements and career goals |
| Scope | Three-language personal portfolio with navigation, skill search and GitHub contact |
| Constraints | Free hosting, HTTPS, responsive layout, no sensitive information |
| Risks | Translation errors, privacy exposure, broken links, mobile overflow, SSL delays |
| Exclusions | Login, database, payments, photographs and server-side data collection |

### 2.2 Requirements

| ID | Functional requirement |
| --- | --- |
| FR-01 | Display my name and introduction. |
| FR-02 | Present Information Systems at KBTU and APEC PetroTechnic. |
| FR-03 | Display Python, C++, SQL, HTML and CSS skills. |
| FR-04 | Present WorldSkills participation and table tennis achievements. |
| FR-05 | Present table tennis interests and Python developer career goal. |
| FR-06 | Switch between Kazakh, Russian and English. |
| FR-07 | Navigate between all main sections. |
| FR-08 | Link to my GitHub profile. |
| FR-09 | Display a privacy statement. |
| FR-10 | Provide skill search with localized validation feedback. |

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | No horizontal overflow at 360, 390, 768 and 1440 pixels. |
| NFR-02 | Usability | Each main section reachable in one navigation selection. |
| NFR-03 | Accessibility | Keyboard-accessible controls with accessible names, visible focus and normal text contrast at least 4.5:1. |
| NFR-04 | Privacy | Zero student IDs, phone numbers, addresses, grades or private documents in site source. |
| NFR-05 | Security | HTTPS deployment and zero embedded credentials. |
| NFR-06 | Performance | Website source below 1 MB excluding documentation. |
| NFR-07 | Maintainability | Separate HTML, CSS, behavior and translation files. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter I want education and skills so that I understand the author's background. |
| US-02 | As a visitor I want achievements and goals so that I understand the author's interests. |
| US-03 | As a multilingual visitor I want language switching so that I understand the content. |
| US-04 | As a mobile visitor I want navigation so that I can explore comfortably. |
| US-05 | As a recruiter I want a GitHub link so that I can explore public work. |
| US-06 | As a visitor I want skill search so that I find relevant skills quickly. |
| US-07 | As a privacy-conscious visitor I want a privacy statement so that I understand data handling. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | Site loaded | Open education and skills | Education and all five skills appear. |
| AC-02 | US-02 | Site loaded | Open achievements and goals | WorldSkills, table tennis and Python developer goal appear. |
| AC-03 | US-03 | Section visible | Select KK, RU or EN | Content, navigation, metadata and feedback change without leaving the section. |
| AC-04 | US-04 | Viewport 390 pixels wide | Select navigation link | Section is reachable without horizontal overflow. |
| AC-05 | US-05 | Contact visible | Activate GitHub link | Author's GitHub profile opens. |
| AC-06 | US-06 | Search visible | Search Python or submit empty input | Python matches or localized validation appears respectively. |
| AC-07 | US-07 | Site loaded | Open privacy section | Statement explains local-only search and no collection by the site itself. |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements and privacy | FR-01–FR-10 | must | 1 | Functional scope approved |
| Sitemap, wireframes and UML | FR-01–FR-10 | must | 1 | Planned |
| Portfolio content | FR-01–FR-05 | must | 1 | Planned |
| Navigation and responsive layout | FR-07, NFR-01 | must | 1 | Planned |
| GitHub and privacy | FR-08, FR-09 | must | 1 | Planned |
| Translations | FR-06 | must | 2 | Planned |
| Skill search | FR-10 | must | 2 | Planned |
| Accessibility and security | NFR-03–NFR-05 | must | 2 | Planned |
| Tests and review | AC-01–AC-07 | must | 2 | Planned |
| Black and lime sports styling | NFR-02 | should | 2 | Planned |
| HTTPS deployment | NFR-05 | must | 2 | Planned |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-12 | 544d5ec | | Requirements baseline committed and pushed. |
| CP2 Design | 2026-12-12 | 593aa5b | | Wireframes and UML committed and pushed. |
| CP3 Prototype | 2026-12-12 | e4fae1f | | First generated source committed unchanged. |
| CP4 Quality | 2026-12-12 | a1fa7f6 | | Quality fixes and 16 local browser tests committed and pushed. |
| CP5 Launch | Pending | Pending | | Not yet completed |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home and introduction | yes | yes | yes | Nurkozha Kadyrbek | Owner approved |
| Education | yes | yes | yes | Owner-provided information | Owner approved |
| Skills | yes | yes | yes | Owner-provided information | Owner approved |
| WorldSkills participation | yes | yes | yes | Owner-provided experience | Owner approved |
| International master of sport in table tennis | yes | yes | yes | Owner-provided achievement | Owner approved |
| Hobbies and career goals | yes | yes | yes | Owner-provided information | Owner approved |
| GitHub contact | yes | yes | yes | Author's GitHub profile | Owner approved |
| Privacy statement | yes | yes | yes | Original site text | Owner approved scope |
| Search and validation | yes | yes | yes | AI-assisted interface text | AI use disclosed |
| Navigation and language controls | yes | yes | yes | Original interface | AI use disclosed |
| CSS decorations | n/a | n/a | n/a | Planned original design | AI use disclosed |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Name | public | Identifies portfolio owner |
| University and major | public | Educational background |
| Previous institution | public | Educational history |
| Skills | public | Technical learning interests |
| Sporting achievements and WorldSkills | public | Owner-approved achievements |
| Hobbies and career goals | public | Personal interests |
| GitHub | public | Professional contact |
| Student ID | omitted | Private identifier |
| Phone and home address | omitted | Personal privacy |
| Grades and documents | omitted | Sensitive information |
| Photographs | omitted | Owner preference |
| Group and timetable | omitted | Unnecessary on public site |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Private details become public | Excluded sensitive information from approved scope. |
| Copyright | Unlicensed assets | Planned original CSS without external photos or templates. |
| False claims | AI invents achievements | Restricted content to owner-provided claims; no independent verification claimed. |
| Bias in generated text | Exaggeration or stereotypes | Planned neutral language and owner translation review. |
| Account security | Credentials exposed | Planned static site and secret checks before deployment. |

### 3.4 Contact method

The planned contact method is my GitHub profile at https://github.com/Nurkozha0607. No phone number, home address or private email is required. Skill search will operate locally in the browser without transmitting queries.

---


## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
index.html
├── Home / introduction (#home)
├── Education (#education)
├── Skills and local search (#skills)
├── Achievements (#achievements)
├── Interests and career goals (#goals)
├── Contact / GitHub (#contact)
└── Privacy (#privacy)
Shared: KK / RU / EN language selector and section navigation.
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | wireframe-desktop.svg |
| Mobile | wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | sequence.puml |
| Structure | component | components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One semantic page with a shared header, main sections and footer; original black and lime sports-inspired styling. |
| Navigation | In-page anchor links with stable section IDs; wrapping navigation on narrow screens. |
| Language switching | Separate translation dictionaries; JavaScript updates text, document title, description and html lang while retaining the current section and localized search feedback. |
| Storage | No database, login, cookies or persistent visitor data. Current language and query are held only in browser memory. |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One page with translation dictionaries | Three independent HTML pages | Less duplicated markup and easier consistency; JavaScript is required for switching languages. |
| 2 | Local skill search and GitHub link | Server-side contact form | No visitor data sent by search; visitors must use GitHub for contact. |
| 3 | Original CSS sports motif without photographs | Portrait or external image assets | Small payload and privacy-friendly design; less personal imagery. |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | Original HTML/CSS/JS and system fonts; no external libraries or images planned | No third-party assets planned. |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** e4fae1f

The actual approved content and requirements message preceding implementation (the conversation also included the assignment and CP2 diagrams):

```text
Подтверждаю публикацию предоставленных данных. Мои выбранные требования:
FR-01 — Отображение персональной информации
FR-02 — Информация об образовании
FR-03 — Отображение технических навыков
FR-04 — Спортивные и профессиональные достижения
FR-05 — Хобби и карьерные цели
FR-06 — Переключение между KK, RU и EN
FR-07 — Навигация между разделами
FR-08 — Переход в профиль GitHub
FR-09 — Отображение политики конфиденциальности
FR-10 — Форма поиска по навыкам с валидацией
Дизайн: sport
```

The first implementation was generated in the ChatGPT conversation after CP2 commit 593aa5b was confirmed. The complete first source output is preserved in site/ at the CP3 commit, including HTML, CSS, translation dictionaries, behavior and documentation.

### 5.2 Clean-up of the generated code

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Review planned in CP4; first output kept unchanged at CP3. |
| Placeholder text | Prototype uses owner-provided profile information; final review pending. |
| Fabricated claims | Only owner-supplied education, skills, achievements and goal are included; owner verification pending. |
| Exposed secrets | Static architecture contains no intended credentials; final check pending. |
| Unnecessary packages | No package installation, libraries or framework needed. |

Initial checks by the assistant: both JavaScript files passed Node syntax checking, and HTML IDs and internal anchor targets were checked using lxml. A headless Chromium run was attempted but the executable was unavailable in the workspace; browser behavior is not yet verified. Deployment has not taken place.

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home | navigation | Басты бет | Главная | Home |
| Education | navigation | Білім | Образование | Education |
| Skills | navigation | Дағдылар | Навыки | Skills |
| Achievements | navigation | Жетістіктер | Достижения | Achievements |
| Contact | navigation | Байланыс | Контакты | Contact |
| Privacy | navigation | Құпиялылық | Конфиденциальность | Privacy |
| Search | button | Іздеу | Поиск | Search |
| Reset | button | Барлығын көрсету | Показать все | Show all |
| Empty query | validation | Дағды атауын енгізіңіз. | Введите название навыка. | Enter a skill name. |
| No matches | validation | Іздеуге сәйкес дағдылар табылмады. | Подходящие навыки не найдены. | No skills match your search. |
| Document title | metadata | Нұрқожа Қадырбек — Код және спорт | Нуркожа Кадырбек — Код и спорт | Nurkozha Kadyrbek — Code & Sport |
| Major | content | Ақпараттық жүйелер | Информационные системы | Information Systems |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | ChatGPT generated translations in translations.js. Personal language review is pending. |
| How the switch keeps the visitor on the same page | One HTML page; setLanguage updates text, aria labels, placeholder and metadata, preserves its URL fragment and brings the current section below the sticky header. |
| `lang` attribute per language | document.documentElement.lang is set to kk, ru or en. |
| UTF-8 and Kazakh letters checked on the deployed site | Assistant inspected Kazakh Cyrillic headings and language title in Chrome; local UTF-8 test T-15 PASS. Personal language review pending. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-02, FR-03 | T-02 | PASS |
| AC-02 | FR-04, FR-05 | T-02 | PASS |
| AC-03 | FR-06 | T-03, T-04, T-05, T-12, T-18 | PASS |
| AC-04 | FR-07, NFR-01 | T-01, T-06, T-07, T-08, T-09, T-18 | PASS |
| AC-05 | FR-08 | T-10 | FAIL |
| AC-06 | FR-10 | T-11, T-12, T-13, T-18 | PASS |
| AC-07 | FR-09 | T-10, T-16 | PASS |

### 7.2 Executed tests

Local browser test procedure in tests/browser-check.html; run before recording results. External navigation, secondary browser and hosted checks must be tested separately.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Execute corresponding local browser check | Seven valid main navigation targets | #home, #education, #skills, #achievements, #goals, #contact, #privacy | PASS | Local browser |
| T-02 | navigation | Execute corresponding local browser check | Education, skills and achievements visible | Education, 5 skills, achievement and goal present | PASS | Local browser |
| T-03 | language switching | Execute corresponding local browser check | Kazakh lang, title and navigation translated | Нұрқожа Қадырбек — Код және спорт | PASS | Local browser |
| T-04 | language switching | Execute corresponding local browser check | Russian lang, title and navigation translated | Нуркожа Кадырбек — Код и спорт | PASS | Local browser |
| T-05 | language switching | Execute corresponding local browser check | English restored and section hash retained | Nurkozha Kadyrbek — Code & Sport / #skills | PASS | Local browser |
| T-06 | responsive layout | Execute corresponding local browser check | No horizontal overflow at 360px | 345 / 360 px | PASS | Local browser |
| T-07 | responsive layout | Execute corresponding local browser check | No horizontal overflow at 390px | 375 / 390 px | PASS | Local browser |
| T-08 | responsive layout | Execute corresponding local browser check | No horizontal overflow at 768px | 753 / 768 px | PASS | Local browser |
| T-09 | responsive layout | Execute corresponding local browser check | No horizontal overflow at 1440px | 1425 / 1440 px | PASS | Local browser |
| T-10 | links | Execute corresponding local browser check | GitHub href and privacy text present | https://github.com/Nurkozha0607 (target URL inspected; external navigation not tested) | PASS | Local browser |
| T-11 | forms | Execute corresponding local browser check | Search Python returns one match | Python; Matching skills: 1. | PASS | Local browser |
| T-12 | forms | Execute corresponding local browser check | Whitespace query shows translated validation | Введите название навыка.; EN and KK also checked | PASS | Local browser |
| T-13 | error handling | Execute corresponding local browser check | No matching skills and reset recovers all five | No results shown; reset restored five | PASS | Local browser |
| T-14 | accessibility | Execute corresponding local browser check | Input label, live feedback and language pressed state | Label, live status, one pressed language and focus present | PASS | Local browser |
| T-15 | accessibility | Execute corresponding local browser check | Skip link, semantic landmarks and UTF-8 | Skip link, landmarks, UTF-8 | PASS | Local browser |
| T-16 | error handling | Execute corresponding local browser check | Markup in query remains text, no element injected | No injected element; reset successful | PASS | Local browser |
| T-17 | browser compatibility | Open hosted page in Chrome, switch language and search Python | Same basic behavior as local Opera GX | Chrome showed translated headings and Python as sole search result | PASS | Chrome cloud browser; both engines Chromium |
| T-18 | deployed-site | Load HTTPS public URL, switch KK/RU/EN, click seven nav links and search Python | Portfolio loads and essential functionality works | HTTPS loaded; seven hashes matched; titles updated; Python match and empty-query message displayed | PASS | Chrome on https://nurkozha-portfolio.gt.tc |

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Node.js syntax check | app.js and translations.js | PASS |
| lxml HTML parser | unique IDs and fragment targets | PASS |
| Node.js dictionary inspection | all three dictionaries and HTML translation keys | PASS |

```text
PASS static: unique IDs and valid fragment links
PASS static: en, kk, ru dictionaries each contain 43 matching keys
PASS static: every HTML translation key exists
```

These checks were executed by the assistant in its workspace, not in the student's browser. Browser testing is a separate task.

### 7.4 Manual user test

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | PASS | Public page opened securely in Chrome and owner browser on 2026-12-12. |
| Input validation | Implemented; browser checks pending | app.js trims queries, rejects empty input, renders results through textContent and reports no matches. |
| Secret handling | Source inspection | No credentials are needed by this static site; user must verify repository before push. |
| Authentication | none | No login, private content or account storage. |
| Graceful failure | Implemented; browser checks pending | English default content and no-results feedback; noscript message. |
| Backup of source files | Git | CP1 544d5ec, CP2 593aa5b, CP3 e4fae1f, CP4 a1fa7f6 pushed. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | Shared assignment, approved FR-01 through FR-10 and the requirements report. |
| Repository map | Shared the supplied folder layout and report template. |
| Constraints | Three languages, free hosting, HTTPS, no personal identifiers or photos; original sports design. |
| Relevant files | CP3 index.html, styles.css, translations.js and app.js reviewed by the assistant. |

### 8.2 The agentic review

The assistant performed a source review during CP4. A separate exact review prompt and the full response still need to be recorded in ai-evidence.md; no fabricated review prompt is supplied.

### 8.3 Suggestions and decisions

These are assistant review findings and proposed decisions; the owner must independently verify and decide before recording them as accepted, corrected or rejected.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Keep language controls visible while scrolling | Proposed | Language switching should work from all sections. | Sticky header in styles.css; test in browser. |
| 2 | Associate search feedback with input | Proposed | Improves accessible form feedback. | aria-describedby in index.html; T-14. |
| 3 | Use shared language dictionaries | Proposed | Avoid duplicated markup and inconsistent translations. | 43 matching keys in each dictionary; static check passed. |
| 4 | Replace Object.hasOwn with Object.prototype.hasOwnProperty.call | Proposed | Avoid dependency on the newer Object.hasOwn method. | app.js; test in a second browser. |
| 5 | Add a server-side contact form | Proposed rejection | Out of scope; collecting visitor data is unnecessary. | GitHub contact and local search in approved requirements. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://nurkozha-portfolio.gt.tc |
| Final commit | a1fa7f6 (deployed source; later commits contain documentation) |
| Release tag | tsis-01-release (to be pushed with final submission) |
| Launch date | 2026-12-12 (Almaty time) |
| Hosting limitations | Free InfinityFree hosting; panel warned of DNS propagation up to 72 hours and possible 502 errors. |
| Known limitations | No persistent language preference, no backend, no database; public mobile check and human user test unconfirmed; review and reflection incomplete. |

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Assistant observed kk, ru and en headings, navigation and metadata in Chrome. Personal translation review pending. |
| Every navigation path | PASS | Seven internal navigation targets clicked: home, education, skills, achievements, goals, contact, privacy; each hash matched. External GitHub target inspected but not opened. |
| Every asset (images, fonts, styles) | PASS | Desktop page visually styled; JavaScript language and search behavior worked; system fonts and CSS-only artwork, no external images. |
| Every form | PASS | Search Python returned one result, empty query returned validation message, reset restored five skills. |
| Mobile layout | FAIL | Local mobile tests pass but public mobile layout has not yet been verified. |

### 9.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| E1 | Public desktop capture available; mobile evidence missing or invalid. |
| E2 | Not all three required public language screenshots were saved. |
| A1 | Full six-phase transcript and independent student evaluations incomplete. |
| L4 | section 2.5: the date, the commit hash and what changed for CP5 |
| L11 | Manual user test with another person not confirmed. |
| L13 | Separate exact review prompt and personal 3/1/1 decision record incomplete. |
| L15 | Independent 400–600 word reflection not completed. |

Checker: 19 PASS, 7 FAIL, 0 ERROR.

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
