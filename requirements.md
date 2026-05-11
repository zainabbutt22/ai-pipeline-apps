# Requirements — Word Counter

## What to build
A single-page web app that counts words, characters, and sentences in a block of text.

## Features
- A textarea where the user types or pastes text
- Live counters that update on every keystroke: word count, character count, sentence count
- A "Clear" button that resets the textarea and all counters to zero
- No console errors on load or interaction

## Tech
- Plain HTML, CSS, JavaScript — no framework
- Single file: `index.html`
- Must work in Chrome without a build step

## File structure
- `index.html` — the app
- `app.test.js` — Jest unit tests for the counting logic
- `package.json` — Jest config

## Acceptance criteria
- Typing "Hello world" shows word count 2, character count 11, sentence count 0
- Typing "Hello world. How are you?" shows word count 5, character count 25, sentence count 2
- An empty textarea shows word count 0, character count 0, sentence count 0
- Clicking Clear resets all counters to 0 and empties the textarea
- No console errors on load or interaction
