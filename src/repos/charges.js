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

module.exports = { create, get, list };
