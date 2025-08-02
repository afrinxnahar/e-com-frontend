export function GET(): Response {
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /checkout
Disallow: /orders
Disallow: /api/

Sitemap: ${process.env.NEXT_PUBLIC_SITE_URL || "https://shophub.com"}/sitemap.xml`

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
    },
  })
}
