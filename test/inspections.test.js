'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/inspections');

const store = new Store();
const row = repo.create(store, { unit_id: 1, kind: 'sample', status: 'sample', scheduled_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'inspections create/get');
check(repo.list(store).length === 1, 'inspections list');
