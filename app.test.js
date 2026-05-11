const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const scriptContent = html.match(/<script>([\s\S]*?)<\/script>/)[1];

const mod = { exports: {} };
new Function('module', 'exports', scriptContent)(mod, mod.exports);

const { countWords, countCharacters, countSentences } = mod.exports;

describe('countWords', () => {
  test('empty string returns 0', () => {
    expect(countWords('')).toBe(0);
  });

  test('whitespace-only string returns 0', () => {
    expect(countWords('   ')).toBe(0);
  });

  test('"Hello world" returns 2', () => {
    expect(countWords('Hello world')).toBe(2);
  });

  test('"Hello world. How are you?" returns 5', () => {
    expect(countWords('Hello world. How are you?')).toBe(5);
  });
});

describe('countCharacters', () => {
  test('empty string returns 0', () => {
    expect(countCharacters('')).toBe(0);
  });

  test('"Hello world" returns 11', () => {
    expect(countCharacters('Hello world')).toBe(11);
  });

  test('"Hello world. How are you?" returns 25', () => {
    expect(countCharacters('Hello world. How are you?')).toBe(25);
  });
});

describe('countSentences', () => {
  test('empty string returns 0', () => {
    expect(countSentences('')).toBe(0);
  });

  test('"Hello world" returns 0 (no terminal punctuation)', () => {
    expect(countSentences('Hello world')).toBe(0);
  });

  test('"Hello world. How are you?" returns 2', () => {
    expect(countSentences('Hello world. How are you?')).toBe(2);
  });

  test('counts exclamation marks as sentence terminators', () => {
    expect(countSentences('Wow! Great!')).toBe(2);
  });
});

describe('acceptance criteria', () => {
  test('empty textarea: words=0, chars=0, sentences=0', () => {
    expect(countWords('')).toBe(0);
    expect(countCharacters('')).toBe(0);
    expect(countSentences('')).toBe(0);
  });

  test('"Hello world": words=2, chars=11, sentences=0', () => {
    const text = 'Hello world';
    expect(countWords(text)).toBe(2);
    expect(countCharacters(text)).toBe(11);
    expect(countSentences(text)).toBe(0);
  });

  test('"Hello world. How are you?": words=5, chars=25, sentences=2', () => {
    const text = 'Hello world. How are you?';
    expect(countWords(text)).toBe(5);
    expect(countCharacters(text)).toBe(25);
    expect(countSentences(text)).toBe(2);
  });
});
