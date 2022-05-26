# Payments & the allocation waterfall

A payment is applied to a lease's outstanding charges OLDEST first (by due date,
then id). Each charge is filled up to its outstanding amount; any remainder is a
credit. This keeps balances and aging correct without manual matching.
