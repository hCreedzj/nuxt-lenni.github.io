export default defineEventHandler((event) => {
  const slug = getRouterParam(event, "slug");
  return { tableIds: getReserved(slug) };
});