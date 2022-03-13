'use strict';

// Repository for `screenings`.
function create(store, data) {
  return store.insert('screenings', {
    application_id: data.application_id,
    credit_score: data.credit_score,
    decision: data.decision,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('screenings', id);
}

function list(store) {
  return store.all('screenings');
}

function byApplication(store, applicationId) {
  return store.find('screenings', (s) => s.application_id === applicationId);
}

function update(store, id, patch) {
  return store.update('screenings', id, patch);
}

function remove(store, id) {
  return store.remove('screenings', id);
}

module.exports = { create, get, list, byApplication, update, remove };
