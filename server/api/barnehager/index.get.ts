import { requireAuth } from '../../utils/requireAuth';

export default defineEventHandler(async (event) => {
  const { supabase } = await requireAuth(event);

  const { data, error } = await supabase
    .from('barnehager')
    .select('*, kommuner(navn)');

  if (error) {
    console.error('Supabase error:', error);

    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke hente barnehager',
    });
  }

  return data;
});