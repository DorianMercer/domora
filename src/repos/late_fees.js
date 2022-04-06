'use strict';

// Repository for `late_fees`.
function create(store, data) {
  return store.insert('late_fees', {
    charge_id: data.charge_id,
    amount_cents: data.amount_cents,
    assessed_on: data.assessed_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('late_fees', id);
}

function list(store) {
  return store.all('late_fees');
}

function byCharge(store, chargeId) {
  return store.find('late_fees', (f) => f.charge_id === chargeId);
}

function update(store, id, patch) {
  return store.update('late_fees', id, patch);
}

function remove(store, id) {
  return store.remove('late_fees', id);
}

module.exports = { create, get, list, byCharge, update, remove };
