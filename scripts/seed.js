'use strict';
const { Store } = require('../src/store');
const organizations = require('../src/repos/organizations');
const portfolios = require('../src/repos/portfolios');
function seed(store) {
  store = store || new Store();
  const org = organizations.create(store, { name: 'Domora Property Group', slug: 'domora' });
  ['West Coast', 'Central', 'East Coast'].forEach((n) => portfolios.create(store, { org_id: org.id, name: n, region: n }));
  return store;
}
module.exports = { seed };
if (require.main === module) { seed(); console.log('seeded demo org'); }
