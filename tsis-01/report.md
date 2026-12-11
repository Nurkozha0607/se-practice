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
| Vibe-coding platform and plan (`free` and its name) | Pending selection; planning assistance from ChatGPT |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, CSS3, Vanilla JavaScript |
| Languages of the site | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree Free, pending deployment |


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
| CP1 Requirements | 2026-12-12 | 544d5ec | | Functional requirements and public content approved; NFR and acceptance criteria drafted for owner review. |
| CP2 Design | 2026-12-12 | 593aa5b | | Sitemap, two wireframes and two UML diagrams committed and pushed. |
| CP3 Prototype | Pending | Pending | | Not yet completed |
| CP4 Quality | Pending | Pending | | Not yet completed |
| CP5 Launch | Pending | Pending | | Not yet completed |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home and introduction | planned | planned | planned | Nurkozha Kadyrbek | Owner approved |
| Education | planned | planned | planned | Owner-provided information | Owner approved |
| Skills | planned | planned | planned | Owner-provided information | Owner approved |
| WorldSkills participation | planned | planned | planned | Owner-provided experience | Owner approved |
| International master of sport in table tennis | planned | planned | planned | Owner-provided achievement | Owner approved |
| Hobbies and career goals | planned | planned | planned | Owner-provided information | Owner approved |
| GitHub contact | planned | planned | planned | Author's GitHub profile | Owner approved |
| Privacy statement | planned | planned | planned | Original site text | Owner approved scope |
| Search and validation | planned | planned | planned | AI-assisted interface text | AI use disclosed |
| Navigation and language controls | planned | planned | planned | Original interface | AI use disclosed |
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

**First usable output, committed unchanged:** Pending CP3 commit hash.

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

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
