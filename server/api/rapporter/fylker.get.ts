export default defineEventHandler(async (event) => {
  const { supabase } = await requireAuth(event);

  const { data, error } = await supabase
    .from('fylke_rapport')
    .select('*')
    .order('antall_barnehager', { ascending: false });

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke hente fylkesrapport',
    });
  }

  return data;
});