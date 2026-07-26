'use client';

import { useState, useEffect, useMemo } from 'react';
import { Product, FilterState, SortOption } from './types';
import SidebarFilters from './components/SidebarFilters';
import ProductGrid from './components/ProductGrid';
import Header from './components/Header';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Initial Filters
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    maxPrice: 1000,
    minRating: 0,
    searchQuery: '',
  });

  // Fetch Products Function
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('https://fakestoreapi.com/products');

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data: Product[] = await res.json();
      setProducts(data);

      // Dynamically set max price from fetched products
      if (data.length > 0) {
        const maxP = Math.ceil(Math.max(...data.map((p) => p.price)));
        setFilters((prev) => ({ ...prev, maxPrice: maxP }));
      }
    } catch (err: any) {
      console.error('FakeStore API fetch failed:', err);
      setError('Failed to fetch product data from API.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Calculate maximum price among loaded products
  const maxPossiblePrice = useMemo(() => {
    if (products.length === 0) return 1000;
    return Math.ceil(Math.max(...products.map((p) => p.price)));
  }, [products]);

  // Calculate category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      const cat = p.category.toLowerCase();
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Category Filter
    if (filters.category !== 'all') {
      result = result.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // 2. Search Query Filter
    if (filters.searchQuery.trim() !== '') {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // 3. Price Filter
    result = result.filter((p) => p.price <= filters.maxPrice);

    // 4. Rating Filter
    if (filters.minRating > 0) {
      result = result.filter((p) => p.rating.rate >= filters.minRating);
    }

    // 5. Sorting
    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating-desc') {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [products, filters, sortOption]);

  const handleFilterChange = (updated: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'all',
      maxPrice: maxPossiblePrice,
      minRating: 0,
      searchQuery: '',
    });
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <div className="min-h-screen bg-[#fafaf9]">
      {/* Embedded Header with search & cart state */}
      <Header
        searchQuery={filters.searchQuery}
        onSearchChange={(q) => handleFilterChange({ searchQuery: q })}
        productCount={filteredProducts.length}
        cartCount={cart.length}
      />

      <main className="mx-auto max-w-8xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search Bar for Main View if header search is hidden */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="search"
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange({ searchQuery: e.target.value })}
              placeholder="Search products by title, category, or description..."
              className="h-14 w-full rounded-2xl border border-black/10 bg-white px-6 pr-14 text-sm font-medium text-neutral-900 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-2 focus:ring-neutral-950/5"
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-neutral-950 text-white transition hover:bg-neutral-800"
              aria-label="Search"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Filter Toggle Button */}
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2.5 text-xs font-bold text-neutral-900 shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            Filters & Categories
          </button>
          <span className="text-xs font-medium text-neutral-500">
            {filteredProducts.length} items
          </span>
        </div>

        {/* Content Layout */}
        <div className="flex gap-8 items-start">
          {/* Desktop Sidebar */}
          <div className="hidden w-72 shrink-0 lg:block sticky top-24">
            <SidebarFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              categoryCounts={categoryCounts}
              maxPossiblePrice={maxPossiblePrice}
              totalProductsCount={products.length}
            />
          </div>

          {/* Product Grid */}
          <ProductGrid
            products={filteredProducts}
            loading={loading}
            error={error}
            sortOption={sortOption}
            onSortChange={setSortOption}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onAddToCart={handleAddToCart}
            onRetryFetch={fetchProducts}
            onClearFilters={handleClearFilters}
          />
        </div>
      </main>

      {/* Mobile Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm lg:hidden">
          <div className="relative ml-auto h-full w-full max-w-xs overflow-y-auto bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-6">
              <h2 className="text-base font-bold text-neutral-900">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-neutral-500"
              >
                ✕
              </button>
            </div>
            <SidebarFilters
              filters={filters}
              onFilterChange={(updated) => {
                handleFilterChange(updated);
              }}
              onClearFilters={() => {
                handleClearFilters();
                setMobileFilterOpen(false);
              }}
              categoryCounts={categoryCounts}
              maxPossiblePrice={maxPossiblePrice}
              totalProductsCount={products.length}
            />
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full rounded-xl bg-neutral-950 py-3 text-xs font-bold text-white"
            >
              Apply & View ({filteredProducts.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
