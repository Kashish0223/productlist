'use client';

import { Product, SortOption } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
    products: Product[];
    loading: boolean;
    error: string | null;
    sortOption: SortOption;
    onSortChange: (sort: SortOption) => void;
    viewMode: 'grid' | 'list';
    onViewModeChange: (mode: 'grid' | 'list') => void;
    onAddToCart: (product: Product) => void;
    onRetryFetch: () => void;
    onClearFilters: () => void;
}

export default function ProductGrid({
    products,
    loading,
    error,
    sortOption,
    onSortChange,
    viewMode,
    onViewModeChange,
    onAddToCart,
    onRetryFetch,
    onClearFilters,
}: ProductGridProps) {
    return (
        <div className="flex-1 space-y-6">
            {/* Top Toolbar */}
            <div className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between shadow-sm">
                <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-neutral-900">
                        {loading ? 'Loading products...' : `${products.length} products found`}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    {/* Sort Dropdown */}
                    <div className="flex items-center gap-2">
                        <label htmlFor="sort-select" className="text-xs font-semibold text-neutral-500 hidden sm:inline">
                            Sort by:
                        </label>
                        <select
                            id="sort-select"
                            value={sortOption}
                            onChange={(e) => onSortChange(e.target.value as SortOption)}
                            className="h-10 rounded-xl border border-black/10 bg-white px-3 text-xs font-semibold text-neutral-900 outline-none transition focus:border-black"
                        >
                            <option value="newest">Featured / Default</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="rating-desc">Top Rated</option>
                        </select>
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center rounded-xl border border-black/10 p-1">
                        <button
                            type="button"
                            onClick={() => onViewModeChange('grid')}
                            className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm transition ${viewMode === 'grid'
                                    ? 'bg-neutral-950 text-white shadow-sm'
                                    : 'text-neutral-500 hover:text-neutral-900'
                                }`}
                            aria-label="Grid view"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="7" height="7" x="3" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="14" rx="1" />
                                <rect width="7" height="7" x="3" y="14" rx="1" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => onViewModeChange('list')}
                            className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm transition ${viewMode === 'list'
                                    ? 'bg-neutral-950 text-white shadow-sm'
                                    : 'text-neutral-500 hover:text-neutral-900'
                                }`}
                            aria-label="List view"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="8" x2="21" y1="6" y2="6" />
                                <line x1="8" x2="21" y1="12" y2="12" />
                                <line x1="8" x2="21" y1="18" y2="18" />
                                <line x1="3" x2="3.01" y1="6" y2="6" />
                                <line x1="3" x2="3.01" y1="12" y2="12" />
                                <line x1="3" x2="3.01" y1="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Error Banner */}
            {error && (
                <div className="flex items-center justify-between rounded-2xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
                    <div>
                        <span className="font-bold">Notice:</span> {error}
                    </div>
                    <button
                        type="button"
                        onClick={onRetryFetch}
                        className="rounded-lg bg-red-600 px-3 py-1.5 font-semibold text-white transition hover:bg-red-700"
                    >
                        Retry Fetch
                    </button>
                </div>
            )}

            {/* Loading Skeleton */}
            {loading ? (
                <div
                    className={
                        viewMode === 'grid'
                            ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                            : 'flex flex-col gap-4'
                    }
                >
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse rounded-2xl border border-black/10 bg-white p-4 space-y-4"
                        >
                            <div className="aspect-square w-full rounded-xl bg-neutral-200" />
                            <div className="h-4 w-1/3 rounded bg-neutral-200" />
                            <div className="h-4 w-3/4 rounded bg-neutral-200" />
                            <div className="h-6 w-1/2 rounded bg-neutral-200" />
                            <div className="h-10 w-full rounded-full bg-neutral-200" />
                        </div>
                    ))}
                </div>
            ) : products.length === 0 ? (
                /* Empty State */
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/20 bg-white p-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                            <path d="M8 11h6" />
                        </svg>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-neutral-900">No products found</h3>
                    <p className="mt-1 text-xs text-neutral-500 max-w-sm">
                        We couldn't find any products matching your current filter criteria or search query.
                    </p>
                    <button
                        type="button"
                        onClick={onClearFilters}
                        className="mt-6 rounded-full bg-neutral-950 px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
                    >
                        Reset All Filters
                    </button>
                </div>
            ) : (
                /* Product Grid / List */
                <div
                    className={
                        viewMode === 'grid'
                            ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                            : 'flex flex-col gap-4'
                    }
                >
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                            viewMode={viewMode}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
