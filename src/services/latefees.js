'use strict';

const charges = require('../repos/charges');
const lateFees = require('../repos/late_fees');

function daysLate(dueOn, today) {
  return Math.floor((Date.parse(today) - Date.parse(dueOn)) / 86400000);
}

// Assess a late fee on an unpaid charge past its grace period. Percent or flat,
// idempotent per charge (one fee only).
function assess(store, charge, today, policy) {
  const p = policy || { graceDays: 5, kind: 'percent', amount: 5, minCents: 2500 };
  const outstanding = Number(charge.amount_cents) - Number(charge.paid_cents);
  if (outstanding <= 0) return null;
  if (daysLate(charge.due_on, today) <= p.graceDays) return null;
  if (lateFees.byCharge(store, charge.id).length) return null;
  let fee = p.kind === 'percent' ? Math.round(outstanding * (p.amount / 100)) : p.amount;
  if (p.minCents) fee = Math.max(fee, p.minCents);
  const feeCharge = charges.create(store, { lease_id: charge.lease_id, kind: 'late_fee', amount_cents: fee, due_on: today, paid_cents: 0 });
  lateFees.create(store, { charge_id: charge.id, amount_cents: fee, assessed_on: today });
  return feeCharge;
}

module.exports = { daysLate, assess };
