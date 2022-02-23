'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/portfolios');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', region: 'sample' });
check(repo.get(store, row.id).id === row.id, 'portfolios create/get');
check(repo.list(store).length === 1, 'portfolios list');
