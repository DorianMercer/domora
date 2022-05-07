'use strict';
// Sum outstanding charge balances into aging buckets by days past due.
function age(charges, today) {
  const b = { current: 0, '1-30': 0, '31-60': 0, '61-90': 0, '90+': 0 };
  for (const c of charges) {
    const out = Number(c.amount_cents) - Number(c.paid_cents);
    if (out <= 0) continue;
    const d = Math.floor((Date.parse(today) - Date.parse(c.due_on)) / 86400000);
    const k = d <= 0 ? 'current' : d <= 30 ? '1-30' : d <= 60 ? '31-60' : d <= 90 ? '61-90' : '90+';
    b[k] += out;
  }
  return b;
}
module.exports = { age };
