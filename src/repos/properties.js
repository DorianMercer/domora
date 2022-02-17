'use strict';

// Repository for `properties`.
function create(store, data) {
  return store.insert('properties', {
    portfolio_id: data.portfolio_id,
    name: data.name,
    address: data.address,
    city: data.city,
    kind: data.kind,
    unit_count: data.unit_count,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('properties', id);
}

module.exports = { create, get };
