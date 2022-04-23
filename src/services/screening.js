'use strict';

const applications = require('../repos/applications');
const screenings = require('../repos/screenings');

// Approve when income is at least 3x rent AND credit clears the threshold.
function decide(store, application, applicant, unit, creditScore, minCredit) {
  const incomeOk = Number(applicant.monthly_income_cents) >= 3 * Number(unit.market_rent_cents);
  const creditOk = Number(creditScore) >= (minCredit || 640);
  const decision = incomeOk && creditOk ? 'approved' : 'declined';
  screenings.create(store, { application_id: application.id, credit_score: creditScore, decision });
  applications.update(store, application.id, { status: decision });
  return { decision, incomeOk, creditOk };
}

module.exports = { decide };
