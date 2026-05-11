function calculateTip(billAmount, tipPercent, numPeople) {
  const bill = parseFloat(billAmount) || 0;
  const tip = parseFloat(tipPercent) || 0;
  const people = Math.max(parseInt(numPeople) || 1, 1);

  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

  const tipAmount = round2(bill * (tip / 100));
  const totalAmount = round2(bill + tipAmount);
  const perPerson = round2(totalAmount / people);

  return {
    tipAmount: tipAmount.toFixed(2),
    totalAmount: totalAmount.toFixed(2),
    perPerson: perPerson.toFixed(2),
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateTip };
}
