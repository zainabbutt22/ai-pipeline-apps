const { calculateTip, calculateTotal, calculatePerPerson } = require('./calculator');

describe('calculateTip', () => {
  test('bill 100, 18% returns 18', () => {
    expect(calculateTip(100, 18)).toBe(18);
  });

  test('bill 50, 20% returns 10', () => {
    expect(calculateTip(50, 20)).toBe(10);
  });

  test('bill 0, any percent returns 0', () => {
    expect(calculateTip(0, 18)).toBe(0);
  });

  test('custom tip 12.5% on bill 100 returns 12.5', () => {
    expect(calculateTip(100, 12.5)).toBe(12.5);
  });

  test('10% tip on bill 80 returns 8', () => {
    expect(calculateTip(80, 10)).toBe(8);
  });

  test('15% tip on bill 60 returns 9', () => {
    expect(calculateTip(60, 15)).toBe(9);
  });
});

describe('calculateTotal', () => {
  test('bill 100 + tip 18 = 118', () => {
    expect(calculateTotal(100, 18)).toBe(118);
  });

  test('bill 50 + tip 10 = 60', () => {
    expect(calculateTotal(50, 10)).toBe(60);
  });

  test('bill 0 + tip 0 = 0', () => {
    expect(calculateTotal(0, 0)).toBe(0);
  });
});

describe('calculatePerPerson', () => {
  test('total 118, 2 people = 59', () => {
    expect(calculatePerPerson(118, 2)).toBe(59);
  });

  test('total 100, 4 people = 25', () => {
    expect(calculatePerPerson(100, 4)).toBe(25);
  });

  test('total 118, 1 person = 118 (full amount)', () => {
    expect(calculatePerPerson(118, 1)).toBe(118);
  });

  test('0 people returns 0 (guard against division by zero)', () => {
    expect(calculatePerPerson(100, 0)).toBe(0);
  });

  test('negative people returns 0', () => {
    expect(calculatePerPerson(100, -1)).toBe(0);
  });
});

describe('acceptance criteria', () => {
  test('bill 100 + 18% tip shows tip of 18.00', () => {
    const tip = calculateTip(100, 18);
    expect(tip.toFixed(2)).toBe('18.00');
  });

  test('bill 100 + 18% gives total 118.00', () => {
    const tip = calculateTip(100, 18);
    const total = calculateTotal(100, tip);
    expect(total.toFixed(2)).toBe('118.00');
  });

  test('changing number of people updates per-person amount correctly', () => {
    const tip = calculateTip(100, 18);
    const total = calculateTotal(100, tip);
    expect(calculatePerPerson(total, 1).toFixed(2)).toBe('118.00');
    expect(calculatePerPerson(total, 2).toFixed(2)).toBe('59.00');
    expect(calculatePerPerson(total, 3).toFixed(2)).toBe('39.33');
    expect(calculatePerPerson(total, 4).toFixed(2)).toBe('29.50');
  });

  test('custom tip accepts a number and uses it for calculation', () => {
    const tip = calculateTip(100, 22);
    expect(tip.toFixed(2)).toBe('22.00');
    const total = calculateTotal(100, tip);
    expect(total.toFixed(2)).toBe('122.00');
  });

  test('reset scenario: zero bill and zero tip produces all zeros', () => {
    expect(calculateTip(0, 0).toFixed(2)).toBe('0.00');
    expect(calculateTotal(0, 0).toFixed(2)).toBe('0.00');
    expect(calculatePerPerson(0, 1).toFixed(2)).toBe('0.00');
  });

  test('per-person with decimal split rounds correctly', () => {
    const tip = calculateTip(100, 15);
    const total = calculateTotal(100, tip);
    expect(calculatePerPerson(total, 3).toFixed(2)).toBe('38.33');
  });
});
