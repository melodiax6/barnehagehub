export default defineEventHandler(async (event) => {
  const { supabase } = await requireAuth(event);

  const { data, error } = await supabase
    .from('datakvalitet_rapport')
    .select('*')
    .single();

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Kunne ikke hente datakvalitetsrapport',
    });
  }

  return data;
});