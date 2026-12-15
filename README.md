# Mend — Explain, Exchange, Transfer

Mend is a mobile-first, teacher-controlled classroom learning loop. It is designed around one practical question: after students see and explain different ways of approaching a problem, can they apply the idea to a fresh question?

A teacher uses one phone to review responses recorded from paper slates. Mend can surface differences in the recorded answers and working, suggest provisional discussion groups, and provide a related follow-up question. Students do not need phones, accounts, or an app.

> **Prototype honesty:** this repository is an early interactive web prototype, not a finished classroom product. The camera view demonstrates camera access only; it does **not** perform handwriting recognition, slate detection, or seat recognition. The included sample responses are synthetic demo data. Manual response entry is the working input path.

## The learning loop

1. **Notice** — collect student responses and review uncertain entries. In this prototype, responses are entered manually; camera access is a UI demonstration only.
2. **Exchange** — use provisional groups to create opportunities for students to explain and compare their recorded working. The current grouping heuristic spreads distinct working strings across groups where possible. It does not understand mathematical reasoning or diagnose misconceptions.
3. **Transfer** — present a fresh, related question and compare the next set of responses. A changed answer is a signal worth discussing, not proof that learning occurred.

The teacher remains in control: group suggestions are prompts, not assignments or student labels.

## What works in this prototype

- Responsive teacher dashboard for desktop and mobile screens.
- Manual student response entry with student ID and seat/slate code.
- Arithmetic answer comparison for a selected subtraction question.
- Explicit low-confidence review state and teacher confirmation.
- Transparent, provisional grouping that attempts to spread distinct recorded working strings across groups.
- A follow-up question workflow for a simple transfer check.
- Browser camera permission flow, with a clear disclosure that OCR is not implemented.

## What it does not claim

- It does not read handwriting, detect slates, or automatically associate responses with seats.
- It does not infer a student's reasoning, mental model, or misconception from an answer.
- Distinct written strings are not necessarily distinct mathematical approaches; the grouping heuristic only compares recorded text.
- It does not prove that peer discussion caused a response to change or improved learning.
- It has not been validated with students or teachers.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Camera access generally requires `localhost` or HTTPS and browser permission.

To create a production build:

```bash
npm run build
npm run preview
```

## Demo flow

1. Open the dashboard and inspect the synthetic sample responses.
2. Use **Add response** to enter a response manually.
3. Open **Student responses** to inspect answer statuses and confirm a flagged reading.
4. Open **Peer groups** to review provisional groups and the suggested explain-your-steps discussion prompt.
5. Choose **Try transfer question** to generate a new subtraction item, then enter fresh responses manually.

## Technical stack

- React
- Vite
- Lucide icons
- Plain CSS
- Browser MediaDevices API for the camera permission demonstration

No backend, analytics service, student account system, or external AI API is used.

## Privacy notes

The prototype has no backend and does not upload student responses. Entries exist only in the current page session and are lost on refresh. Do not enter real student personal information into this demo.

## Roadmap

1. Define a consistent, age-appropriate slate template and explicit seat/slate association workflow.
2. Add constrained answer recognition with confidence scores and teacher review; abstain rather than guess when uncertain.
3. Validate arithmetic procedure-pattern checks against teacher-labelled examples before surfacing them.
4. Add teacher-editable grouping constraints that consider genuinely different, verified approaches rather than raw text differences.
5. Build and test a comparable transfer-question bank with teachers.
6. Evaluate classroom usability, privacy, accessibility, and learning outcomes before making efficacy claims.
7. Explore an offline-first Android implementation.

## License

MIT. See [LICENSE](LICENSE).
