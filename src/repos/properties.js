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

function list(store) {
  return store.all('properties');
}

function byPortfolio(store, portfolioId) {
  return store.find('properties', (p) => p.portfolio_id === portfolioId);
}

function update(store, id, patch) {
  return store.update('properties', id, patch);
}

function remove(store, id) {
  return store.remove('properties', id);
}

module.exports = { create, get, list, byPortfolio, update, remove };
