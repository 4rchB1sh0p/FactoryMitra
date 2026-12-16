'use client';
import Link from 'next/link';
import { ArrowUpRight, Factory, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const onApp = usePathname() === '/app';
  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">
              <Factory size={21} />
            </span>
            <span className="brand-name">
              <span>
                Factory<span className="brand-accent">Mitra</span>
              </span>
              <small>MAINTENANCE FOR MSMEs</small>
            </span>
          </Link>
          <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            <Link href="/features" onClick={() => setOpen(false)}>
              Platform
            </Link>
            <Link href="/docs" onClick={() => setOpen(false)}>
              Documentation
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>
          </nav>
          <div className="nav-actions">
            <span className="nav-status">
              <i /> DEMO ENVIRONMENT
            </span>
            <ThemeToggle />
            <Link href="/app" className="button dark desktop-cta">
              Open workspace <ArrowUpRight size={17} />
            </Link>
            <button
              className="icon-button menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <Link href={onApp ? '/contact' : '/app'} className="mobile-sticky-cta">
        {onApp ? 'Book a free 30-day pilot' : 'Open live demo workspace'} <ArrowUpRight size={18} />
      </Link>
    </>
  );
}
