'use strict';

// Repository for `applications`.
function create(store, data) {
  return store.insert('applications', {
    unit_id: data.unit_id,
    applicant_id: data.applicant_id,
    status: data.status,
    submitted_on: data.submitted_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('applications', id);
}

function list(store) {
  return store.all('applications');
}

function byUnit(store, unitId) {
  return store.find('applications', (a) => a.unit_id === unitId);
}

function byApplicant(store, applicantId) {
  return store.find('applications', (a) => a.applicant_id === applicantId);
}

function update(store, id, patch) {
  return store.update('applications', id, patch);
}

function remove(store, id) {
  return store.remove('applications', id);
}

module.exports = { create, get, list, byUnit, byApplicant, update, remove };
