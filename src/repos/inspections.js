'use strict';

// Repository for `inspections`.
function create(store, data) {
  return store.insert('inspections', {
    unit_id: data.unit_id,
    kind: data.kind,
    status: data.status,
    scheduled_on: data.scheduled_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('inspections', id);
}

function list(store) {
  return store.all('inspections');
}

function byUnit(store, unitId) {
  return store.find('inspections', (i) => i.unit_id === unitId);
}

function update(store, id, patch) {
  return store.update('inspections', id, patch);
}

function remove(store, id) {
  return store.remove('inspections', id);
}

module.exports = { create, get, list, byUnit, update, remove };
