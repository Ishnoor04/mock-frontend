import { MagnifyingGlass, X } from 'phosphor-react'

interface SearchBarProps {
    value: string
    onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className="mb-6">
            <label
                htmlFor="search"
                className="block text-sm font-semibold text-gray-800 mb-3"
            >
                Search Products
            </label>
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MagnifyingGlass
                        className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors"
                        weight="bold"
                    />
                </div>
                <input
                    id="search"
                    type="text"
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    placeholder="Search by name or description..."
                    className="w-full pl-12 pr-11 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-gray-300 text-gray-700 placeholder-gray-400"
                    aria-label="Search products"
                />
                {value && (
                    <button
                        onClick={() => onChange('')}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center group/clear"
                        aria-label="Clear search"
                    >
                        <X
                            className="h-5 w-5 text-gray-400 hover:text-red-500 transition-colors"
                            weight="bold"
                        />
                    </button>
                )}
            </div>
        </div>
    )
}
