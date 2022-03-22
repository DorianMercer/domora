CREATE TABLE applications (
  id BIGSERIAL PRIMARY KEY,
  unit_id BIGINT NOT NULL REFERENCES units(id),
  applicant_id BIGINT NOT NULL REFERENCES applicants(id),
  status TEXT NOT NULL DEFAULT 'submitted',
  submitted_on DATE
);
