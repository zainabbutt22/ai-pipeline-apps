const { calculateTip } = require('./calculator');

describe('calculateTip — tip amount', () => {
  test('bill 100, 18% tip = 18.00', () => {
    expect(calculateTip(100, 18, 1).tipAmount).toBe('18.00');
  });

  test('bill 100, 10% tip = 10.00', () => {
    expect(calculateTip(100, 10, 1).tipAmount).toBe('10.00');
  });

  test('bill 100, 15% tip = 15.00', () => {
    expect(calculateTip(100, 15, 1).tipAmount).toBe('15.00');
  });

  test('bill 100, 20% tip = 20.00', () => {
    expect(calculateTip(100, 20, 1).tipAmount).toBe('20.00');
  });

  test('custom tip 7.5% on bill 200 = 15.00', () => {
    expect(calculateTip(200, 7.5, 1).tipAmount).toBe('15.00');
  });

  test('bill 0 = tip 0.00', () => {
    expect(calculateTip(0, 18, 1).tipAmount).toBe('0.00');
  });

  test('empty string bill treated as 0', () => {
    expect(calculateTip('', 18, 1).tipAmount).toBe('0.00');
  });
});

describe('calculateTip — total amount', () => {
  test('bill 100, 18% = total 118.00', () => {
    expect(calculateTip(100, 18, 1).totalAmount).toBe('118.00');
  });

  test('bill 50, 20% = total 60.00', () => {
    expect(calculateTip(50, 20, 1).totalAmount).toBe('60.00');
  });

  test('bill 0, any tip = total 0.00', () => {
    expect(calculateTip(0, 20, 1).totalAmount).toBe('0.00');
  });
});

describe('calculateTip — per-person split', () => {
  test('bill 100, 18% tip, 2 people = 59.00 each', () => {
    expect(calculateTip(100, 18, 2).perPerson).toBe('59.00');
  });

  test('bill 100, 20% tip, 4 people = 30.00 each', () => {
    expect(calculateTip(100, 20, 4).perPerson).toBe('30.00');
  });

  test('changing people from 1 to 3 divides correctly', () => {
    const one = parseFloat(calculateTip(90, 10, 1).perPerson);
    const three = parseFloat(calculateTip(90, 10, 3).perPerson);
    expect(three).toBeCloseTo(one / 3, 2);
  });

  test('0 people defaults to 1 person (no division by zero)', () => {
    const result = calculateTip(100, 10, 0);
    expect(result.perPerson).toBe('110.00');
  });

  test('negative people defaults to 1 person', () => {
    const result = calculateTip(100, 10, -5);
    expect(result.perPerson).toBe('110.00');
  });
});

describe('calculateTip — reset / zero state', () => {
  test('bill 0, tip 0, 1 person = all zeros', () => {
    const result = calculateTip(0, 0, 1);
    expect(result.tipAmount).toBe('0.00');
    expect(result.totalAmount).toBe('0.00');
    expect(result.perPerson).toBe('0.00');
  });
});

describe('calculateTip — decimal inputs', () => {
  test('bill 85.50, 15% tip = 12.83 tip', () => {
    expect(calculateTip(85.5, 15, 1).tipAmount).toBe('12.83');
  });

  test('bill 99.99, 18% shows two decimal places', () => {
    const result = calculateTip(99.99, 18, 1);
    expect(result.tipAmount).toMatch(/^\d+\.\d{2}$/);
    expect(result.totalAmount).toMatch(/^\d+\.\d{2}$/);
    expect(result.perPerson).toMatch(/^\d+\.\d{2}$/);
  });
});
