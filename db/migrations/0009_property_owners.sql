CREATE TABLE property_owners (
  property_id BIGINT NOT NULL REFERENCES properties(id),
  owner_id BIGINT NOT NULL REFERENCES owners(id),
  share_pct NUMERIC NOT NULL DEFAULT 100,
  PRIMARY KEY (property_id, owner_id)
);
