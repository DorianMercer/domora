'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/unit_amenities');

const store = new Store();
const row = repo.create(store, { unit_id: 1, amenity_id: 1 });
check(repo.get(store, row.id).id === row.id, 'unit_amenities create/get');
check(repo.list(store).length === 1, 'unit_amenities list');
