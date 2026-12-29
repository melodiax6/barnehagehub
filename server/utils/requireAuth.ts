import { createError, type H3Event } from 'h3';
import { getSupabaseUserClient } from './supabaseUser';

export async function requireAuth(event: H3Event) {
  const supabase = getSupabaseUserClient(event);

  const { data: { user }, error } =
    await supabase.auth.getUser();

  if (error || !user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Ikke autentisert',
    });
  }

  const { data: profile, error: profileError } =
    await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

  if (profileError) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke hente brukerprofil',
    });
  }

  if (!profile) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Ingen tilgang',
    });
  }

  return {
    supabase,
    user,
    role: profile.role,
  };
}