// Pure calculation functions (mirrored from index.html)
function calculateTip(bill, tipPercent) {
  return bill * (tipPercent / 100);
}
function calculateTotal(bill, tipPercent) {
  return bill + calculateTip(bill, tipPercent);
}
function calculatePerPerson(total, numPeople) {
  if (numPeople < 1) return total;
  return total / numPeople;
}

describe('calculateTip', () => {
  test('bill 100 at 18% returns 18', () => {
    expect(calculateTip(100, 18)).toBeCloseTo(18, 2);
  });
  test('bill 0 returns 0 regardless of percent', () => {
    expect(calculateTip(0, 20)).toBe(0);
  });
  test('decimal bill: 45.50 at 15%', () => {
    expect(calculateTip(45.5, 15)).toBeCloseTo(6.825, 2);
  });
  test('custom tip percent 22%', () => {
    expect(calculateTip(100, 22)).toBeCloseTo(22, 2);
  });
  test('10% tip', () => {
    expect(calculateTip(80, 10)).toBeCloseTo(8, 2);
  });
  test('20% tip', () => {
    expect(calculateTip(60, 20)).toBeCloseTo(12, 2);
  });
});

describe('calculateTotal', () => {
  test('bill 100 at 18% gives total 118', () => {
    expect(calculateTotal(100, 18)).toBeCloseTo(118, 2);
  });
  test('bill 0 gives total 0', () => {
    expect(calculateTotal(0, 15)).toBe(0);
  });
  test('bill 50 at 10% gives total 55', () => {
    expect(calculateTotal(50, 10)).toBeCloseTo(55, 2);
  });
  test('bill 200 at 20% gives total 240', () => {
    expect(calculateTotal(200, 20)).toBeCloseTo(240, 2);
  });
});

describe('calculatePerPerson', () => {
  test('total 118 split 2 gives 59', () => {
    expect(calculatePerPerson(118, 2)).toBeCloseTo(59, 2);
  });
  test('total 100 split 4 gives 25', () => {
    expect(calculatePerPerson(100, 4)).toBeCloseTo(25, 2);
  });
  test('total split 1 person returns full total', () => {
    expect(calculatePerPerson(118, 1)).toBeCloseTo(118, 2);
  });
  test('numPeople < 1 returns total unchanged', () => {
    expect(calculatePerPerson(100, 0)).toBe(100);
  });
  test('total 90 split 3 gives 30', () => {
    expect(calculatePerPerson(90, 3)).toBeCloseTo(30, 2);
  });
});

describe('acceptance criteria', () => {
  test('bill=100, 18% tip → tip amount is 18.00', () => {
    expect(calculateTip(100, 18).toFixed(2)).toBe('18.00');
  });

  test('bill=100, 18% tip → total is 118.00', () => {
    expect(calculateTotal(100, 18).toFixed(2)).toBe('118.00');
  });

  test('changing number of people updates per-person amount correctly', () => {
    const total = calculateTotal(100, 18); // 118
    expect(calculatePerPerson(total, 1).toFixed(2)).toBe('118.00');
    expect(calculatePerPerson(total, 2).toFixed(2)).toBe('59.00');
    expect(calculatePerPerson(total, 4).toFixed(2)).toBe('29.50');
  });

  test('custom tip input is used in calculation', () => {
    expect(calculateTip(100, 22).toFixed(2)).toBe('22.00');
    expect(calculateTotal(100, 22).toFixed(2)).toBe('122.00');
    expect(calculatePerPerson(calculateTotal(100, 22), 2).toFixed(2)).toBe('61.00');
  });

  test('reset state (bill=0, tip=18, people=1) produces 0.00 for all outputs', () => {
    const bill = 0, tip = 18, people = 1;
    expect(calculateTip(bill, tip).toFixed(2)).toBe('0.00');
    expect(calculateTotal(bill, tip).toFixed(2)).toBe('0.00');
    expect(calculatePerPerson(calculateTotal(bill, tip), people).toFixed(2)).toBe('0.00');
  });

  test('15% button: bill=200, 15% → tip=30.00, total=230.00', () => {
    expect(calculateTip(200, 15).toFixed(2)).toBe('30.00');
    expect(calculateTotal(200, 15).toFixed(2)).toBe('230.00');
  });

  test('per-person handles large group: bill=300, 20%, 6 people', () => {
    const total = calculateTotal(300, 20); // 360
    expect(calculatePerPerson(total, 6).toFixed(2)).toBe('60.00');
  });
});
