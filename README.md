# domora

A **property-management** platform for landlords and property managers: portfolios and
properties, units and leases, **rent** with proration, a **payment-allocation waterfall**,
**late fees**, applicant **screening**, **maintenance** work orders and a resident portal.
Node service on a narrow in-memory `Store` (tests run with no DB).

## Highlights
- **Payment waterfall** &mdash; a payment fills outstanding charges oldest-first; overpayment becomes a credit
- **Rent proration** &mdash; daily proration for mid-month move-in / move-out
- **Late fees** &mdash; grace period + percent/flat escalation, idempotent per charge
- **Occupancy** &mdash; vacancy and portfolio occupancy
- **Screening** &mdash; income &ge; 3&times; rent and a credit threshold
- **Maintenance** &mdash; work-order dispatch with priority SLAs

## Run
```
npm install
node scripts/seed.js
npm test
```

## Screenshots

| Portfolio dashboard | Property |
|---------------------|----------|
| ![dashboard](docs/screenshots/dashboard.png) | ![property](docs/screenshots/property.png) |

| Lease ledger | Applications |
|--------------|--------------|
| ![ledger](docs/screenshots/ledger.png) | ![applications](docs/screenshots/applications.png) |

| Maintenance board | Resident portal |
|-------------------|-----------------|
| ![maintenance](docs/screenshots/maintenance.png) | ![portal](docs/screenshots/portal.png) |
