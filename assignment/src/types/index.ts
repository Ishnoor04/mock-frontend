export interface Product {
    id: number
    title: string
    price: number
    description: string
    category: string
    image: string
    rating: {
        rate: number
        count: number
    }
}

export type SortOption = 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'rating-asc' | 'rating-desc' | 'none'

export interface FilterState {
    searchQuery: string
    selectedCategories: string[]
    minPrice: string
    maxPrice: string
    sortOption: SortOption
}

