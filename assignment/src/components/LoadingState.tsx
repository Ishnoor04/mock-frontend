import { Spinner } from 'phosphor-react'

export function LoadingState() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <div className="text-center">
                <div className="relative">
                    <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-200 border-t-blue-600 mx-auto shadow-lg"></div>
                    <Spinner className="absolute inset-0 m-auto w-10 h-10 text-blue-600" weight="bold" />
                </div>
                <p className="mt-8 text-gray-700 text-xl font-bold">Loading products...</p>
                <p className="mt-2 text-gray-500 text-sm">Please wait while we fetch the latest products</p>
            </div>
        </div>
    )
}
