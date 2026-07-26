export interface Rating {
    rate: number;
    count: number;
}

export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: Rating;
}

export interface FilterState {
    category: string; // 'all' or specific category
    maxPrice: number;
    minRating: number; // 0, 1, 2, 3 , 4
    searchQuery: string;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating-desc';
