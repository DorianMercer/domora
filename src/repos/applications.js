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

module.exports = { create, get };
