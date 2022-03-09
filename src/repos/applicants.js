'use strict';

// Repository for `applicants`.
function create(store, data) {
  return store.insert('applicants', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    monthly_income_cents: data.monthly_income_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('applicants', id);
}

function list(store) {
  return store.all('applicants');
}

function byOrg(store, orgId) {
  return store.find('applicants', (a) => a.org_id === orgId);
}

module.exports = { create, get, list, byOrg };
