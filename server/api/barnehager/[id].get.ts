import { requireAuth } from '../../utils/requireAuth';

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ugyldig ID',
    });
  }

  const { supabase } = await requireAuth(event);

  const { data, error } = await supabase
    .from('barnehager')
    .select('*, kommuner(navn)')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Supabase error:', error);

    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke hente barnehagen',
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