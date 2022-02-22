'use strict';

// Repository for `portfolios`.
function create(store, data) {
  return store.insert('portfolios', {
    org_id: data.org_id,
    name: data.name,
    region: data.region,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('portfolios', id);
}

function list(store) {
  return store.all('portfolios');
}

function byOrg(store, orgId) {
  return store.find('portfolios', (p) => p.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('portfolios', id, patch);
}

function remove(store, id) {
  return store.remove('portfolios', id);
}

module.exports = { create, get, list, byOrg, update, remove };
