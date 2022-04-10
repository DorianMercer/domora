'use strict';

// Repository for `maintenance_requests`.
function create(store, data) {
  return store.insert('maintenance_requests', {
    unit_id: data.unit_id,
    tenant_id: data.tenant_id,
    category: data.category,
    priority: data.priority,
    status: data.status,
    opened_on: data.opened_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('maintenance_requests', id);
}

function list(store) {
  return store.all('maintenance_requests');
}

function byUnit(store, unitId) {
  return store.find('maintenance_requests', (r) => r.unit_id === unitId);
}

function open(store, orgId) {
  return store.find('maintenance_requests', (r) => r.status !== 'closed');
}

function update(store, id, patch) {
  return store.update('maintenance_requests', id, patch);
}

function remove(store, id) {
  return store.remove('maintenance_requests', id);
}

module.exports = { create, get, list, byUnit, open, update, remove };
