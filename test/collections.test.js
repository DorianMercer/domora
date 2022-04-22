'use strict';
const { Store } = require('../src/store');
const charges = require('../src/repos/charges');
const payments = require('../src/repos/payments');
const { record, allocate } = require('../src/services/payments');
const { balance } = require('../src/services/rent');
const store = new Store();
charges.create(store, { lease_id: 3, kind: 'rent', amount_cents: 100000, due_on: '2022-05-01', paid_cents: 0 });
charges.create(store, { lease_id: 3, kind: 'rent', amount_cents: 100000, due_on: '2022-06-01', paid_cents: 0 });
// a 150k payment clears May and half of June (oldest first)
const res = record(store, 3, 150000, '2022-06-03', 'ach');
check(res.credit === 0, 'whole payment applied');
const cs = charges.byLease(store, 3);
check(Number(cs[0].paid_cents) === 100000, 'oldest charge fully paid first');
check(Number(cs[1].paid_cents) === 50000, 'remainder applied to the next charge');
check(balance(store, 3) === 50000, 'balance reflects the partial payment');
// overpayment returns a credit
const over = record(store, 3, 100000, '2022-06-10', 'ach');
check(over.credit === 50000, 'overpayment left as a credit');
