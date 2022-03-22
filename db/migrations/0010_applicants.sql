CREATE TABLE applicants (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  monthly_income_cents BIGINT NOT NULL DEFAULT 0
);
