export default defineEventHandler((event) => {
  const method = getMethod(event);

  const protectedMethods = [
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
  ];

  if (!protectedMethods.includes(method)) {
    return;
  }

  if (!getRequestURL(event).pathname.startsWith('/api/')) {
    return;
  }

  const config = useRuntimeConfig(event);
  const expectedOrigin = config.appOrigin;
  const origin = getHeader(event, 'origin');

  if (!expectedOrigin) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Applikasjonen er ikke riktig konfigurert',
    });
  }

  if (!origin || origin !== expectedOrigin) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Ugyldig forespørselsopprinnelse',
    });
  }
});