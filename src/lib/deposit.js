'use strict';
// Deposit returned to a tenant after itemised deductions (never below zero).
function returned(depositCents, deductionsCents) { return Math.max(0, Number(depositCents) - Number(deductionsCents)); }
module.exports = { returned };
