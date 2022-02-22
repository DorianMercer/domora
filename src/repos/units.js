'use strict';

// Repository for `units`.
function create(store, data) {
  return store.insert('units', {
    property_id: data.property_id,
    label: data.label,
    beds: data.beds,
    baths: data.baths,
    market_rent_cents: data.market_rent_cents,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('units', id);
}

function list(store) {
  return store.all('units');
}

function byProperty(store, propertyId) {
  return store.find('units', (u) => u.property_id === propertyId);
}

function update(store, id, patch) {
  return store.update('units', id, patch);
}

function remove(store, id) {
  return store.remove('units', id);
}

module.exports = { create, get, list, byProperty, update, remove };
