import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"
import { Header } from "@/components/Header"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "ShopHub - Premium Online Store with Amazing Deals",
    template: "%s | ShopHub",
  },
  description:
    "Discover premium products at ShopHub with amazing animations and user experience. Shop electronics, clothing, jewelry and more with fast shipping and great prices.",
  keywords: ["ecommerce", "online shopping", "electronics", "clothing", "jewelry", "premium products"],
  authors: [{ name: "ShopHub Team" }],
  creator: "ShopHub",
  publisher: "ShopHub",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shophub.com",
    siteName: "ShopHub",
    title: "ShopHub - Premium Online Store with Amazing Experience",
    description: "Discover premium products at ShopHub with beautiful animations and seamless shopping experience.",
    images: [
      {
        url: "/placeholder.svg?height=630&width=1200",
        width: 1200,
        height: 630,
        alt: "ShopHub - Premium Online Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopHub - Premium Online Store",
    description: "Discover premium products at ShopHub with beautiful animations and seamless shopping experience.",
    images: ["/placeholder.svg?height=630&width=1200"],
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Header />
          <main className="min-h-screen">{children}</main>
          <footer className="bg-gray-900 text-white py-8 mt-16">
            <div className="container mx-auto px-4 text-center">
              <p>&copy; 2024 ShopHub. All rights reserved.</p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  )
}
