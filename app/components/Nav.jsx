'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/dashboard', label: 'City Dashboard' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dark-950/80 backdrop-blur-2xl border-b border-white/[0.06] shadow-lg'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="section-container flex items-center justify-between h-18 py-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label="UrbanPulse home"
        >
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-dark-950"
              fill="currentColor"
            >
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L20 8.5v7l-8 4-8-4v-7l8-4.32z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <span className="font-heading font-bold text-xl text-white group-hover:text-secondary transition-colors duration-300">
            Urban<span className="text-accent">Pulse</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
                  ${
                    pathname === link.href
                      ? 'text-secondary bg-secondary/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-secondary rounded-full" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link href="/contact" className="btn-primary text-sm !px-6 !py-2.5">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg
            text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <div className="relative w-5 h-4">
            <span
              className={`absolute left-0 block w-5 h-0.5 bg-current transform transition-all duration-300 ${
                isOpen ? 'top-2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-2 block w-5 h-0.5 bg-current transition-opacity duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 block w-5 h-0.5 bg-current transform transition-all duration-300 ${
                isOpen ? 'top-2 -rotate-45' : 'top-4'
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 top-[72px] z-40 transition-all duration-300 ${
          isOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-dark-950/90 backdrop-blur-xl transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />

        {/* Menu Content */}
        <div
          className={`relative bg-dark-900/95 backdrop-blur-2xl border-b border-white/[0.06]
            transform transition-all duration-300 ${
              isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}
        >
          <nav className="section-container py-6" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <li
                  key={link.href}
                  style={{ animationDelay: `${i * 0.05}s` }}
                  className={isOpen ? 'animate-fade-in-up' : ''}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200
                      ${
                        pathname === link.href
                          ? 'text-secondary bg-secondary/10'
                          : 'text-gray-300 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-white/[0.06]">
              <Link href="/contact" className="btn-primary w-full text-center">
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
