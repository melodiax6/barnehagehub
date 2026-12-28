BEGIN;

-- AI request history

CREATE TABLE public.ai_requests (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id)
        ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Security

ALTER TABLE public.ai_requests
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.ai_requests
FROM PUBLIC, anon, authenticated;

-- Index for efficient rate limit queries

CREATE INDEX ai_requests_user_created_idx
ON public.ai_requests (user_id, created_at);

-- Atomic rate limit function

CREATE OR REPLACE FUNCTION public.check_ai_rate_limit()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    current_user_id UUID := auth.uid();
    minute_count INTEGER;
    daily_count INTEGER;
BEGIN
    IF current_user_id IS NULL THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM public.profiles
        WHERE id = current_user_id
          AND role = 'admin'
    ) THEN
        RAISE EXCEPTION 'Forbidden';
    END IF;

    -- Prevent concurrent requests from bypassing the limit

    PERFORM pg_catalog.pg_advisory_xact_lock(
        pg_catalog.hashtextextended(
            current_user_id::text, 0
        )
    );

    -- Count requests within the last minute

    SELECT COUNT(*)
    INTO minute_count
    FROM public.ai_requests
    WHERE user_id = current_user_id
      AND created_at > clock_timestamp() - INTERVAL '1 minute';

    -- Count requests within the last 24 hours

    SELECT COUNT(*)
    INTO daily_count
    FROM public.ai_requests
    WHERE user_id = current_user_id
      AND created_at > clock_timestamp() - INTERVAL '24 hours';

    -- Reject requests exceeding either limit

    IF minute_count >= 3 OR daily_count >= 20 THEN
        RETURN FALSE;
    END IF;

    -- Register accepted request

    INSERT INTO public.ai_requests (user_id, created_at)
    VALUES (current_user_id, clock_timestamp());

    RETURN TRUE;
END;
$$;

-- Function permissions

REVOKE ALL ON FUNCTION public.check_ai_rate_limit()
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.check_ai_rate_limit()
TO authenticated;

COMMIT;