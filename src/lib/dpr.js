'use strict';
// Days-past-due bucket for an aging report.
function bucket(days) { if (days <= 0) return 'current'; if (days <= 30) return '1-30'; if (days <= 60) return '31-60'; if (days <= 90) return '61-90'; return '90+'; }
module.exports = { bucket };
