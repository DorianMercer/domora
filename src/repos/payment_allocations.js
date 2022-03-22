'use strict';

// Repository for `payment_allocations`.
function create(store, data) {
  return store.insert('payment_allocations', {
    payment_id: data.payment_id,
    charge_id: data.charge_id,
    amount_cents: data.amount_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('payment_allocations', id);
}

module.exports = { create, get };
