import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Collections' },
  { to: '/shop?category=Women', label: 'Women' },
  { to: '/shop?category=Men', label: 'Men' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, setCartOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-ivory/95 backdrop-blur border-b border-sand shadow-[0_1px_20px_rgba(22,19,15,0.05)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        {/* Left: mobile menu + desktop nav */}
        <div className="flex flex-1 items-center gap-8">
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
          <nav className="hidden lg:flex gap-7" aria-label="Primary">
            {links.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  `link-underline text-[11px] uppercase tracking-widest2 transition-colors ${
                    isActive && l.to === '/' ? 'active text-ink' : 'text-charcoal hover:text-ink'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Center: logo */}
        <Link to="/" className="font-serif text-2xl md:text-3xl tracking-[0.28em] font-medium" aria-label="ÉLORA home">
          ÉLORA
        </Link>

        {/* Right: icons */}
        <div className="flex flex-1 items-center justify-end gap-1 md:gap-2">
          <button className="p-2" aria-label="Search" onClick={() => setSearchOpen((v) => !v)}>
            <Search size={19} strokeWidth={1.5} />
          </button>
          <Link to="/account" className="hidden sm:block p-2" aria-label="Account">
            <User size={19} strokeWidth={1.5} />
          </Link>
          <button className="relative p-2" aria-label={`Shopping bag, ${cartCount} items`} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={19} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-champagne text-[10px] font-medium text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="fade-enter border-t border-sand bg-ivory px-5 py-4 md:px-10">
          <div className="mx-auto max-w-3xl">
            <label htmlFor="nav-search" className="sr-only">Search ÉLORA</label>
            <input
              id="nav-search"
              type="search"
              placeholder="Search silk, coats, cashmere…"
              className="w-full border-b border-charcoal bg-transparent py-2 font-serif text-lg italic outline-none placeholder:text-stone"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  window.location.hash = `#/shop?q=${encodeURIComponent(e.target.value)}`;
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="fade-enter border-t border-sand bg-ivory lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col px-6 py-6">
            {links.map((l, i) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  className="block border-b border-sand/70 py-4 font-serif text-2xl"
                  style={{ animation: `heroUp 0.5s ${i * 0.06}s cubic-bezier(0.22,1,0.36,1) both` }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/account" className="block py-4 text-[11px] uppercase tracking-widest2 text-stone">Account</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}