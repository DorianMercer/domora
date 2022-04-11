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

module.exports = { create, get };
