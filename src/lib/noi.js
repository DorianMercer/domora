'use strict';
// Net operating income = collected rent - maintenance cost.
function noi(collectedCents, expensesCents) { return Number(collectedCents) - Number(expensesCents); }
module.exports = { noi };
