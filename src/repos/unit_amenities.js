'use strict';

// Repository for `unit_amenities`.
function create(store, data) {
  return store.insert('unit_amenities', {
    unit_id: data.unit_id,
    amenity_id: data.amenity_id,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('unit_amenities', id);
}

function list(store) {
  return store.all('unit_amenities');
}

function byUnit(store, unitId) {
  return store.find('unit_amenities', (x) => x.unit_id === unitId);
}

function update(store, id, patch) {
  return store.update('unit_amenities', id, patch);
}

function remove(store, id) {
  return store.remove('unit_amenities', id);
}

module.exports = { create, get, list, byUnit, update, remove };
