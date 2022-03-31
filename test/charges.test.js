'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/charges');

const store = new Store();
const row = repo.create(store, { lease_id: 1, kind: 'sample', amount_cents: 1000, due_on: 'sample', paid_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'charges create/get');
check(repo.list(store).length === 1, 'charges list');
