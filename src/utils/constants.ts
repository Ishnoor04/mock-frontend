export const API_URL = 'https://fakestoreapi.com/products'

export const SORT_OPTIONS = [
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-asc', label: 'Rating: Low to High' },
    { value: 'rating-desc', label: 'Rating: High to Low' },
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
    { value: 'none', label: 'None' },
] as const
