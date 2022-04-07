'use strict';

// Repository for `vendors`.
function create(store, data) {
  return store.insert('vendors', {
    org_id: data.org_id,
    name: data.name,
    trade: data.trade,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('vendors', id);
}

function list(store) {
  return store.all('vendors');
}

function byOrg(store, orgId) {
  return store.find('vendors', (v) => v.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('vendors', id, patch);
}

function remove(store, id) {
  return store.remove('vendors', id);
}

module.exports = { create, get, list, byOrg, update, remove };
