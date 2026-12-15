# Mend — Explain, Exchange, Transfer

Mend is a mobile-first, teacher-controlled classroom learning prototype. It explores a simple question: after students see and explain different ways of approaching a problem, can they apply the idea to a fresh question?

A teacher uses one phone to review student work captured from paper slates. Mend provides an experimental camera-to-text workflow, lets the teacher inspect and correct the result, records student responses, suggests provisional discussion groups based on teacher-confirmed approach tags, and provides a related follow-up question. Students do not need phones, accounts, or an app.

> **Prototype status:** This is an early interactive web prototype, not a finished or classroom-validated product. Camera capture and general English OCR are implemented, but the OCR is experimental and is not specialised handwriting recognition. The app does not reliably interpret handwritten mathematics, detect slate boundaries, or identify students/seats from an image. The teacher must review and correct captured text and manually enter/verify the numeric answer.

## The learning loop

1. **Notice** — capture a slate image or enter a response manually. Review the image and any OCR suggestion before recording the response.
2. **Exchange** — the teacher tags observed approaches after reviewing student work. Mend suggests groups that mix different confirmed tags where possible, leaves unreviewed entries unclassified, and lets the teacher move students between groups. It does not understand mathematical reasoning or diagnose misconceptions.
3. **Transfer** — present a fresh, related question and compare the next set of responses. A changed answer is a signal worth discussing, not proof that learning occurred.

The teacher remains in control: OCR text is a suggestion, group suggestions are prompts, and no student should be labelled by an automated guess.

## Camera capture and experimental OCR

The **Scan slates** flow uses the browser's camera API to request the environment-facing camera where supported. The teacher can capture a still image of one slate at a time. Mend then runs Tesseract.js with the English language data in the browser and displays the extracted text for review.

The teacher can edit the extracted text and pass it into the visible-working field of the response form. The numeric answer and observed-approach tag remain teacher-entered and must be checked manually.

**OCR limitations:**

- Tesseract.js is a general-purpose OCR engine, not a handwriting-specialised recognition model.
- Results on handwritten slates, arithmetic symbols, mixed layouts, faint writing, or angled photographs may be inaccurate or empty.
- Mend does not automatically calculate an answer from the OCR text, detect individual slate boundaries, or associate a slate with a seat/student.
- The teacher must inspect the original photo, correct the extracted text, and enter/verify the numeric answer.
- If OCR fails, manual response entry remains available.
- The first OCR run may need an internet connection to load the worker and English language data.
- Camera access requires browser permission and a secure context (HTTPS or localhost).

## What works in this prototype

- Responsive teacher dashboard designed to adapt to desktop and mobile-sized screens.
- Browser camera permission flow using the MediaDevices API.
- One-slate-at-a-time still-image capture from the camera.
- Experimental in-browser English OCR using Tesseract.js.
- Captured-photo preview and editable OCR text before continuing.
- Manual student response entry with student ID and seat/slate code.
- Arithmetic answer comparison for a selected subtraction question.
- Explicit low-confidence review state and teacher confirmation.
- Teacher-selected observed-approach tags (for example, breaking apart tens and ones or counting up); the app does not infer these from handwriting.
- Provisional group suggestions that try to mix different teacher-confirmed approach tags.
- A teacher-controlled group editor that lets the teacher move students between groups.
- A follow-up question workflow for a simple transfer check.

## What it does not claim

- It does not provide reliable or specialised handwriting recognition.
- It does not interpret handwritten mathematical expressions or automatically extract/verify numeric answers.
- It does not detect slate boundaries or automatically associate responses with seats/students.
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

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Demo flow

1. Open the dashboard and inspect the synthetic sample responses.
2. Select **Scan slates** and allow camera access.
3. Capture one slate. Wait for the experimental OCR attempt to finish.
4. Inspect the captured photo and extracted text. Correct the text if needed; if OCR is poor, use manual entry.
5. Continue to the response form, enter the student's ID/seat and numeric answer, and verify all details.
6. In **Student responses**, choose an observed-approach tag only after reviewing the student's work.
7. Open **Peer groups** to review suggested groups. Use each student's **Move to** control to adjust the composition before discussion.
8. Choose **Try transfer question** to generate a new subtraction item, then enter fresh responses manually.

## Technical stack

- React 18
- Vite
- Lucide icons
- Plain CSS
- Browser MediaDevices API for camera access and still-image capture
- Tesseract.js 6 for experimental English OCR in the browser
- Node.js built-in test runner for grouping-heuristic tests

No backend, analytics service, student account system, or external AI API is used.

## Privacy notes

The prototype has no backend and does not upload student responses to a Mend server. Captured images and response entries are held in the current browser page session; entries are lost on refresh. The OCR engine may download its worker and English language data on first use. Do not enter real student personal information or identifiable student work into this demo without appropriate permission and safeguards.

## Roadmap

1. Define a consistent, age-appropriate slate template and explicit seat/slate association workflow.
2. Evaluate constrained handwriting and arithmetic recognition against teacher-labelled examples; show confidence and abstain rather than guess when uncertain.
3. Validate arithmetic procedure-pattern checks against teacher-labelled examples before surfacing them.
4. Validate teacher-confirmed approach categories and add teacher-editable grouping constraints that consider genuinely different, verified approaches.
5. Build and test a comparable transfer-question bank with teachers.
6. Evaluate classroom usability, privacy, accessibility, and learning outcomes before making efficacy claims.
7. Explore an offline-first Android implementation.

## License

MIT. See [LICENSE](LICENSE).
