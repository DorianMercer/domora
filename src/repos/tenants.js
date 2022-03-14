'use strict';

// Repository for `tenants`.
function create(store, data) {
  return store.insert('tenants', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('tenants', id);
}

function list(store) {
  return store.all('tenants');
}

function byOrg(store, orgId) {
  return store.find('tenants', (t) => t.org_id === orgId);
}

function byEmail(store, email) {
  return store.findOne('tenants', (t) => t.email === email);
}

function update(store, id, patch) {
  return store.update('tenants', id, patch);
}

function remove(store, id) {
  return store.remove('tenants', id);
}

module.exports = { create, get, list, byOrg, byEmail, update, remove };
