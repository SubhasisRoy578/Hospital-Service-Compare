INSERT INTO users (email, phone, password_hash, role)
VALUES ('demo@example.com', '+15550001000', '$2b$12$demo', 'patient')
ON CONFLICT (email) DO NOTHING;

INSERT INTO hospitals (id, name, address, lat, lng, ratings)
VALUES
('11111111-1111-1111-1111-111111111111', 'City Care Hospital', '100 Main Street', 40.7128, -74.0060, 4.6),
('22222222-2222-2222-2222-222222222222', 'Metro Diagnostics', '200 Center Avenue', 40.7210, -74.0010, 4.3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO hospital_services (id, hospital_id, service_type, price)
VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'MRI', 450.00),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'X-Ray', 90.00),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 'Blood Test', 35.00),
('dddddddd-dddd-dddd-dddd-dddddddddddd', '22222222-2222-2222-2222-222222222222', 'MRI', 420.00)
ON CONFLICT (id) DO NOTHING;

