function calculateTip(bill, tipPercent) {
  if (bill < 0 || tipPercent < 0) return 0;
  return bill * (tipPercent / 100);
}

function calculateTotal(bill, tipAmount) {
  return bill + tipAmount;
}

function calculatePerPerson(total, people) {
  if (!people || people <= 0) return 0;
  return total / people;
}

if (typeof module !== 'undefined') {
  module.exports = { calculateTip, calculateTotal, calculatePerPerson };
}
