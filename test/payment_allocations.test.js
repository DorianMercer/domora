'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/payment_allocations');

const store = new Store();
const row = repo.create(store, { payment_id: 1, charge_id: 1, amount_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'payment_allocations create/get');
check(repo.list(store).length === 1, 'payment_allocations list');
