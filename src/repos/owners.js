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

module.exports = { create, get };
