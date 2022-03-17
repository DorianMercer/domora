CREATE TABLE payments (
  id BIGSERIAL PRIMARY KEY,
  lease_id BIGINT NOT NULL REFERENCES leases(id),
  amount_cents BIGINT NOT NULL,
  received_on DATE NOT NULL,
  method TEXT NOT NULL DEFAULT 'ach'
);
