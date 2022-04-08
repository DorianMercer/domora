'use strict';

// Repository for `work_orders`.
function create(store, data) {
  return store.insert('work_orders', {
    request_id: data.request_id,
    vendor_id: data.vendor_id,
    status: data.status,
    cost_cents: data.cost_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('work_orders', id);
}

function list(store) {
  return store.all('work_orders');
}

function byRequest(store, requestId) {
  return store.find('work_orders', (w) => w.request_id === requestId);
}

function update(store, id, patch) {
  return store.update('work_orders', id, patch);
}

function remove(store, id) {
  return store.remove('work_orders', id);
}

module.exports = { create, get, list, byRequest, update, remove };
