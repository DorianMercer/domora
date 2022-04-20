'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/notifications');

const store = new Store();
const row = repo.create(store, { tenant_id: 1, kind: 'sample', body: 'sample', read: 'sample' });
check(repo.get(store, row.id).id === row.id, 'notifications create/get');
check(repo.list(store).length === 1, 'notifications list');
