# Mend — Classroom Peer Repair

Mend is a mobile-first prototype for a teacher-led, device-free classroom feedback loop. A teacher records responses from student slates, reviews uncertain entries, inspects class response patterns, suggests provisional peer groups, and runs a comparable follow-up check.

> **Prototype honesty:** this repository is an early interactive prototype, not a finished classroom product. The camera view demonstrates camera access only; it does **not** perform handwriting recognition or automatic slate detection. The included sample responses are synthetic demo data. Manual response entry is the working input path.

## What works in this prototype

- Responsive teacher dashboard for desktop and mobile screens.
- Manual student response entry with student ID and seat/slate code.
- Arithmetic answer comparison for a selected subtraction question.
- Explicit low-confidence review state and teacher confirmation.
- Provisional peer-group suggestions based on observed answer status.
- Follow-up question generation and before/after workflow entry point.
- Browser camera permission flow, with a clear disclosure that OCR is not implemented.

## What it does not claim

- It does not read handwriting, infer a student's mental model, or diagnose a misconception.
- A different answer is not automatically classified as a specific error.
- Peer-group suggestions are simple prototype heuristics, not validated learning-science recommendations.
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

1. Open the dashboard and inspect the sample class responses.
2. Use **Add response** to enter a response manually.
3. Open **Student responses** to inspect answer statuses and confirm a flagged reading.
4. Open **Peer groups** to see provisional group suggestions.
5. Choose **Start follow-up** to generate a new comparable subtraction item.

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

1. Structured slate templates and robust seat/slate association.
2. Constrained answer recognition with confidence scores and a teacher review queue.
3. Tested arithmetic procedure-pattern checks with explicit abstention under uncertainty.
4. Better grouping constraints and comparable transfer-question generation.
5. Offline-first Android implementation and classroom usability testing.

## License

MIT. See [LICENSE](LICENSE).
