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

function byTenant(store, tenantId) {
  return store.find('notifications', (n) => n.tenant_id === tenantId);
}

function update(store, id, patch) {
  return store.update('notifications', id, patch);
}

function remove(store, id) {
  return store.remove('notifications', id);
}

module.exports = { create, get, list, byTenant, update, remove };
