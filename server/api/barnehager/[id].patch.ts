import { requireAdmin } from '../../utils/requireAdmin';
import { validateBarnehage } from '../../utils/validateBarnehage';

export default defineEventHandler(async (event) => {
  const { supabase } = await requireAdmin(event);

  const id = Number(getRouterParam(event, 'id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ugyldig ID',
    });
  }

  const body = await readBody(event);
  const validatedData = validateBarnehage(body);

  const { data, error } = await supabase
    .from('barnehager')
    .update({
      ...validatedData,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*, kommuner(navn)')
    .maybeSingle();

  if (error) {
    console.error('Supabase error:', error);

    if (error.code === '23505') {
      throw createError({
        statusCode: 409,
        statusMessage: 'Organisasjonsnummer finnes allerede',
      });
    }

    if (error.code === '23503') {
      throw createError({
        statusCode: 400,
        statusMessage: 'Kommunen finnes ikke',
      });
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke oppdatere barnehagen',
    });
  }

  if (!data) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Barnehagen finnes ikke',
    });
  }

  return data;
});