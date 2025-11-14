interface CategoryFilterProps {
    categories: string[]
    selectedCategories: string[]
    onToggle: (category: string) => void
}

export function CategoryFilter({
    categories,
    selectedCategories,
    onToggle,
}: CategoryFilterProps) {
    const hasSelection = selectedCategories.length > 0

    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-semibold text-gray-800">
                    Categories
                </label>
                {hasSelection && (
                    <span className="px-2.5 py-1 text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-md shadow-blue-500/30">
                        {selectedCategories.length}
                    </span>
                )}
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {categories.map(category => {
                    const isSelected = selectedCategories.includes(category)
                    return (
                        <label
                            key={category}
                            className={`flex items-center space-x-3 cursor-pointer p-3 rounded-xl transition-all duration-200 ${isSelected
                                ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 shadow-sm'
                                : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100 hover:border-gray-200'
                                }`}
                        >
                            <div className="relative">
                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => onToggle(category)}
                                    className="size-3 text-blue-600 border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer transition-all"
                                />
                            </div>
                            <span className={`text-sm font-medium capitalize flex-1 ${isSelected ? 'text-gray-900' : 'text-gray-700'
                                }`}>
                                {category}
                            </span>
                        </label>
                    )
                })}
            </div>
        </div>
    )
}
