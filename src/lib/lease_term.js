'use strict';
// Whole months between two ISO dates (inclusive of the start month).
function months(startIso, endIso) { const a = new Date(startIso), b = new Date(endIso); return (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth()); }
module.exports = { months };
