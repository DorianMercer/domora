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

function list(store) {
  return store.all('payment_allocations');
}

function byPayment(store, paymentId) {
  return store.find('payment_allocations', (a) => a.payment_id === paymentId);
}

function update(store, id, patch) {
  return store.update('payment_allocations', id, patch);
}

function remove(store, id) {
  return store.remove('payment_allocations', id);
}

module.exports = { create, get, list, byPayment, update, remove };
