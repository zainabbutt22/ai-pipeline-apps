function calculateTip(bill, tipPercent) {
  const b = parseFloat(bill) || 0;
  const t = parseFloat(tipPercent) || 0;
  return Math.floor(b * (t / 100) * 100) / 100;
}

function calculateTotal(bill, tipAmount) {
  const b = parseFloat(bill) || 0;
  const tip = parseFloat(tipAmount) || 0;
  return Math.round((b + tip) * 100) / 100;
}

function splitAmount(amount, numPeople) {
  const n = Math.max(1, parseInt(numPeople) || 1);
  return Math.round((amount / n) * 100) / 100;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateTip, calculateTotal, splitAmount };
}
