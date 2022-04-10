'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/work_orders');

const store = new Store();
const row = repo.create(store, { request_id: 1, vendor_id: 1, status: 'sample', cost_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'work_orders create/get');
check(repo.list(store).length === 1, 'work_orders list');
