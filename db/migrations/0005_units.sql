CREATE TABLE units (
  id BIGSERIAL PRIMARY KEY,
  property_id BIGINT NOT NULL REFERENCES properties(id),
  label TEXT NOT NULL,
  beds INT NOT NULL DEFAULT 1,
  baths NUMERIC NOT NULL DEFAULT 1,
  market_rent_cents BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'vacant'
);
