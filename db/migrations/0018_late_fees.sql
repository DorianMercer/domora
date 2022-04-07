CREATE TABLE late_fees (
  id BIGSERIAL PRIMARY KEY,
  charge_id BIGINT NOT NULL REFERENCES charges(id),
  amount_cents BIGINT NOT NULL,
  assessed_on DATE NOT NULL
);
