'use client';

import { FilterState } from '../types';

interface SidebarFiltersProps {
    filters: FilterState;
    onFilterChange: (updated: Partial<FilterState>) => void;
    onClearFilters: () => void;
    categoryCounts: Record<string, number>;
    maxPossiblePrice: number;
    totalProductsCount: number;
}

export default function SidebarFilters({
    filters,
    onFilterChange,
    onClearFilters,
    categoryCounts,
    maxPossiblePrice,
    totalProductsCount,
}: SidebarFiltersProps) {
    const categories = [
        { id: 'all', label: 'All Products', count: totalProductsCount },
        { id: "men's clothing", label: "Men's Clothing", count: categoryCounts["men's clothing"] || 0 },
        { id: "women's clothing", label: "Women's Clothing", count: categoryCounts["women's clothing"] || 0 },
        { id: 'jewelery', label: 'Jewelery', count: categoryCounts['jewelery'] || 0 },
        { id: 'electronics', label: 'Electronics', count: categoryCounts['electronics'] || 0 },
    ];

    const ratings = [
        { value: 4, label: '4 & up' },
        { value: 3, label: '3 & up' },
        { value: 2, label: '2 & up' },
        { value: 1, label: '1 & up' },
    ];

    return (
        <aside className="w-full rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            {/* CATEGORIES */}
            <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                    Categories
                </h3>

                <div className="mt-4 space-y-1">
                    {categories.map((cat) => {
                        const isActive = filters.category === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => onFilterChange({ category: cat.id })}
                                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${isActive
                                    ? 'bg-neutral-100 text-neutral-950 font-bold border-l-4 border-orange-600 pl-2.5'
                                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                                    }`}
                            >
                                <span className="capitalize">{cat.label}</span>
                                <span
                                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${isActive
                                        ? 'bg-neutral-200 text-neutral-900'
                                        : 'bg-neutral-100 text-neutral-500'
                                        }`}
                                >
                                    {cat.count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <hr className="my-6 border-black/10" />

            {/* PRICE RANGE */}
            <div>
                <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                        Price Range
                    </h3>
                    <span className="text-xs font-bold text-orange-600">
                        Max: ${filters.maxPrice}
                    </span>
                </div>

                <div className="mt-4">
                    <input
                        type="range"
                        min="0"
                        max={maxPossiblePrice > 0 ? maxPossiblePrice : 1000}
                        step="5"
                        value={filters.maxPrice}
                        onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
                        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-neutral-200 accent-orange-600"
                    />
                    <div className="mt-2 flex items-center justify-between text-xs font-medium text-neutral-500">
                        <span>$0</span>
                        <span>${maxPossiblePrice}</span>
                    </div>
                </div>
            </div>

            <hr className="my-6 border-black/10" />

            {/* RATING */}
            <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                    Rating
                </h3>

                <div className="mt-4 space-y-2">
                    {ratings.map((r) => {
                        const isSelected = filters.minRating === r.value;
                        return (
                            <button
                                key={r.value}
                                type="button"
                                onClick={() =>
                                    onFilterChange({
                                        minRating: isSelected ? 0 : r.value,
                                    })
                                }
                                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm transition-all ${isSelected
                                    ? 'bg-orange-50 text-orange-950 font-bold border border-orange-200'
                                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                                    }`}
                            >
                                <div className="flex items-center gap-2">
                                    <div className="flex text-amber-500">
                                        {'★'.repeat(r.value)}
                                        <span className="text-neutral-300">
                                            {'★'.repeat(5 - r.value)}
                                        </span>
                                    </div>
                                    <span className="text-xs text-neutral-600">& up</span>
                                </div>

                                {isSelected && (
                                    <span className="text-xs font-bold text-orange-600">✓</span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* CLEAR FILTERS */}
            <div className="mt-8">
                <button
                    type="button"
                    onClick={onClearFilters}
                    className="w-full cursor-pointer rounded-xl bg-neutral-950 py-3 text-xs font-bold text-white transition hover:bg-neutral-800 active:scale-98"
                >
                    Clear Filters
                </button>
            </div>
        </aside>
    );
}
