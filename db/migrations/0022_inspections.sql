CREATE TABLE inspections (
  id BIGSERIAL PRIMARY KEY,
  unit_id BIGINT NOT NULL REFERENCES units(id),
  kind TEXT NOT NULL DEFAULT 'move_in',
  status TEXT NOT NULL DEFAULT 'scheduled',
  scheduled_on DATE
);
