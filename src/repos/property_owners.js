'use strict';

// Repository for `property_owners`.
function create(store, data) {
  return store.insert('property_owners', {
    property_id: data.property_id,
    owner_id: data.owner_id,
    share_pct: data.share_pct,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('property_owners', id);
}

function list(store) {
  return store.all('property_owners');
}

function byProperty(store, propertyId) {
  return store.find('property_owners', (x) => x.property_id === propertyId);
}

function update(store, id, patch) {
  return store.update('property_owners', id, patch);
}

function remove(store, id) {
  return store.remove('property_owners', id);
}

module.exports = { create, get, list, byProperty, update, remove };
