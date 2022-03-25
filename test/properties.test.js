'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/properties');

const store = new Store();
const row = repo.create(store, { portfolio_id: 1, name: 'sample', address: 'sample', city: 'sample', kind: 'sample', unit_count: 'sample' });
check(repo.get(store, row.id).id === row.id, 'properties create/get');
check(repo.list(store).length === 1, 'properties list');
