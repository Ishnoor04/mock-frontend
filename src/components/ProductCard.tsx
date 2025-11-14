import { Star } from 'phosphor-react'
import type { Product } from '../types'

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="group bg-white rounded-2xl shadow-lg shadow-gray-200/50 overflow-hidden hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-300 flex flex-col border border-gray-100 hover:border-blue-200 hover:-translate-y-1">
            {/* Image Container */}
            <div className="aspect-square bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center p-6 group-hover:from-blue-50 group-hover:via-indigo-50 group-hover:to-purple-50 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain relative z-10 group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                />
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 min-h-14 group-hover:text-blue-600 transition-colors">
                    {product.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-1 leading-relaxed">
                    {product.description}
                </p>

                {/* Price and Rating */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <div>
                        <span className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            ${product.price.toFixed(2)}
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-full border border-yellow-200">
                        <Star className="w-4 h-4 text-yellow-500" weight="fill" />
                        <span className="font-bold text-gray-800 text-sm">{product.rating.rate}</span>
                        <span className="text-gray-400 text-xs">
                            ({product.rating.count})
                        </span>
                    </div>
                </div>

                {/* Category Badge */}
                <div className="mt-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 border border-gray-200 capitalize">
                        {product.category.replace(/\//g, ' & ')}
                    </span>
                </div>
            </div>
        </div>
    )
}
