'use strict';

// Repository for `owners`.
function create(store, data) {
  return store.insert('owners', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('owners', id);
}

function list(store) {
  return store.all('owners');
}

function byOrg(store, orgId) {
  return store.find('owners', (o) => o.org_id === orgId);
}

module.exports = { create, get, list, byOrg };
