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

module.exports = { create, get };
