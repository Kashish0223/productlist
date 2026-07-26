'use client';

import { useState } from 'react';

interface HeaderProps {
    searchQuery?: string;
    onSearchChange?: (value: string) => void;
    productCount?: number;
    cartCount?: number;
}

export default function Header({
    searchQuery = '',
    onSearchChange = () => { },
    productCount = 0,
    cartCount = 0,
}: HeaderProps = {}) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f7f5]/95 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <a
                        href="/"
                        className="text-2xl font-serif font-bold tracking-[0.15em] text-neutral-950 uppercase"
                    >
                        NOVA<span className="text-orange-600">.</span>
                    </a>

                    <nav className="hidden items-center gap-8 md:flex">
                        <a className="nav-link font-medium transition-colors hover:text-orange-600" href="/">
                            Home
                        </a>

                        <a className="nav-link font-medium transition-colors hover:text-orange-600" href="#about">
                            About
                        </a>

                        <div className="group relative">
                            <button className="nav-link flex items-center gap-1 font-medium transition-colors hover:text-orange-600 py-2">
                                Products
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
                            </button>
                            <div className="absolute left-0 top-full hidden w-48 flex-col rounded-2xl border border-black/10 bg-white p-2 shadow-xl group-hover:flex">
                                <a href="#men" className="rounded-xl px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-orange-50 hover:text-orange-600">Men</a>
                                <a href="#women" className="rounded-xl px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-orange-50 hover:text-orange-600">Women</a>
                                <a href="#jewelery" className="rounded-xl px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-orange-50 hover:text-orange-600">Jewelery</a>
                                <a href="#electronics" className="rounded-xl px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-orange-50 hover:text-orange-600">Electronics</a>
                            </div>
                        </div>

                        <a className="nav-link font-medium transition-colors hover:text-orange-600" href="#contact">
                            Contact Us
                        </a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <div className="relative hidden sm:block w-48 lg:w-64">
                            <label htmlFor="product-search" className="sr-only">
                                Search products
                            </label>
                            <input
                                id="product-search"
                                type="search"
                                value={searchQuery}
                                onChange={(event) => onSearchChange(event.target.value)}
                                placeholder="Search..."
                                className="h-10 w-full rounded-full border border-black/10 bg-white px-4 pr-10 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
                            />
                            <button
                                type="button"
                                className="absolute cursor-pointer right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950 text-white transition hover:bg-neutral-800"
                                aria-label="Search"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="m21 21-4.3-4.3" />
                                </svg>
                            </button>
                        </div>

                        <button
                            type="button"
                            className="relative cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:border-black"
                            aria-label="Cart"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="8" cy="21" r="1" />
                                <circle cx="19" cy="21" r="1" />
                                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                            </svg>
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">
                                {cartCount}
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setMenuOpen((current) => !current)}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 md:hidden"
                            aria-label="Toggle navigation menu"
                            aria-expanded={menuOpen}
                        >
                            <span className="text-xl">{menuOpen ? '×' : '☰'}</span>
                        </button>
                    </div>
                </div>



                {menuOpen && (
                    <nav className="border-t border-black/10 py-5 md:hidden">
                        <div className="flex flex-col gap-4 text-base font-medium">
                            <a href="/" onClick={() => setMenuOpen(false)} className="transition-colors hover:text-orange-600">
                                Home
                            </a>

                            <a href="#about" onClick={() => setMenuOpen(false)} className="transition-colors hover:text-orange-600">
                                About
                            </a>

                            <div className="flex flex-col gap-3 pt-2 pb-1">
                                <span className="font-semibold text-neutral-400">Products</span>
                                <div className="ml-4 flex flex-col gap-4 border-l-2 border-black/5 pl-5">
                                    <a href="#men" className="text-neutral-600 transition-colors hover:text-orange-600" onClick={() => setMenuOpen(false)}>Men</a>
                                    <a href="#women" className="text-neutral-600 transition-colors hover:text-orange-600" onClick={() => setMenuOpen(false)}>Women</a>
                                    <a href="#jewelery" className="text-neutral-600 transition-colors hover:text-orange-600" onClick={() => setMenuOpen(false)}>Jewelery</a>
                                    <a href="#electronics" className="text-neutral-600 transition-colors hover:text-orange-600" onClick={() => setMenuOpen(false)}>Electronics</a>
                                </div>
                            </div>

                            <a href="#contact" onClick={() => setMenuOpen(false)} className="transition-colors hover:text-orange-600">
                                Contact Us
                            </a>

                            <div className="mt-2 relative sm:hidden">
                                <label htmlFor="product-search-mobile" className="sr-only">
                                    Search products
                                </label>
                                <input
                                    id="product-search-mobile"
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) => onSearchChange(event.target.value)}
                                    placeholder="Search..."
                                    className="h-12 w-full rounded-full border border-black/10 bg-white px-5 pr-12 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900"
                                />
                                <button
                                    type="button"
                                    className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950 text-white transition hover:bg-neutral-800"
                                    aria-label="Search"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="11" cy="11" r="8" />
                                        <path d="m21 21-4.3-4.3" />
                                    </svg>
                                </button>
                            </div>

                            <button
                                type="button"
                                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="8" cy="21" r="1" />
                                    <circle cx="19" cy="21" r="1" />
                                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                                </svg>
                                Cart · {cartCount}
                            </button>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}