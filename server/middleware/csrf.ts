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

  const origin = getHeader(event, 'origin');
  const expectedOrigin = getRequestURL(event).origin;

  if (!origin || origin !== expectedOrigin) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Ugyldig forespørselsopprinnelse',
    });
  }
});