import { fetchProduct, fetchProducts } from "@/lib/api"
import { ProductDetails } from "@/components/ProductDetails"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

interface ProductPageProps {
  params: {
    id: string
  }
}

export async function generateStaticParams() {
  const products = await fetchProducts()

  return products.map((product) => ({
    id: product.id.toString(),
  }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  try {
    const product = await fetchProduct(params.id)

    return {
      title: `${product.title} - ShopHub`,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [
          {
            url: product.image,
            width: 800,
            height: 800,
            alt: product.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: product.title,
        description: product.description,
        images: [product.image],
      },
    }
  } catch {
    return {
      title: "Product Not Found - ShopHub",
      description: "The requested product could not be found.",
    }
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  try {
    const product = await fetchProduct(params.id)

    return (
      <div className="container mx-auto px-4 py-8">
        <ProductDetails product={product} />
      </div>
    )
  } catch {
    notFound()
  }
}
