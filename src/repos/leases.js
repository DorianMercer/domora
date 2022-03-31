'use strict';

// Repository for `leases`.
function create(store, data) {
  return store.insert('leases', {
    unit_id: data.unit_id,
    tenant_id: data.tenant_id,
    starts_on: data.starts_on,
    ends_on: data.ends_on,
    rent_cents: data.rent_cents,
    deposit_cents: data.deposit_cents,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('leases', id);
}

function list(store) {
  return store.all('leases');
}

function byUnit(store, unitId) {
  return store.find('leases', (l) => l.unit_id === unitId);
}

function byTenant(store, tenantId) {
  return store.find('leases', (l) => l.tenant_id === tenantId);
}

function update(store, id, patch) {
  return store.update('leases', id, patch);
}

function remove(store, id) {
  return store.remove('leases', id);
}

module.exports = { create, get, list, byUnit, byTenant, update, remove };
