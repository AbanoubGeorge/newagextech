export async function loader() {
  const body = `User-agent: *
Allow: /

Sitemap: https://newagextech.com/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}