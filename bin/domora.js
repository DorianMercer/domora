#!/usr/bin/env node
'use strict';
const { Store } = require('../src/store');
const { occupancy } = require('../src/services/availability');
function main(argv) {
  const store = new Store();
  if (argv[0] === 'occupancy' && argv[1]) console.log(JSON.stringify({ portfolio: Number(argv[1]), occupancy: occupancy(store, Number(argv[1])) }));
  else console.log('usage: domora occupancy <portfolioId>');
}
main(process.argv.slice(2));
