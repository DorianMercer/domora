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

module.exports = { create, get };
