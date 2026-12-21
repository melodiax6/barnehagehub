-- BarnehageHub database schema
-- PostgreSQL / Supabase

BEGIN;

-- Counties
CREATE TABLE public.fylker (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    navn TEXT NOT NULL UNIQUE
);

-- Municipalities
CREATE TABLE public.kommuner (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    navn TEXT NOT NULL,
    fylke_id INTEGER NOT NULL REFERENCES public.fylker(id),
    UNIQUE (navn, fylke_id)
);

-- Kindergarten member registry
CREATE TABLE public.barnehager (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    navn TEXT NOT NULL,
    organisasjonsnummer TEXT NOT NULL UNIQUE,
    kommune_id INTEGER NOT NULL REFERENCES public.kommuner(id),
    antall_ansatte INTEGER NOT NULL CHECK (antall_ansatte >= 0),
    antall_barn INTEGER NOT NULL CHECK (antall_barn >= 0),
    email TEXT,
    aktiv BOOLEAN NOT NULL DEFAULT true,
    medlem_siden DATE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security
ALTER TABLE public.fylker ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kommuner ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.barnehager ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.barnehager TO service_role;
GRANT SELECT ON public.kommuner TO service_role;
GRANT INSERT ON public.barnehager TO service_role;
GRANT UPDATE ON public.barnehager TO service_role;
GRANT DELETE ON public.barnehager TO service_role;

COMMIT;