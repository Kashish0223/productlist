'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
    viewMode?: 'grid' | 'list';
}

export default function ProductCard({
    product,
    onAddToCart,
    viewMode = 'grid',
}: ProductCardProps) {
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        onAddToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    if (viewMode === 'list') {
        return (
            <div className="group relative flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-black/10 bg-white p-5 transition-all duration-300 hover:border-black/20 hover:shadow-lg">
                {/* Product Image */}
                <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-xl bg-neutral-50 p-4 flex items-center justify-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 line-clamp-1">
                            {product.title}
                        </h3>

                        <p className="mt-2 text-sm text-neutral-600 line-clamp-2">
                            {product.description}
                        </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-xl font-extrabold text-neutral-950">
                            ${product.price.toFixed(2)}
                        </span>

                        <button
                            type="button"
                            onClick={handleAddToCart}
                            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${added
                                ? 'bg-emerald-600 text-white scale-95'
                                : 'bg-neutral-950 text-white hover:bg-neutral-800 active:scale-95'
                                }`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="8" cy="21" r="1" />
                                <circle cx="19" cy="21" r="1" />
                                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                            </svg>
                            {added ? 'Added!' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="group relative flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-4 transition-all duration-300 hover:border-black/20 hover:shadow-xl">
            <div>
                {/* Product Image */}
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neutral-50 p-6 flex items-center justify-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-full max-h-48 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                </div>

                {/* Title */}
                <h3 className="mt-4 text-sm font-bold text-neutral-900 line-clamp-1 leading-tight">
                    {product.title}
                </h3>

                {/* Description */}
                <p className="mt-1.5 text-xs text-neutral-500 line-clamp-2 h-8 leading-snug">
                    {product.description}
                </p>

                {/* Price */}
                <div className="mt-3 text-base font-extrabold text-neutral-950">
                    ${product.price.toFixed(2)}
                </div>
            </div>

            {/* Add to Cart Button */}
            <button
                type="button"
                onClick={handleAddToCart}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition-all duration-300 ${added
                    ? 'bg-emerald-600 text-white scale-95'
                    : 'bg-neutral-950 text-white hover:bg-neutral-800 active:scale-95'
                    }`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="21" r="1" />
                    <circle cx="19" cy="21" r="1" />
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                </svg>
                {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
        </div>
    );
}
