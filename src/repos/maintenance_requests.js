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

module.exports = { create, get };
