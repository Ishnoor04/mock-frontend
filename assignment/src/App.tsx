import { useState, useMemo } from 'react'
import { MagnifyingGlass } from 'phosphor-react'
import { useProducts } from './hooks/useProducts'
import { FiltersSidebar } from './components/FiltersSidebar'
import { ProductCard } from './components/ProductCard'
import { LoadingState } from './components/LoadingState'
import { ErrorState } from './components/ErrorState'
import { NoResultsState } from './components/NoResultsState'
import type { SortOption } from './types'
import { filterProducts, sortProducts } from './utils/filters'
import { SORT_OPTIONS } from './utils/constants'
import './index.css'

function App() {
  const { products, loading, error } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortOption, setSortOption] = useState<SortOption>('none')

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(products.map(product => product.category))
    )
    return uniqueCategories.sort()
  }, [products])

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = filterProducts(
      products,
      searchQuery,
      selectedCategories,
      minPrice,
      maxPrice
    )
    return sortProducts(filtered, sortOption)
  }, [
    products,
    searchQuery,
    selectedCategories,
    minPrice,
    maxPrice,
    sortOption,
  ])

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategories([])
    setMinPrice('')
    setMaxPrice('')
    setSortOption('none')
  }

  const handleRetry = () => {
    window.location.reload()
  }

  if (loading) {
    return <LoadingState />
  }

  if (error) {
    return <ErrorState error={error} onRetry={handleRetry} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-50 border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <MagnifyingGlass className="w-6 h-6 text-white" weight="bold" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                Product Search
              </h1>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full border border-blue-100">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-gray-700">
                {products.length} products
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <FiltersSidebar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            categories={categories}
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinPriceChange={setMinPrice}
            onMaxPriceChange={setMaxPrice}
            products={products}
            onClearFilters={clearFilters}
          />

          <main className="flex-1 min-w-0">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-5 mb-6 border border-white/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-white font-bold text-sm shadow-lg shadow-blue-500/30">
                  {filteredAndSortedProducts.length}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">
                    {filteredAndSortedProducts.length === 1 ? 'product' : 'products'}
                  </span>
                  {filteredAndSortedProducts.length !== products.length && (
                    <span className="text-gray-400 ml-1">
                      of {products.length}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort"
                  className="text-sm font-semibold text-gray-700 whitespace-nowrap"
                >
                  Sort:
                </label>
                <select
                  id="sort"
                  value={sortOption}
                  onChange={e => setSortOption(e.target.value as SortOption)}
                  className="px-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium text-gray-700 min-w-[200px] shadow-sm hover:border-gray-300 transition-all cursor-pointer"
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredAndSortedProducts.length === 0 ? (
              <NoResultsState onClearFilters={clearFilters} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredAndSortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
