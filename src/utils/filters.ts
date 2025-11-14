import type { Product, SortOption } from '../types'

export const filterProducts = (
    products: Product[],
    searchQuery: string,
    selectedCategories: string[],
    minPrice: string,
    maxPrice: string
): Product[] => {
    let filtered = products

    // Search filter
    if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim()
        filtered = filtered.filter(
            product =>
                product.title.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
        )
    }

    // Category filter
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(product =>
            selectedCategories.includes(product.category)
        )
    }

    // Price range filter
    const min = parseFloat(minPrice)
    const max = parseFloat(maxPrice)

    if (!isNaN(min) && min > 0) {
        filtered = filtered.filter(product => product.price >= min)
    }

    if (!isNaN(max) && max > 0) {
        filtered = filtered.filter(product => product.price <= max)
    }

    // Validate price range (min should be less than max)
    if (!isNaN(min) && !isNaN(max) && min > max && min > 0 && max > 0) {
        return []
    }

    return filtered
}

export const sortProducts = (
    products: Product[],
    sortOption: SortOption
): Product[] => {
    if (sortOption === 'none') {
        return products
    }

    const sorted = [...products].sort((a, b) => {
        switch (sortOption) {
            case 'price-asc':
                return a.price - b.price
            case 'price-desc':
                return b.price - a.price
            case 'name-asc':
                return a.title.localeCompare(b.title)
            case 'name-desc':
                return b.title.localeCompare(a.title)
            case 'rating-asc':
                return a.rating.rate - b.rating.rate
            case 'rating-desc':
                return b.rating.rate - a.rating.rate
            default:
                return 0
        }
    })
    return sorted
}

export const getPriceRange = (products: Product[]): { min: number; max: number } => {
    if (products.length === 0) {
        return { min: 0, max: 0 }
    }

    const prices = products.map(p => p.price)
    return {
        min: Math.min(...prices),
        max: Math.max(...prices),
    }
}

