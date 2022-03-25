'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/property_owners');

const store = new Store();
const row = repo.create(store, { property_id: 1, owner_id: 1, share_pct: 'sample' });
check(repo.get(store, row.id).id === row.id, 'property_owners create/get');
check(repo.list(store).length === 1, 'property_owners list');
