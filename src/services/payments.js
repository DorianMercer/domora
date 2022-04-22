'use strict';

const charges = require('../repos/charges');
const payments = require('../repos/payments');
const allocations = require('../repos/payment_allocations');

// Allocation WATERFALL: apply a payment to outstanding charges OLDEST first (by due
// date, then id). Each charge is filled up to its outstanding amount; any remainder
// is returned as an unapplied credit.
function allocate(store, payment) {
  let remaining = Number(payment.amount_cents);
  const applied = [];
  for (const c of charges.byLease(store, payment.lease_id)) {
    if (remaining <= 0) break;
    const outstanding = Number(c.amount_cents) - Number(c.paid_cents);
    if (outstanding <= 0) continue;
    const amt = Math.min(remaining, outstanding);
    charges.update(store, c.id, { paid_cents: Number(c.paid_cents) + amt });
    applied.push(allocations.create(store, { payment_id: payment.id, charge_id: c.id, amount_cents: amt }));
    remaining -= amt;
  }
  return { allocations: applied, credit: remaining };
}

// Record a payment and immediately allocate it.
function record(store, leaseId, amountCents, receivedOn, method) {
  const payment = payments.create(store, { lease_id: leaseId, amount_cents: amountCents, received_on: receivedOn, method: method || 'ach' });
  return Object.assign({ payment }, allocate(store, payment));
}

module.exports = { allocate, record };
