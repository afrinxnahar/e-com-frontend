"use client"

import Link from "next/link"
import { ShoppingCart, Package } from "lucide-react"
import { useAppSelector } from "@/lib/hooks"

export function Header() {
  const totalItems = useAppSelector((state) => state.cart.totalItems)

  return (
    <header className="bg-zinc-100 backdrop-blur-lg shadow-sm sticky">
      <nav className="container max-w-[90%] mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-900">
            ShopHub
          </Link>

          <div className="flex items-center space-x-6">
            <Link href="/orders" className="flex items-center space-x-1 text-gray-700 hover:text-gray-900">
              <Package size={20} />
              <span>Orders</span>
            </Link>

            <Link href="/checkout" className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 relative">
              <ShoppingCart size={20} />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
