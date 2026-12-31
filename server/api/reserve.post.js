export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { slug, tableIds } = body;

  if (!slug || !Array.isArray(tableIds)) {
    throw createError({
      statusCode: 400,
      statusMessage: "slug и tableIds обязательны",
    });
  }

  return { tableIds: addReserved(slug, tableIds) };
});