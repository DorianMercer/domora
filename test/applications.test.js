'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/applications');

const store = new Store();
const row = repo.create(store, { unit_id: 1, applicant_id: 1, status: 'sample', submitted_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'applications create/get');
check(repo.list(store).length === 1, 'applications list');
