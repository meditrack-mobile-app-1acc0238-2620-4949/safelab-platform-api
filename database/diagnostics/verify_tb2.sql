-- Read-only verification. Run using the authorized Neon SQL Editor / database owner.
-- Do not expose email, password hashes or connection credentials in screenshots.
SELECT organization_id, count(*) AS equipment_count, count(DISTINCT name) AS distinct_names
FROM public.assets GROUP BY organization_id ORDER BY organization_id;
SELECT organization_id, count(*) AS sensor_count FROM public.sensors GROUP BY organization_id ORDER BY organization_id;
SELECT id, organization_id, segment, status, extra_attributes->>'termsVersion' AS terms_version,
       extra_attributes->>'termsAcceptedAt' AS accepted_at
FROM public.users WHERE extra_attributes->>'termsAccepted'='true' ORDER BY accepted_at DESC;
SELECT id, organization_id, name, facility_id, location, status FROM public.assets
WHERE name LIKE 'TB2-DEMO %' OR name LIKE 'TB2-CRUD %' ORDER BY organization_id, name;
