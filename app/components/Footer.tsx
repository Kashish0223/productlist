export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-950 text-white">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
                <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.5fr_1fr_1fr]">
                    <div>
                        <a
                            href="/"
                            className="text-3xl font-serif font-bold tracking-[0.15em] uppercase"
                        >
                            NOVA<span className="text-orange-500">.</span>
                        </a>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
                            Everyday essentials, fashion pieces and technology products
                            selected for modern living.
                        </p>

                        <form className="mt-8 flex max-w-sm gap-2">
                            <label htmlFor="newsletter-email" className="sr-only">
                                Email address
                            </label>

                            <input
                                id="newsletter-email"
                                type="email"
                                placeholder="Email address"
                                className="h-11 min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/60"
                            />

                            <button
                                type="submit"
                                className="h-11 cursor-pointer rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:bg-orange-500"
                            >
                                Join
                            </button>
                        </form>

                        <div className="mt-8 flex gap-5">
                            <a href="#" aria-label="Instagram" className="text-white/55 transition hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                            <a href="#" aria-label="LinkedIn" className="text-white/55 transition hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                    <rect x="2" y="9" width="4" height="12"></rect>
                                    <circle cx="4" cy="4" r="2"></circle>
                                </svg>
                            </a>
                            <a href="#" aria-label="GitHub" className="text-white/55 transition hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                                </svg>
                            </a>
                        </div>
                    </div>

                    <FooterColumn
                        title="Shop"
                        links={['All Products', 'Men', 'Women', 'Jewelery', 'Electronics']}
                    />

                    <FooterColumn
                        title="Support"
                        links={['Contact', 'Shipping', 'Returns', 'FAQ']}
                    />
                </div>

                <div className="flex flex-col gap-4 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {currentYear} Nova Store. All rights reserved.</p>

                    <div className="flex gap-5">
                        <a href="#" className="transition hover:text-white">
                            Privacy
                        </a>

                        <a href="#" className="transition hover:text-white">
                            Terms
                        </a>

                        <a href="#" className="transition hover:text-white">
                            Cookies
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

interface FooterColumnProps {
    title: string;
    links: string[];
}

function FooterColumn({ title, links }: FooterColumnProps) {
    return (
        <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                {title}
            </h3>

            <ul className="mt-5 space-y-3">
                {links.map((link) => (
                    <li key={link}>
                        <a
                            href="#"
                            className="text-sm text-white/75 transition hover:text-white"
                        >
                            {link}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}