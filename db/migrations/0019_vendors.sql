CREATE TABLE vendors (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  trade TEXT NOT NULL DEFAULT 'general'
);
