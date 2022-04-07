'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/late_fees');

const store = new Store();
const row = repo.create(store, { charge_id: 1, amount_cents: 1000, assessed_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'late_fees create/get');
check(repo.list(store).length === 1, 'late_fees list');
