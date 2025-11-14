import { useState, useEffect } from 'react'
import type { Product } from '../types'
import { API_URL } from '../utils/constants'

export function useProducts() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
                setError(null)
                const response = await fetch(API_URL)

                if (!response.ok) {
                    throw new Error(`Failed to fetch products: ${response.statusText}`)
                }

                const data = await response.json()
                setProducts(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred while fetching products')
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    return { products, loading, error }
}

