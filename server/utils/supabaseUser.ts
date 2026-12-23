import { createServerClient } from '@supabase/ssr';
import type { H3Event } from 'h3';

export function getSupabaseUserClient(event: H3Event) {
  const config = useRuntimeConfig(event);

  return createServerClient(
    config.public.supabaseUrl,
    config.public.supabasePublishableKey,
    {
      cookies: {
        getAll() {
          return Object.entries(parseCookies(event)).map(
            ([name, value]) => ({ name, value })
          );
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            setCookie(event, name, value, options);
          });
        },
      },
    }
  );
}