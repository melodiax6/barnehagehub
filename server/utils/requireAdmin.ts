import type { H3Event } from 'h3';
import { requireAuth } from './requireAuth';

export async function requireAdmin(event: H3Event) {
  const auth = await requireAuth(event);

  // Sprawdzenie roli
    if (auth.role !== 'admin') {
      throw createError({
        statusCode: 403,
        statusMessage: 'Ingen tilgang',
      });
    }               

  return auth;
}