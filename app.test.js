const { calculateTip, calculateTotal, splitAmount } = require('./calc');

describe('calculateTip', () => {
  test('bill 100 at 18% gives tip of 18.00', () => {
    expect(calculateTip(100, 18)).toBe(18);
  });

  test('bill 100 at 10% gives tip of 10.00', () => {
    expect(calculateTip(100, 10)).toBe(10);
  });

  test('bill 100 at 15% gives tip of 15.00', () => {
    expect(calculateTip(100, 15)).toBe(15);
  });

  test('bill 100 at 20% gives tip of 20.00', () => {
    expect(calculateTip(100, 20)).toBe(20);
  });

  test('custom tip: bill 100 at 25% gives tip of 25.00', () => {
    expect(calculateTip(100, 25)).toBe(25);
  });

  test('bill 0 gives tip of 0', () => {
    expect(calculateTip(0, 18)).toBe(0);
  });

  test('tip 0% gives 0', () => {
    expect(calculateTip(100, 0)).toBe(0);
  });

  test('rounds to 2 decimal places', () => {
    expect(calculateTip(33.33, 18)).toBe(5.99);
  });

  test('handles decimal bill amounts', () => {
    expect(calculateTip(45.50, 20)).toBe(9.10);
  });
});

describe('calculateTotal', () => {
  test('bill 100 + tip 18 = total 118.00', () => {
    expect(calculateTotal(100, 18)).toBe(118);
  });

  test('bill 0 + tip 0 = total 0', () => {
    expect(calculateTotal(0, 0)).toBe(0);
  });

  test('rounds to 2 decimal places', () => {
    expect(calculateTotal(33.33, 5.99)).toBe(39.32);
  });
});

describe('splitAmount — changing people updates per-person amount', () => {
  test('total 118 split 2 ways = 59.00 per person', () => {
    expect(splitAmount(118, 2)).toBe(59);
  });

  test('total 118 split 1 way = 118.00', () => {
    expect(splitAmount(118, 1)).toBe(118);
  });

  test('total 120 split 3 ways = 40.00 per person', () => {
    expect(splitAmount(120, 3)).toBe(40);
  });

  test('total 100 split 4 ways = 25.00 per person', () => {
    expect(splitAmount(100, 4)).toBe(25);
  });

  test('rounds per-person to 2 decimal places', () => {
    expect(splitAmount(100, 3)).toBe(33.33);
  });

  test('numPeople 0 treated as 1 (no division by zero)', () => {
    expect(splitAmount(118, 0)).toBe(118);
  });

  test('negative numPeople treated as 1', () => {
    expect(splitAmount(118, -1)).toBe(118);
  });
});

describe('reset — clears all inputs', () => {
  test('calculateTip with empty inputs returns 0', () => {
    expect(calculateTip('', '')).toBe(0);
  });

  test('calculateTotal with empty inputs returns 0', () => {
    expect(calculateTotal('', '')).toBe(0);
  });

  test('splitAmount with empty inputs returns 0', () => {
    expect(splitAmount(0, '')).toBe(0);
  });
});
