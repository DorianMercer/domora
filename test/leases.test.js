'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/leases');

const store = new Store();
const row = repo.create(store, { unit_id: 1, tenant_id: 1, starts_on: 'sample', ends_on: 'sample', rent_cents: 1000, deposit_cents: 1000, status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'leases create/get');
check(repo.list(store).length === 1, 'leases list');
