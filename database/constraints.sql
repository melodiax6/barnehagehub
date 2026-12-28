BEGIN;

ALTER TABLE public.barnehager
ADD CONSTRAINT barnehager_navn_check
CHECK (char_length(btrim(navn)) >= 2);

ALTER TABLE public.barnehager
ADD CONSTRAINT barnehager_orgnr_check
CHECK (
  organisasjonsnummer ~ '^([0-9]{9}|TEST[0-9]{5})$'
);

COMMIT;

BEGIN;

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER barnehager_set_updated_at
BEFORE UPDATE ON public.barnehager
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

COMMIT;