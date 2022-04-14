'use strict';

// Repository for `documents`.
function create(store, data) {
  return store.insert('documents', {
    lease_id: data.lease_id,
    kind: data.kind,
    name: data.name,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('documents', id);
}

function list(store) {
  return store.all('documents');
}

module.exports = { create, get, list };
