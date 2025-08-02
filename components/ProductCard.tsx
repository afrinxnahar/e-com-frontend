"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/types"
import { Star, ShoppingCart, Eye } from "lucide-react"
import { useAppDispatch } from "@/lib/hooks"
import { addToCart } from "@/lib/features/cart/cartSlice"
import { useState } from "react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    setIsAdding(true)

    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }),
    )

    setTimeout(() => setIsAdding(false), 500)
  }

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="aspect-square relative">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>

      <div className="p-4">
        <h2 className="font-semibold text-lg mb-2 line-clamp-2">{product.title}</h2>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="ml-1 text-sm text-gray-600">
              {product.rating.rate} ({product.rating.count})
            </span>
          </div>
        </div>

        <div className="mb-4">
          <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
        </div>

        <div className="flex space-x-2">
          <Link
            href={`/product/${product.id}`}
            className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center space-x-1 text-sm font-medium"
          >
            <Eye size={16} />
            <span>View Details</span>
          </Link>

          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="flex-1 bg-purple-600 text-white px-3 py-2 rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-1 text-sm font-medium"
          >
            <ShoppingCart size={16} />
            <span>{isAdding ? "Adding..." : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
