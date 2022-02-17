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

module.exports = { create, get };
