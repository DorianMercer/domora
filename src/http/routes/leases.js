'use strict';
const express = require('express');
const leases = require('../../repos/leases');
const { balance } = require('../../services/rent');
module.exports = function (store) {
  const router = express.Router();
  router.get('/:id', (req, res) => {
    const l = leases.get(store, Number(req.params.id));
    if (!l) return res.status(404).json({ error: 'not found' });
    res.json({ lease: l, balance: balance(store, l.id) });
  });
  return router;
};
