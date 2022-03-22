'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/owners');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample' });
check(repo.get(store, row.id).id === row.id, 'owners create/get');
check(repo.list(store).length === 1, 'owners list');
