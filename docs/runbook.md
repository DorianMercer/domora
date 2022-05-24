# Runbook

## A tenant's balance looks wrong
Re-derive it: `balance(lease)` sums `(amount - paid)` across the lease's charges.
Payments allocate oldest-first, so check `payment_allocations` for how a payment was
split before assuming a bug.

## A late fee did not post
`assess` requires the charge to be past its grace period, still outstanding, and
without an existing fee (idempotent). Verify the policy `graceDays`.

## Month-end rent run
Post each active lease's rent charge for the period, then reconcile against expected
rent roll. Prorate any lease that started mid-month.
