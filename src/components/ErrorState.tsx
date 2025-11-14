import { WarningCircle } from 'phosphor-react'

interface ErrorStateProps {
    error: string
    onRetry: () => void
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-4">
            <div className="text-center max-w-md bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/50">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-red-100 to-pink-100 mb-6 border-2 border-red-200">
                    <WarningCircle className="h-8 w-8 text-red-600" weight="fill" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Something went wrong
                </h2>
                <p className="text-red-600 mb-8 font-medium">{error}</p>
                <button
                    onClick={onRetry}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-bold transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5"
                >
                    Try Again
                </button>
            </div>
        </div>
    )
}
