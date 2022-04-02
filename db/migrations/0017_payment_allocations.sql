CREATE TABLE payment_allocations (
  id BIGSERIAL PRIMARY KEY,
  payment_id BIGINT NOT NULL REFERENCES payments(id),
  charge_id BIGINT NOT NULL REFERENCES charges(id),
  amount_cents BIGINT NOT NULL
);
