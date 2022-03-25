CREATE TABLE unit_amenities (
  unit_id BIGINT NOT NULL REFERENCES units(id),
  amenity_id BIGINT NOT NULL REFERENCES amenities(id),
  PRIMARY KEY (unit_id, amenity_id)
);
