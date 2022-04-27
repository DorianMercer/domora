'use strict';
// Count units by bedroom size, e.g. { '1': 4, '2': 6 }.
function mix(units) { const m = {}; for (const u of units) m[u.beds] = (m[u.beds] || 0) + 1; return m; }
module.exports = { mix };
