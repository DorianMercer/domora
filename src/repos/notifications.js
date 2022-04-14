'use strict';

// Repository for `notifications`.
function create(store, data) {
  return store.insert('notifications', {
    tenant_id: data.tenant_id,
    kind: data.kind,
    body: data.body,
    read: data.read,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('notifications', id);
}

function list(store) {
  return store.all('notifications');
}

module.exports = { create, get, list };
