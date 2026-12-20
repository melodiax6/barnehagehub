-- BarnehageHub demo data
-- Synthetic data for development and testing
-- Run once after schema.sql on a fresh database

BEGIN;

-- Counties
INSERT INTO public.fylker (navn)
VALUES
    ('Nordland'),
    ('Oslo'),
    ('Trøndelag'),
    ('Vestland'),
    ('Rogaland');

-- Municipalities
INSERT INTO public.kommuner (navn, fylke_id)
VALUES
    ('Bodø', 1),
    ('Vågan', 1),
    ('Vestvågøy', 1),
    ('Oslo', 2),
    ('Trondheim', 3),
    ('Bergen', 4),
    ('Stavanger', 5),
    ('Sandnes', 5);

-- Kindergartens
INSERT INTO public.barnehager (
    navn,
    organisasjonsnummer,
    kommune_id,
    antall_ansatte,
    antall_barn,
    email,
    aktiv,
    medlem_siden
)
VALUES
('Solstua Barnehage', 'TEST00001', 1, 12, 48, 'solstua@example.com', true, '2018-03-15'),
('Havglimt Barnehage', 'TEST00002', 1, 18, 72, 'havglimt@example.com', true, '2020-08-01'),
('Nordlys Barnehage', 'TEST00003', 1, 8, 32, NULL, false, '2019-01-10'),
('Fjordtun Barnehage', 'TEST00004', 1, 22, 88, 'fjordtun@example.com', true, '2016-05-20'),

('Lofotstua Barnehage', 'TEST00005', 2, 10, 40, 'lofotstua@example.com', true, '2021-09-01'),
('Havbris Barnehage', 'TEST00006', 2, 6, 24, NULL, true, '2024-02-15'),
('Fjellro Barnehage', 'TEST00007', 2, 14, 56, 'fjellro@example.com', false, '2017-06-10'),

('Vestvik Barnehage', 'TEST00008', 3, 9, 36, 'vestvik@example.com', true, '2022-04-01'),
('Midnattssol Barnehage', 'TEST00009', 3, 16, 64, NULL, true, '2019-11-12'),
('Strandstua Barnehage', 'TEST00010', 3, 5, 18, 'strandstua@example.com', true, '2025-01-15'),

('Fjelltoppen Barnehage', 'TEST00011', 4, 8, 30, 'fjelltoppen@example.com', false, '2018-07-01'),
('Eikelunden Barnehage', 'TEST00012', 4, 30, 120, 'eikelunden@example.com', true, '2015-03-01'),
('Byparken Barnehage', 'TEST00013', 4, 25, 98, 'byparken@example.com', true, '2020-02-10'),
('Regnbuen Barnehage', 'TEST00014', 4, 19, 76, NULL, true, '2023-08-15'),
('Småstjerner Barnehage', 'TEST00015', 4, 12, 45, 'smastjerner@example.com', false, '2021-05-01'),

('Skogstua Barnehage', 'TEST00016', 5, 15, 60, 'skogstua@example.com', true, '2017-04-12'),
('Elvebakken Barnehage', 'TEST00017', 5, 21, 84, 'elvebakken@example.com', true, '2019-06-01'),
('Eventyrskogen Barnehage', 'TEST00018', 5, 11, 44, NULL, true, '2024-01-10'),
('Lillebyen Barnehage', 'TEST00019', 5, 7, 28, 'lillebyen@example.com', false, '2022-09-01'),

('Bergstua Barnehage', 'TEST00020', 6, 24, 96, 'bergstua@example.com', true, '2016-08-01'),
('Solbakken Barnehage', 'TEST00021', 6, 17, 68, 'solbakken@example.com', true, '2020-03-15'),
('Regndråpen Barnehage', 'TEST00022', 6, 13, 50, NULL, true, '2025-02-01'),
('Fjellblomst Barnehage', 'TEST00023', 6, 9, 35, 'fjellblomst@example.com', false, '2018-11-01'),

('Sjøstjernen Barnehage', 'TEST00024', 7, 20, 80, 'sjostjernen@example.com', true, '2017-01-15'),
('Lyngtun Barnehage', 'TEST00025', 7, 14, 54, 'lyngtun@example.com', true, '2021-06-01'),
('Morgensol Barnehage', 'TEST00026', 7, 28, 112, NULL, true, '2019-09-01'),
('Havstua Barnehage', 'TEST00027', 7, 10, 38, 'havstua@example.com', false, '2023-04-01'),

('Bjørkelunden Barnehage', 'TEST00028', 8, 16, 62, 'bjorkelunden@example.com', true, '2020-05-01'),
('Sommerfuglen Barnehage', 'TEST00029', 8, 8, 30, NULL, true, '2025-08-01'),
('Grønnlia Barnehage', 'TEST00030', 8, 0, 0, 'gronnlia@example.com', false, '2024-03-01');

COMMIT;