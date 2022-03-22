'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/tenants');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample', phone: 'sample' });
check(repo.get(store, row.id).id === row.id, 'tenants create/get');
check(repo.list(store).length === 1, 'tenants list');
