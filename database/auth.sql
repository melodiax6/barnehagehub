BEGIN;

-- User profiles

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  role TEXT NOT NULL DEFAULT 'employee'
    CHECK (role IN ('admin', 'employee'))
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profile access

CREATE POLICY "Read own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (id = auth.uid());

-- Member read access

CREATE POLICY "Read barnehager"
ON public.barnehager
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
  )
);

-- Administrator insert access

CREATE POLICY "Admin insert barnehager"
ON public.barnehager
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  )
);

-- Administrator update access

CREATE POLICY "Admin update barnehager"
ON public.barnehager
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  )
);

-- Administrator delete access

CREATE POLICY "Admin delete barnehager"
ON public.barnehager
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  )
);

-- Municipality read access

CREATE POLICY "Read kommuner"
ON public.kommuner
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
  )
);

-- County read access

CREATE POLICY "Read fylker"
ON public.fylker
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
  )
);

-- Least privilege

REVOKE ALL PRIVILEGES
ON public.barnehager,
   public.kommuner,
   public.fylker,
   public.profiles
FROM authenticated, anon, PUBLIC;

GRANT SELECT, INSERT, UPDATE, DELETE
ON public.barnehager TO authenticated;

GRANT SELECT
ON public.kommuner,
   public.fylker,
   public.profiles
TO authenticated;

COMMIT;