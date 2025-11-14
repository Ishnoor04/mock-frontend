import { WarningCircle } from 'phosphor-react'

interface PriceFilterProps {
    minPrice: string
    maxPrice: string
    onMinPriceChange: (value: string) => void
    onMaxPriceChange: (value: string) => void
    priceRange: { min: number; max: number }
}

export function PriceFilter({
    minPrice,
    maxPrice,
    onMinPriceChange,
    onMaxPriceChange,
    priceRange,
}: PriceFilterProps) {
    const min = parseFloat(minPrice)
    const max = parseFloat(maxPrice)
    const hasInvalidRange =
        !isNaN(min) &&
        !isNaN(max) &&
        min > max &&
        min > 0 &&
        max > 0

    return (
        <div>
            <label className="block text-sm font-semibold text-gray-800 mb-4">
                Price Range
            </label>
            <div className="space-y-4">
                <div>
                    <label
                        htmlFor="minPrice"
                        className="block text-xs font-medium text-gray-600 mb-2"
                    >
                        Min Price ($)
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                        <input
                            id="minPrice"
                            type="number"
                            value={minPrice}
                            onChange={e => onMinPriceChange(e.target.value)}
                            placeholder={priceRange.min.toFixed(2)}
                            min="0"
                            step="0.01"
                            className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm ${hasInvalidRange
                                ? 'border-red-300 bg-red-50 focus:ring-red-500'
                                : 'border-gray-200 bg-white hover:border-gray-300 focus:border-blue-500'
                                }`}
                            aria-label="Minimum price"
                        />
                    </div>
                </div>
                <div>
                    <label
                        htmlFor="maxPrice"
                        className="block text-xs font-medium text-gray-600 mb-2"
                    >
                        Max Price ($)
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                        <input
                            id="maxPrice"
                            type="number"
                            value={maxPrice}
                            onChange={e => onMaxPriceChange(e.target.value)}
                            placeholder={priceRange.max.toFixed(2)}
                            min="0"
                            step="0.01"
                            className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm ${hasInvalidRange
                                ? 'border-red-300 bg-red-50 focus:ring-red-500'
                                : 'border-gray-200 bg-white hover:border-gray-300 focus:border-blue-500'
                                }`}
                            aria-label="Maximum price"
                        />
                    </div>
                </div>
                {hasInvalidRange && (
                    <div className="flex items-start gap-2 p-3 bg-red-50 border-2 border-red-200 rounded-xl">
                        <WarningCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" weight="fill" />
                        <p className="text-xs font-medium text-red-700">
                            Min price must be less than max price
                        </p>
                    </div>
                )}
                {(minPrice || maxPrice) && !hasInvalidRange && (
                    <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-100 rounded-xl">
                        <div className="text-xs font-semibold text-gray-600 mb-1">Selected Range</div>
                        <div className="text-sm font-bold text-blue-700">
                            ${minPrice || priceRange.min.toFixed(2)} - ${maxPrice || priceRange.max.toFixed(2)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
