import { getSupabase } from '../../utils/supabase';

export default defineEventHandler(async () => {
  const supabase = getSupabase();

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