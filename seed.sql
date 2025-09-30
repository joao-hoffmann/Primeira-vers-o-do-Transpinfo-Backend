INSERT INTO routes (code, name, color) VALUES
('1255', 'São José', '#2A9D8F'),
('2454', 'Forquilhas', '#E76F51'),
('1011', 'Palhoça', '#2A9D8F');

INSERT INTO stops (name, lat, lng) VALUES
('Parada A', -27.5934, -48.5589),
('Parada B', -27.5900, -48.5600),
('Parada C', -27.5950, -48.5550),
('Parada D', -27.5920, -48.5570);

INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES
(1, 1, 1),
(1, 2, 2),
(1, 3, 3),
(2, 2, 1),
(2, 4, 2),
(3, 3, 1),
(3, 4, 2);

INSERT INTO buses (plate, route_id, lat, lng, heading) VALUES
('ABC-1255', 1, -27.5938, -48.5590, 90),
('DEF-2454', 2, -27.5910, -48.5560, 180),
('GHI-1011', 3, -27.5945, -48.5565, 270);
