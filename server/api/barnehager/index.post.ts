import { requireAdmin } from '../../utils/requireAdmin';
import { validateBarnehage } from '../../utils/validateBarnehage';

export default defineEventHandler(async (event) => {
  const { supabase } = await requireAdmin(event);

  const body = await readBody(event);
  const validatedData = validateBarnehage(body);

  const { data, error } = await supabase
    .from('barnehager')
    .insert(validatedData)
    .select('*, kommuner(navn)')
    .single();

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
      statusMessage: 'Kunne ikke opprette barnehage',
    });
  }

  setResponseStatus(event, 201);

  return data;
});