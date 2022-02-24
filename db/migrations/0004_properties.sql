CREATE TABLE properties (
  id BIGSERIAL PRIMARY KEY,
  portfolio_id BIGINT NOT NULL REFERENCES portfolios(id),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'multifamily',
  unit_count INT NOT NULL DEFAULT 0
);
