export default function proxy(request) {
  const referer = request.headers.get('referer') || '';
  if (!/tryelitebgrowth/i.test(referer)) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  const url = new URL(request.url);
  if (url.pathname.startsWith('/v1-frozen/')) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  let path = url.pathname === '/' ? '/' : url.pathname.replace(/\.html$/i, '');
  url.pathname = '/v1-frozen' + path;
  return Response.redirect(url.toString(), 307);
}
