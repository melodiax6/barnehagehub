-- BarnehageHub analytical queries

-- 1. All members
SELECT *
FROM public.barnehager;

-- 2. Active members
SELECT COUNT(*) AS aktive
FROM public.barnehager
WHERE aktiv = true;

-- 3. Total number of employees
SELECT SUM(antall_ansatte) AS antall_ansatte
FROM public.barnehager;

-- 4. Missing contact information
SELECT COUNT(*) AS manglende_email
FROM public.barnehager
WHERE email IS NULL;

-- 5. Statistics by municipality ID
SELECT
    kommune_id,
    COUNT(*) AS antall_barnehager,
    SUM(antall_ansatte) AS antall_ansatte,
    AVG(antall_ansatte) AS gjennomsnitt,
    MAX(antall_ansatte) AS maksimum,
    MIN(antall_ansatte) AS minimum
FROM public.barnehager
GROUP BY kommune_id;

-- 6. Members with municipality names
SELECT b.navn, k.navn AS kommune
FROM public.barnehager AS b
JOIN public.kommuner AS k
    ON b.kommune_id = k.id;

-- 7. Statistics by municipality name
SELECT
    k.navn AS kommune,
    COUNT(*) AS antall_barnehager,
    SUM(b.antall_ansatte) AS antall_ansatte
FROM public.barnehager AS b
JOIN public.kommuner AS k
    ON b.kommune_id = k.id
GROUP BY k.id, k.navn;

-- 8. Dashboard overview
SELECT
    COUNT(*) AS antall_barnehager,
    SUM(antall_ansatte) AS antall_ansatte,
    COUNT(*) FILTER (WHERE aktiv = true) AS aktive,
    COUNT(*) FILTER (WHERE aktiv = false) AS inaktive,
    COUNT(*) FILTER (WHERE email IS NULL) AS manglende_email
FROM public.barnehager;