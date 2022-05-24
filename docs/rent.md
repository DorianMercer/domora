# Rent

Monthly rent is posted as a charge per period. A mid-month move-in is prorated by
occupied days: `round(rent * (daysInMonth - moveInDay + 1) / daysInMonth)`. Balance
is the sum of `(amount - paid)` across a lease's charges.
