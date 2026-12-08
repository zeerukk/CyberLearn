# CyberLearn

**Learn cybersecurity by explaining it.**

CyberLearn is a free, open-source, browser-based study tool for practising applied cybersecurity scenarios. It helps learners go beyond naming security controls by explaining *why* they matter in a specific organisational context.

> **Status:** v0.1 — an early functional prototype. This is an independent educational tool, not an official Pearson assessment product.

## Features available now

- Eight original scenario-based practice questions across security controls, risk assessment, incident response, digital forensics and reporting.
- A four-part explanation framework: point, scenario evidence, explanation and limitations.
- Optional elapsed-time practice timer.
- Example answer guidance that learners can reveal after attempting a question.
- Save written answers, self-ratings and questions to review.
- Dashboard with attempt counts, average self-rating and review queue size.
- Download your attempt history as JSON.
- Responsive layout, keyboard-accessible controls and local-only storage by default.

**Important:** CyberLearn does not automatically mark written answers. Self-ratings are not official exam marks. It does not send answers to a server.

## Run CyberLearn

There is no build system or account required. Clone/download the repository and open `index.html` in a modern browser. Alternatively, run a local web server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Test

With Node.js 18 or newer:

```sh
npm test
```

The automated tests cover local progress storage, sanitisation, summary statistics, category selection and timer formatting. The interface should also be checked manually on desktop and mobile.

## Project structure

```text
index.html                User interface
styles.css                Responsive styling
src/questions.js          Original educational questions
src/core.js               Reusable local data logic
src/app.js                Application interactions
tests/core.test.js        Unit tests
.github/workflows/        CI workflow
CONTRIBUTING.md           Contribution instructions
```

## Privacy

Your answers are stored with browser `localStorage` on your device. There is no sign-in or analytics service. You can export your progress through the Attempt history screen. Browser clearing/private mode may erase saved answers. Avoid entering private, sensitive or real-world security incident information.

## Roadmap

- Custom practice questions and teacher feedback.
- Rubric-based *self-checks* without pretending to provide an official grade.
- Import/export for learners moving devices.
- Stronger accessibility testing and wider question coverage.
- Optional offline-first functionality.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) to propose fixes, learning scenarios or improvements. Please don't submit confidential data, assessment materials you do not have rights to distribute, or exploit instructions against real systems.

## Licence

MIT — see [LICENSE](LICENSE).
