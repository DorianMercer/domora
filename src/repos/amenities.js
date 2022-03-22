'use strict';

// Repository for `amenities`.
function create(store, data) {
  return store.insert('amenities', {
    org_id: data.org_id,
    name: data.name,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('amenities', id);
}

function list(store) {
  return store.all('amenities');
}

function byOrg(store, orgId) {
  return store.find('amenities', (a) => a.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('amenities', id, patch);
}

function remove(store, id) {
  return store.remove('amenities', id);
}

module.exports = { create, get, list, byOrg, update, remove };
