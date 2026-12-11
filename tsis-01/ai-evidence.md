# TSIS #01 — AI Evidence

This file records genuine excerpts/transcripts from the working conversation. It is incomplete: the full six-phase evidence and independent student evaluations have not yet been assembled. No prompts or personal evaluations have been invented.

## Exchange 1

| | |
| --- | --- |
| Phase | planning |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context given | Report template, README, ten approved functional requirements and personal content. |

### Prompt

```text
это репорт, если это репорт то скинь готовый не успеваю дедлайну проверят не будет главное чтобы сдал
```

### Response

```text
Да, это содержимое tsis-01/report.md. Подготовлю один файл с заполненными требованиями, Agile-планом, контентом и приватностью на основании твоих утверждённых данных.

Разделы, связанные с тестированием, коммитами и публикацией сайта, пока нельзя отметить как выполненные — их заполним по фактическим результатам.

[The response continued with delivery of the CP1 report and Git commands. The exact complete response remains in the chat; this record is incomplete.]
```

### My evaluation

Pending personal evaluation. The requirements report was committed in 544d5ec before website code.

## Exchange 2

| | |
| --- | --- |
| Phase | implementation |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context given | Approved scope, design diagrams and successful CP2 push 593aa5b. |

### Prompt

```text
[Actual user message was the CP2 Git terminal transcript ending in 593aa5b. See chat for complete transcript.]
```

### Response

```text
CP2 успешно завершён. Коммит: 593aa5b.

[The assistant delivered TSIS_CP3.zip with the prototype and setup commands. Complete first generated source was committed unchanged at e4fae1f. The full response remains in the chat, and this transcript is incomplete.]
```

### My evaluation

Pending personal evaluation; prototype opened on localhost:8000 and the owner supplied a screenshot.

## Exchange 3

| | |
| --- | --- |
| Phase | debugging |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context given | PowerShell could not locate apply-cp2.ps1 because archive was extracted in a subfolder. |

### Prompt

```text
544d5ec
PS C:\Users\gggbo\OneDrive\Desktop\se-practice\se-practice\tsis-01> ^C
PS C:\Users\gggbo\OneDrive\Desktop\se-practice\se-practice\tsis-01> powershell -ExecutionPolicy Bypass -File .\apply-cp2.ps1
Аргумент ".\apply-cp2.ps1" для параметра -File не существует. Укажите путь к существующему файлу с расширением ".ps1" в качестве аргумента параметра -File.
Windows PowerShell
Copyright (C) Microsoft Corporation. All rights reserved.

PS C:\Users\gggbo\OneDrive\Desktop\se-practice\se-practice\tsis-01>
```

### Response

````text
Ты ещё не распаковал архив CP2 в папку `tsis-01`, поэтому PowerShell не находит скрипт.

Если скачал архив в «Загрузки», выполни:

```powershell
Expand-Archive -Path "$HOME\Downloads\TSIS_CP2.zip" -DestinationPath "." -Force
```

Затем:

```powershell
powershell -ExecutionPolicy Bypass -File .\apply-cp2.ps1
```

И сделай коммит:

```powershell
git add design report.md
git commit -m "tsis-01: CP2 design wireframes and UML"
git push
git rev-parse --short HEAD
```

Отправь новый хеш. Дальше сразу сделаем сайт.
````

### My evaluation

Pending personal evaluation. The archive was later copied from its subfolder, the script ran successfully and CP2 was committed.

## Exchange 4

| | |
| --- | --- |
| Phase | refactoring |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context given | CP3 local prototype screenshot and four original site files. |

### Prompt

Screenshot of the working localhost site; no text prompt was supplied in that message.

### Response

Assistant delivered CP4 changes: sticky language controls, accessibility association between search input and feedback, header height offset, compatibility improvement and test harness. The complete source is available in a1fa7f6. The chat response remains available; transcript incomplete.

### My evaluation

Pending personal evaluation.

## Exchange 5

| | |
| --- | --- |
| Phase | testing |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context given | Local browser results JSON, CP4 test harness and terminal confirmation. |

### Prompt

Actual user message contained the test recording commands and output, ending in:
```text
Recorded browser output: 16 PASS, 0 FAIL. Traceability/manual/deployed verdicts still require your review.
```

### Response

Assistant checked the JSON and confirmed 16 PASS/0 FAIL, then provided the CP4 commit commands and InfinityFree publication instructions.

### My evaluation

Pending personal evaluation. The actual JSON is in evidence/local-browser-results.json. The tests were run in Opera GX.

## Exchange 6

| | |
| --- | --- |
| Phase | review |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context given | Approved requirements, CP3/CP4 source and local results; public site at https://nurkozha-portfolio.gt.tc. |

### Prompt

No separate exact review prompt collected yet.

### Response

Source review found that language controls should remain visible, search feedback should be associated with its input, translation dictionaries should be shared, older browser compatibility can improve, and a server-side form is unnecessary. These are assistant findings, not claimed student decisions.

### My evaluation

Pending personal verification and evaluation.
