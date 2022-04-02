'use strict';

// Repository for `payments`.
function create(store, data) {
  return store.insert('payments', {
    lease_id: data.lease_id,
    amount_cents: data.amount_cents,
    received_on: data.received_on,
    method: data.method,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('payments', id);
}

function list(store) {
  return store.all('payments');
}

function byLease(store, leaseId) {
  return store.find('payments', (p) => p.lease_id === leaseId);
}

function update(store, id, patch) {
  return store.update('payments', id, patch);
}

function remove(store, id) {
  return store.remove('payments', id);
}

module.exports = { create, get, list, byLease, update, remove };
