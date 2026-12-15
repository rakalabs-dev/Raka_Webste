'use client';

import Image from "next/image";
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MobileMenu from './MobileMenu';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/contact', label: 'Contact' },
];

const isActivePath = (pathname: string, href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showNavbar, setShowNavbar] = useState(true);
    const [scrolled, setScrolled] = useState(false);

    const pathname = usePathname();
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Always show near the top; hide when scrolling down, show when scrolling up
            if (currentScrollY < 50) {
                setShowNavbar(true);
            } else if (currentScrollY > lastScrollY.current) {
                setShowNavbar(false);
            } else {
                setShowNavbar(true);
            }

            setScrolled(currentScrollY > 10);
            lastScrollY.current = currentScrollY;
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Spacer: keeps page content below the fixed bar and paints the area behind it black */}
            <div className="h-[88px] bg-black" aria-hidden="true" />

            {/* Mobile menu backdrop (outside the header so it covers the whole screen) */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-hidden="true"
                />
            )}

            <header
                className={`fixed inset-x-0 top-3 z-50 px-4 [font-family:var(--font-body,ui-sans-serif,system-ui,sans-serif)] transition-transform duration-300 ease-in-out sm:px-6 lg:px-8
                ${showNavbar || isMobileMenuOpen ? "translate-y-0" : "-translate-y-28"}`}
            >
                <nav
                    aria-label="Main"
                    className={`mx-auto max-w-7xl rounded-2xl border transition-colors duration-300 2xl:max-w-[1440px]
                    ${scrolled
                        ? "border-white/15 bg-gray-950/85 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                        : "border-white/10 bg-gray-950/60 backdrop-blur-md"}`}
                >
                    <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-5">
                        {/* Logo */}
                        <Link
                            href="/"
                            aria-label="RAKA VOLT home"
                            className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
                        >
                            <Image
                                src="/pictures/HomePage/voltlogo.png"
                                alt="RAKA VOLT"
                                width={160}
                                height={50}
                                priority
                                className="h-12 w-auto object-contain transition hover:opacity-80"
                            />
                        </Link>

                        {/* Desktop links */}
                        <ul className="hidden items-center gap-1 rounded-xl border border-white/5 bg-white/[0.03] p-1 md:flex">
                            {navLinks.map((link) => {
                                const active = isActivePath(pathname, link.href);
                                return (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            aria-current={active ? 'page' : undefined}
                                            className={`block rounded-lg px-3.5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 lg:px-4
                                            ${active
                                                ? 'bg-blue-500/15 text-white'
                                                : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* CTA */}
                        <Link
                            href="/contact"
                            className="hidden items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 md:inline-flex"
                        >
                            Contact Us <span aria-hidden="true">→</span>
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            type="button"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white transition hover:border-blue-500/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 md:hidden"
                            onClick={() => setIsMobileMenuOpen((o) => !o)}
                            aria-expanded={isMobileMenuOpen}
                            aria-controls="mobile-menu"
                            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
                                {isMobileMenuOpen ? (
                                    <path d="M6 18 18 6M6 6l12 12" />
                                ) : (
                                    <path d="M4 7h16M4 12h16M4 17h16" />
                                )}
                            </svg>
                        </button>
                    </div>

                    <MobileMenu
                        isOpen={isMobileMenuOpen}
                        onClose={() => setIsMobileMenuOpen(false)}
                        navLinks={navLinks}
                        isActive={(href) => isActivePath(pathname, href)}
                    />
                </nav>
            </header>
        </>
    );
};

export default Navbar;
