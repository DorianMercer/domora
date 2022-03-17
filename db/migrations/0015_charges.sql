CREATE TABLE charges (
  id BIGSERIAL PRIMARY KEY,
  lease_id BIGINT NOT NULL REFERENCES leases(id),
  kind TEXT NOT NULL DEFAULT 'rent',
  amount_cents BIGINT NOT NULL,
  due_on DATE NOT NULL,
  paid_cents BIGINT NOT NULL DEFAULT 0
);
