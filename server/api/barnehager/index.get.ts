import { getSupabase } from '../../utils/supabase';

export default defineEventHandler(async () => {
  const supabase = getSupabase();

  const { data, error } = await supabase
    .from('barnehager')
    .select('*');
if (error) {
  console.error('Supabase error:', error);

  throw createError({
    statusCode: 500,
    statusMessage: 'Kunne ikke hente barnehager',
  });
}
  return data;
});