'use strict';

const charges = require('../repos/charges');

// Days in a calendar month (month is 1-12).
function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// Prorated first-month rent for a mid-month move-in: charge only the days occupied.
function prorate(monthlyRentCents, moveInDay, dim) {
  const occupied = Math.max(0, dim - moveInDay + 1);
  return Math.round((monthlyRentCents * occupied) / dim);
}

// Outstanding balance on a lease = sum of (amount - paid) across its charges.
function balance(store, leaseId) {
  return charges.byLease(store, leaseId).reduce((a, c) => a + (Number(c.amount_cents) - Number(c.paid_cents)), 0);
}

// Post a rent charge for a period (idempotence is the caller's job).
function postRent(store, leaseId, amountCents, dueOn) {
  return charges.create(store, { lease_id: leaseId, kind: 'rent', amount_cents: amountCents, due_on: dueOn, paid_cents: 0 });
}

module.exports = { daysInMonth, prorate, balance, postRent };
