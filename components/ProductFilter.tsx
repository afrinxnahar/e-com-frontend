"use client"

import { useState } from "react"
import { ChevronDown, Filter } from "lucide-react"

interface ProductFilterProps {
  categories: string[]
  onCategoryChange: (category: string) => void
  onSortChange: (sort: string) => void
  selectedCategory: string
  selectedSort: string
}

export function ProductFilter({
  categories,
  onCategoryChange,
  onSortChange,
  selectedCategory,
  selectedSort,
}: ProductFilterProps) {
  const [isOpen, setIsOpen] = useState(false)

  const sortOptions = [
    { value: "default", label: "Default" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
  ]

  return (
    <div className="bg-white border rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Filter size={20} />
          <span>Filters</span>
        </h3>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex items-center space-x-1 text-purple-600">
          <span>Toggle Filters</span>
          <ChevronDown className={`transform transition-transform ${isOpen ? "rotate-180" : ""}`} size={16} />
        </button>
      </div>

      <div className={`space-y-6 ${isOpen ? "block" : "hidden md:block"}`}>
        {/* Category Filter */}
        <div>
          <h4 className="font-medium mb-3">Category</h4>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                value=""
                checked={selectedCategory === ""}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="text-purple-600 focus:ring-purple-500"
              />
              <span className="capitalize">All Categories</span>
            </label>
            {categories.map((category) => (
              <label key={category} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={(e) => onCategoryChange(e.target.value)}
                  className="text-purple-600 focus:ring-purple-500"
                />
                <span className="capitalize">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Sort Filter */}
        <div>
          <h4 className="font-medium mb-3">Sort By</h4>
          <select
            value={selectedSort}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
