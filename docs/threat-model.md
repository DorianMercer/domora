# Threat model (STRIDE)

- **Spoofing** - resident and staff sessions are separate; tenant portal only exposes a
  tenant's own leases and charges.
- **Tampering** - money is integer cents; payment allocation is server-side only.
- **Repudiation** - `audit_log` records actor + action for financial changes.
- **Information disclosure** - applicant screening data (credit) is access-controlled.
- **Denial of service** - listing endpoints are paginated and indexed.
- **Elevation of privilege** - owner/manager/resident roles are checked per route.
