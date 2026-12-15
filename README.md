# Mend — Explain, Exchange, Transfer

Mend is a mobile-first, teacher-controlled classroom learning loop. It is designed around one practical question: after students see and explain different ways of approaching a problem, can they apply the idea to a fresh question?

A teacher uses one phone to review responses recorded from paper slates. Mend can surface differences in the recorded answers and working, suggest provisional discussion groups, and provide a related follow-up question. Students do not need phones, accounts, or an app.

> **Prototype honesty:** this repository is an early interactive web prototype, not a finished classroom product. The camera view demonstrates camera access only; it does **not** perform handwriting recognition, slate detection, or seat recognition. The included sample responses are synthetic demo data. Manual response entry is the working input path.

## The learning loop

1. **Notice** — collect student responses and review uncertain entries. In this prototype, responses are entered manually; camera access is a UI demonstration only.
2. **Exchange** — the teacher tags observed approaches after reviewing student work. Mend suggests groups that mix different confirmed tags where possible, leaves unreviewed entries unclassified, and lets the teacher move students between groups. It does not understand mathematical reasoning or diagnose misconceptions.
3. **Transfer** — present a fresh, related question and compare the next set of responses. A changed answer is a signal worth discussing, not proof that learning occurred.

The teacher remains in control: group suggestions are prompts, not assignments or student labels.

## Camera capture and experimental text recognition

The prototype supports a one-slate-at-a-time camera capture flow and an experimental English OCR suggestion using Tesseract.js in the browser. This is general OCR, not a handwriting-specialised model, so results on handwritten slates may be poor. The teacher can inspect the captured photo, edit the extracted text, and continue to the response form. The recognised text is placed into the visible-working field; the teacher must still enter and verify the numeric answer and select any observed approach.

**Important limitations:** handwriting OCR is experimental and may misread student writing, symbols, or arithmetic layouts. It is not a validated handwriting-recognition system and must never be treated as authoritative. The original photo remains visible during review. If OCR fails or is inaccurate, the teacher can correct the text or use manual entry. Camera access requires a supported browser and HTTPS (or localhost). The first OCR run may need an internet connection to load the recognition worker and language data.

## What works in this prototype

- Responsive teacher dashboard for desktop and mobile screens.
- Manual student response entry with student ID and seat/slate code.
- Arithmetic answer comparison for a selected subtraction question.
- Explicit low-confidence review state and teacher confirmation.
- Teacher-selected observed-approach tags (for example, breaking apart tens and ones or counting up); the app does not infer these from handwriting.
- Provisional group suggestions that try to mix different teacher-confirmed approach tags.
- A teacher-controlled group editor that lets the teacher move each student between groups.
- A follow-up question workflow for a simple transfer check.
- Browser camera permission flow, with a clear disclosure that OCR is not implemented.

## What it does not claim

- It does not read handwriting, detect slates, or automatically associate responses with seats.
- It does not infer a student's reasoning, mental model, or misconception from an answer.
- It does not infer an observed approach from written work. Approach tags must be selected by the teacher.
- Suggested groups are a simple heuristic over teacher-confirmed tags, not validated learning-science recommendations; unreviewed entries are not treated as diagnosed approaches.
- It does not prove that peer discussion caused a response to change or improved learning.
- It has not been validated with students or teachers.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Camera access generally requires `localhost` or HTTPS and browser permission.

Run the grouping-heuristic unit tests with Node's built-in test runner:

```bash
npm test
```

To create a production build:

```bash
npm run build
npm run preview
```

## Demo flow

1. Open the dashboard and inspect the synthetic sample responses.
2. Use **Add response** to enter a response manually.
3. Open **Student responses** to inspect answer statuses and confirm a flagged reading.
4. In **Student responses**, choose an observed-approach tag for each student only after reviewing their work. The choices are teacher-entered labels, not AI detections.
5. Open **Peer groups** to review suggested groups. Use each student's **Move to** control to adjust the composition before the discussion.
6. Choose **Try transfer question** to generate a new subtraction item, then enter fresh responses manually.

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
4. Validate teacher-confirmed approach categories and add teacher-editable grouping constraints that consider genuinely different, verified approaches.
5. Build and test a comparable transfer-question bank with teachers.
6. Evaluate classroom usability, privacy, accessibility, and learning outcomes before making efficacy claims.
7. Explore an offline-first Android implementation.

## License

MIT. See [LICENSE](LICENSE).
