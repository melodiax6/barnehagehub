BEGIN;

CREATE OR REPLACE VIEW public.fylke_rapport
WITH (security_invoker = true)
AS
SELECT
  f.id AS fylke_id,
  f.navn AS fylke,
  COUNT(b.id) AS antall_barnehager,
  SUM(b.antall_ansatte) AS antall_ansatte,
  SUM(b.antall_barn) AS antall_barn,
  COUNT(b.id) FILTER (WHERE b.aktiv = true) AS aktive
FROM public.barnehager b
JOIN public.kommuner k
  ON b.kommune_id = k.id
JOIN public.fylker f
  ON k.fylke_id = f.id
GROUP BY f.id, f.navn;

REVOKE ALL ON public.fylke_rapport
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON public.fylke_rapport
TO authenticated;

COMMIT;

BEGIN;

CREATE OR REPLACE VIEW public.datakvalitet_rapport
WITH (security_invoker = true)
AS
SELECT
  COUNT(*) AS antall_barnehager,
  COUNT(*) FILTER (
    WHERE email IS NULL OR TRIM(email) = ''
  ) AS manglende_email
FROM public.barnehager;

REVOKE ALL ON public.datakvalitet_rapport
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON public.datakvalitet_rapport
TO authenticated;

COMMIT;