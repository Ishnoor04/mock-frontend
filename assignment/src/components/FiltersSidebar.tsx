import { useState } from 'react'
import { Funnel, CaretDown } from 'phosphor-react'
import { SearchBar } from './SearchBar'
import { CategoryFilter } from './CategoryFilter'
import { PriceFilter } from './PriceFilter'
import type { Product } from '../types'
import { getPriceRange } from '../utils/filters'

interface FiltersSidebarProps {
    searchQuery: string
    onSearchChange: (value: string) => void
    categories: string[]
    selectedCategories: string[]
    onCategoryToggle: (category: string) => void
    minPrice: string
    maxPrice: string
    onMinPriceChange: (value: string) => void
    onMaxPriceChange: (value: string) => void
    products: Product[]
    onClearFilters: () => void
}

export function FiltersSidebar({
    searchQuery,
    onSearchChange,
    categories,
    selectedCategories,
    onCategoryToggle,
    minPrice,
    maxPrice,
    onMinPriceChange,
    onMaxPriceChange,
    products,
    onClearFilters,
}: FiltersSidebarProps) {
    const [isOpen, setIsOpen] = useState(false)
    const priceRange = getPriceRange(products)
    const hasActiveFilters =
        searchQuery.trim() !== '' ||
        selectedCategories.length > 0 ||
        minPrice !== '' ||
        maxPrice !== ''

    return (
        <>
            {/* Mobile Filter Toggle Button */}
            <div className="lg:hidden mb-4">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex items-center justify-between px-5 py-4 bg-white rounded-2xl shadow-lg shadow-gray-200/50 border-2 border-gray-100 hover:border-blue-300 hover:shadow-xl transition-all duration-200"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                            <Funnel className="w-5 h-5 text-white" weight="fill" />
                        </div>
                        <span className="font-bold text-gray-900">Filters</span>
                    </div>
                    <div className="flex items-center gap-3">
                        {hasActiveFilters && (
                            <span className="px-3 py-1.5 text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-md shadow-blue-500/30">
                                {[
                                    searchQuery && '1',
                                    selectedCategories.length > 0 && selectedCategories.length,
                                    (minPrice || maxPrice) && '1',
                                ]
                                    .filter(Boolean)
                                    .reduce((a, b) => (Number(a) || 0) + (Number(b) || 0), 0)}
                            </span>
                        )}
                        <CaretDown
                            className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                            weight="bold"
                        />
                    </div>
                </button>
            </div>

            {/* Filters Panel */}
            <aside
                className={`lg:block lg:w-72 shrink-0 ${isOpen ? 'block' : 'hidden'
                    }`}
            >
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-6 lg:sticky lg:top-28 border border-white/50">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                        <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                            Filters
                        </h2>
                        {hasActiveFilters && (
                            <button
                                onClick={onClearFilters}
                                className="px-4 py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200"
                            >
                                Clear All
                            </button>
                        )}
                    </div>

                    <SearchBar value={searchQuery} onChange={onSearchChange} />

                    <CategoryFilter
                        categories={categories}
                        selectedCategories={selectedCategories}
                        onToggle={onCategoryToggle}
                    />

                    <PriceFilter
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        onMinPriceChange={onMinPriceChange}
                        onMaxPriceChange={onMaxPriceChange}
                        priceRange={priceRange}
                    />
                </div>
            </aside>
        </>
    )
}
