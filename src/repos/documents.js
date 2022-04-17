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

function byLease(store, leaseId) {
  return store.find('documents', (d) => d.lease_id === leaseId);
}

function update(store, id, patch) {
  return store.update('documents', id, patch);
}

function remove(store, id) {
  return store.remove('documents', id);
}

module.exports = { create, get, list, byLease, update, remove };
