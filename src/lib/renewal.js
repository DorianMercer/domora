'use strict';
// Suggested renewal rent: bump current rent by a percent, rounded to whole dollars.
function suggest(currentCents, bumpPct) { return Math.round((currentCents * (1 + bumpPct / 100)) / 100) * 100; }
module.exports = { suggest };
