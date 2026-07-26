'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
    viewMode?: 'grid' | 'list';
}

export default function ProductCard({
    product,
    viewMode = 'grid',
}: ProductCardProps) {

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
                <h3 className="mt-4 text-md font-bold text-black-600 line-clamp-1 leading-tight">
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
        </div>
    );
}
