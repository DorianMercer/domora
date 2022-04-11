'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/maintenance_requests');

const store = new Store();
const row = repo.create(store, { unit_id: 1, tenant_id: 1, category: 'sample', priority: 'sample', status: 'sample', opened_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'maintenance_requests create/get');
check(repo.list(store).length === 1, 'maintenance_requests list');
