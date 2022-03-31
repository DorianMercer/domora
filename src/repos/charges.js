'use strict';

// Repository for `charges`.
function create(store, data) {
  return store.insert('charges', {
    lease_id: data.lease_id,
    kind: data.kind,
    amount_cents: data.amount_cents,
    due_on: data.due_on,
    paid_cents: data.paid_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('charges', id);
}

function list(store) {
  return store.all('charges');
}

function byLease(store, leaseId) {
  return store.find('charges', (c) => c.lease_id === leaseId).sort((a,b)=> a.due_on < b.due_on ? -1 : a.due_on > b.due_on ? 1 : a.id - b.id);
}

function update(store, id, patch) {
  return store.update('charges', id, patch);
}

function remove(store, id) {
  return store.remove('charges', id);
}

module.exports = { create, get, list, byLease, update, remove };
