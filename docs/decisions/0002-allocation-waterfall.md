# 0002 - Payment allocation waterfall

## Status
Accepted

## Decision
A payment fills a lease's outstanding charges oldest-first (due date, then id); any
remainder is a credit.

## Consequences
Balances and aging stay correct without manual matching; allocations are auditable.
