import { SmileySad } from 'phosphor-react'

interface NoResultsStateProps {
    onClearFilters: () => void
}

export function NoResultsState({ onClearFilters }: NoResultsStateProps) {
    return (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 p-12 text-center border border-white/50">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 mb-6 border-2 border-gray-300">
                <SmileySad className="h-10 w-10 text-gray-500" weight="fill" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-gray-900 mb-2">
                No products found
            </h3>
            <p className="mt-2 text-gray-600 max-w-sm mx-auto mb-8">
                We couldn't find any products matching your search or filter criteria.
                Try adjusting your filters or search terms.
            </p>
            <button
                onClick={onClearFilters}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-bold transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
                Clear All Filters
            </button>
        </div>
    )
}
