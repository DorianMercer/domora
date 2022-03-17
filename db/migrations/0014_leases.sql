CREATE TABLE leases (
  id BIGSERIAL PRIMARY KEY,
  unit_id BIGINT NOT NULL REFERENCES units(id),
  tenant_id BIGINT NOT NULL REFERENCES tenants(id),
  starts_on DATE NOT NULL,
  ends_on DATE,
  rent_cents BIGINT NOT NULL,
  deposit_cents BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active'
);
