CREATE TABLE screenings (
  id BIGSERIAL PRIMARY KEY,
  application_id BIGINT NOT NULL REFERENCES applications(id),
  credit_score INT,
  decision TEXT NOT NULL DEFAULT 'pending'
);
