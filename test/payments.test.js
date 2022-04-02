'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/payments');

const store = new Store();
const row = repo.create(store, { lease_id: 1, amount_cents: 1000, received_on: 'sample', method: 'sample' });
check(repo.get(store, row.id).id === row.id, 'payments create/get');
check(repo.list(store).length === 1, 'payments list');
