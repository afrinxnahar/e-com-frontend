"use client"

import { useState, useEffect } from "react"
import { fetchProducts } from "@/lib/api"
import { ProductCard } from "@/components/ProductCard"
import { Hero } from "@/components/Hero"
import { ProductFilter } from "@/components/ProductFilter"
import type { Product } from "@/lib/types"
import { Loader2 } from "lucide-react"

export default function HomePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedSort, setSelectedSort] = useState("default")
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)

  const PRODUCTS_PER_PAGE = 8

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await fetchProducts()
        setAllProducts(products)
        setFilteredProducts(products)

        // Extract unique categories
        const uniqueCategories = Array.from(new Set(products.map((p) => p.category)))
        setCategories(uniqueCategories)

        // Set initial displayed products
        setDisplayedProducts(products.slice(0, PRODUCTS_PER_PAGE))
      } catch (error) {
        console.error("Failed to load products:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  useEffect(() => {
    let filtered = [...allProducts]

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Apply sorting
    switch (selectedSort) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating.rate - a.rating.rate)
        break
      default:
        // Keep original order
        break
    }

    setFilteredProducts(filtered)
    setDisplayedProducts(filtered.slice(0, PRODUCTS_PER_PAGE))
    setCurrentPage(1)
  }, [selectedCategory, selectedSort, allProducts])

  const handleLoadMore = async () => {
    setLoadingMore(true)

    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const nextPage = currentPage + 1
    const startIndex = 0
    const endIndex = nextPage * PRODUCTS_PER_PAGE

    setDisplayedProducts(filteredProducts.slice(startIndex, endIndex))
    setCurrentPage(nextPage)
    setLoadingMore(false)
  }

  const hasMoreProducts = displayedProducts.length < filteredProducts.length

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    )
  }

  return (
    <div>
      <Hero />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter */}
          <div className="lg:col-span-1">
            <ProductFilter
              categories={categories}
              onCategoryChange={setSelectedCategory}
              onSortChange={setSelectedSort}
              selectedCategory={selectedCategory}
              selectedSort={selectedSort}
            />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">
                {selectedCategory
                  ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products`
                  : "All Products"}
              </h2>
              <p className="text-gray-600">
                Showing {displayedProducts.length} of {filteredProducts.length} products
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">No products found</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {hasMoreProducts && (
                  <div className="text-center mt-12">
                    <button
                      onClick={handleLoadMore}
                      disabled={loadingMore}
                      className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2 mx-auto"
                    >
                      {loadingMore ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Loading...</span>
                        </>
                      ) : (
                        <span>Load More Products</span>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
