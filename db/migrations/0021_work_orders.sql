CREATE TABLE work_orders (
  id BIGSERIAL PRIMARY KEY,
  request_id BIGINT NOT NULL REFERENCES maintenance_requests(id),
  vendor_id BIGINT REFERENCES vendors(id),
  status TEXT NOT NULL DEFAULT 'scheduled',
  cost_cents BIGINT NOT NULL DEFAULT 0
);
