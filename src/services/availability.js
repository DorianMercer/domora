'use strict';

const properties = require('../repos/properties');
const units = require('../repos/units');

function unitsForProperty(store, propertyId) {
  return units.byProperty(store, propertyId);
}

function vacant(store, propertyId) {
  return units.byProperty(store, propertyId).filter((u) => u.status === 'vacant');
}

// Occupancy across a portfolio's properties (occupied / total).
function occupancy(store, portfolioId) {
  let total = 0;
  let occ = 0;
  for (const p of properties.byPortfolio(store, portfolioId)) {
    for (const u of units.byProperty(store, p.id)) {
      total += 1;
      if (u.status === 'occupied') occ += 1;
    }
  }
  return total ? Math.round((occ / total) * 1000) / 10 : 0;
}

module.exports = { unitsForProperty, vacant, occupancy };
