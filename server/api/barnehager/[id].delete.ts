import { requireAdmin } from '../../utils/requireAdmin';

export default defineEventHandler(async (event) => {
  const { supabase } = await requireAdmin(event);

  const id = Number(getRouterParam(event, 'id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ugyldig ID',
    });
  }

  const { data, error } = await supabase
    .from('barnehager')
    .delete()
    .eq('id', id)
    .select('id')
    .maybeSingle();

  if (error) {
    console.error('Supabase error:', error);

    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke slette barnehagen',
    });
  }

  if (!data) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Barnehagen finnes ikke',
    });
  }

  return {
    success: true,
    id: data.id,
  };
});