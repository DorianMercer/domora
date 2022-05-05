'use strict';
// Estimated monthly vacancy loss = market rent of vacant units.
function loss(units) { return units.filter((u) => u.status === 'vacant').reduce((a, u) => a + Number(u.market_rent_cents), 0); }
module.exports = { loss };
