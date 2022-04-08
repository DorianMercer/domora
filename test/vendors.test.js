'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/vendors');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', trade: 'sample' });
check(repo.get(store, row.id).id === row.id, 'vendors create/get');
check(repo.list(store).length === 1, 'vendors list');
