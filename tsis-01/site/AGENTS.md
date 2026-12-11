# Project instructions

## Scope
Static portfolio for Nurkozha Kadyrbek, with education, skills, WorldSkills participation, table tennis, career goals, GitHub contact and privacy statement. Use only facts approved by the owner. No photos, student ID, address, phone, grades, documents, credentials, tracking, login or database.

## Commands
Run `python -m http.server 8000` from site/. Open http://localhost:8000. Review in desktop and mobile widths. Run the provided repository checker from tsis-01/.

## Conventions
Semantic HTML, CSS custom properties, vanilla JavaScript, UTF-8. Keep all translation keys in translations.js. Add no new packages. Use textContent for user-derived UI, never innerHTML. Preserve the approved stable section IDs.

## Acceptance criteria
AC-01: education and all five technical skills visible.
AC-02: achievements, table tennis and Python developer goal visible.
AC-03: complete KK/RU/EN switching, including metadata and feedback, without changing the current section.
AC-04: navigation and layout usable at 390px without horizontal overflow.
AC-05: GitHub link is correct.
AC-06: search Python, empty input shows localized validation.
AC-07: privacy statement and local-only search.
Preserve NFR-01 through NFR-07 in the requirements baseline. Test before claiming a pass.
