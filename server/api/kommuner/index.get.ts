import { requireAuth } from '../../utils/requireAuth';

export default defineEventHandler(async (event) => {
  const { supabase } = await requireAuth(event);

  const { data, error } = await supabase
    .from('kommuner')
    .select('id, navn')
    .order('navn', { ascending: true });

  if (error) {
    console.error('Supabase error:', error);

    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke hente kommuner',
    });
  }

  return data;
});