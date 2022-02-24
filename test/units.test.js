'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/units');

const store = new Store();
const row = repo.create(store, { property_id: 1, label: 'sample', beds: 'sample', baths: 'sample', market_rent_cents: 1000, status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'units create/get');
check(repo.list(store).length === 1, 'units list');
