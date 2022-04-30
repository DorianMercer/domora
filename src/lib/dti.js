'use strict';
// Rent-to-income ratio (percent).
function ratio(rentCents, incomeCents) { return incomeCents ? Math.round((rentCents / incomeCents) * 1000) / 10 : 0; }
module.exports = { ratio };
