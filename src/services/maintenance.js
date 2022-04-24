'use strict';

const requests = require('../repos/maintenance_requests');
const workOrders = require('../repos/work_orders');

const SLA_HOURS = { emergency: 4, high: 24, normal: 72, low: 168 };

function slaHours(priority) {
  return SLA_HOURS[priority] || SLA_HOURS.normal;
}

// Open a work order for a request and move it in progress.
function dispatch(store, request, vendorId) {
  requests.update(store, request.id, { status: 'in_progress' });
  return workOrders.create(store, { request_id: request.id, vendor_id: vendorId || null, status: 'scheduled', cost_cents: 0 });
}

// Complete a work order and close its request.
function complete(store, workOrder, costCents) {
  workOrders.update(store, workOrder.id, { status: 'done', cost_cents: costCents || 0 });
  requests.update(store, workOrder.request_id, { status: 'closed' });
  return workOrder;
}

module.exports = { SLA_HOURS, slaHours, dispatch, complete };
