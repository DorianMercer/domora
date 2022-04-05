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

module.exports = { create, get, list };
