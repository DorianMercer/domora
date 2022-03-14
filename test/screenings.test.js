'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/screenings');

const store = new Store();
const row = repo.create(store, { application_id: 1, credit_score: 'sample', decision: 'sample' });
check(repo.get(store, row.id).id === row.id, 'screenings create/get');
check(repo.list(store).length === 1, 'screenings list');
