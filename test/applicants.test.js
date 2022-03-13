'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/applicants');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample', monthly_income_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'applicants create/get');
check(repo.list(store).length === 1, 'applicants list');
