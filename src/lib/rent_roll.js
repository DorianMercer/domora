'use strict';
function potential(units) { return units.reduce((a, u) => a + Number(u.market_rent_cents), 0); }
module.exports = { potential };
