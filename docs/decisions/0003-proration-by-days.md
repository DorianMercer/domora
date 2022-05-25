# 0003 - Prorate rent by occupied days

## Status
Accepted

## Decision
A mid-month move-in is charged `rent * occupiedDays / daysInMonth`, rounded to cents.

## Consequences
Move-in charges are fair and reproducible; no special-casing per month length.
