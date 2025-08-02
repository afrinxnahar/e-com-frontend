import { fetchProducts } from "@/lib/api"

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shophub.com"

  try {
    const products = await fetchProducts()

    const staticPages = [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 1,
      },
    ]

    const productPages = products.map((product) => ({
      url: `${baseUrl}/product/${product.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }))

    const allPages = [...staticPages, ...productPages]

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${allPages
        .map(
          (page) => `
        <url>
          <loc>${page.url}</loc>
          <lastmod>${page.lastModified.toISOString()}</lastmod>
          <changefreq>${page.changeFrequency}</changefreq>
          <priority>${page.priority}</priority>
        </url>`,
        )
        .join("")}
      </urlset>`

    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
      },
    })
  } catch (error) {
    console.error("Error generating sitemap:", error)
    return new Response("Error generating sitemap", { status: 500 })
  }
}
