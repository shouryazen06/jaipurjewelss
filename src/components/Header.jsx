import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { GEMSTONE_CATALOG } from '../data/gems';

export function Header() {
  const { wishlist, setWishlistOpen } = useWishlist();
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const searchResults = searchQuery.trim()
    ? GEMSTONE_CATALOG.filter(
        (g) =>
          g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.shape.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/gemstones?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  const navLinkClass = ({ isActive }) =>
    `text-[12px] font-medium uppercase tracking-[0.09em] transition-colors duration-150 ${
      isActive ? 'text-[#31a3a3]' : 'text-[#111111] hover:text-[#31a3a3]'
    }`;

  return (
    <>
      {/* Sticky Main Header + Navigation Strip */}
      <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
        {/* Main Brand Header */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* Left: Mobile Menu Trigger / Desktop Spacer */}
          <div className="flex w-16 items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="btn-tactile cursor-pointer p-1.5 text-[#111111] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Center: Minimalist Wordmark */}
          <Link to="/" className="flex flex-col items-center text-center group">
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#31a3a3"
                strokeWidth="1.4"
                className="h-5 w-5 transition-transform duration-300 group-hover:scale-105"
              >
                <polygon points="12,2 21,9 12,22 3,9" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <polyline points="8,9 12,2 16,9 12,22" />
              </svg>
              <span className="font-editorial text-[24px] font-semibold tracking-[0.18em] text-[#111111] sm:text-[28px]">
                JAIPUR JEWELS
              </span>
            </div>
            <span className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#666666]">
              Moissanite &amp; Cubic Zirconia
            </span>
          </Link>

          {/* Right: Search & Wishlist */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="btn-tactile flex cursor-pointer flex-col items-center gap-0.5 text-[#111111] hover:text-[#31a3a3]"
              aria-label="Search gemstones"
            >
              <Search className="h-4 w-4" />
              <span className="hidden text-[9px] font-medium uppercase tracking-[0.1em] sm:block">
                Search
              </span>
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="btn-tactile relative flex cursor-pointer flex-col items-center gap-0.5 text-[#111111] hover:text-[#31a3a3]"
              aria-label="Open inquiry wishlist"
            >
              <Heart className="h-4 w-4" />
              <span className="hidden text-[9px] font-medium uppercase tracking-[0.1em] sm:block">
                Wishlist
              </span>
              {wishlist.length > 0 && (
                <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#31a3a3] px-1 text-[9px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Tier 4: Light Gray Navigation Strip (4 Core Pages + Gemstones Mega-Menu) */}
        <nav
          aria-label="Primary Navigation"
          className="relative hidden border-t border-neutral-100 bg-[#f5f5f5] md:block"
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-10 px-6 py-3">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
            >
              <NavLink
                to="/gemstones"
                className={({ isActive }) =>
                  `flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.09em] transition-colors duration-150 ${
                    isActive || megaOpen ? 'text-[#31a3a3]' : 'text-[#111111] hover:text-[#31a3a3]'
                  }`
                }
              >
                <span>Gemstones</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </NavLink>
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </div>

          {/* 5-Column Mega-Menu for Gemstones */}
          {megaOpen && (
            <div className="animate-dropdown-enter absolute left-0 right-0 top-full z-40 border-b border-neutral-200 bg-white shadow-lg">
              <div className="mx-auto grid max-w-6xl grid-cols-5 gap-8 px-6 py-8">
                <div>
                  <h4 className="mb-3 border-b border-neutral-100 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#31a3a3]">
                    Moissanite Colors
                  </h4>
                  <ul className="space-y-2 text-[12px] text-[#444444]">
                    {['D-Colorless', 'Paraiba Teal', 'Emerald Green', 'Champagne', 'Canary Yellow', 'Jet Black'].map(
                      (c) => (
                        <li key={c}>
                          <Link
                            to={`/gemstones?category=Moissanite&color=${encodeURIComponent(c)}`}
                            onClick={() => setMegaOpen(false)}
                            className="transition-colors hover:text-[#31a3a3]"
                          >
                            {c} Moissanite
                          </Link>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 border-b border-neutral-100 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#31a3a3]">
                    Cubic Zirconia (5A)
                  </h4>
                  <ul className="space-y-2 text-[12px] text-[#444444]">
                    {['D-Colorless', 'Ruby Red', 'Royal Blue', 'Emerald Green', 'Blush Pink', 'Amethyst Purple'].map(
                      (c) => (
                        <li key={c}>
                          <Link
                            to={`/gemstones?category=Cubic+Zirconia&color=${encodeURIComponent(c)}`}
                            onClick={() => setMegaOpen(false)}
                            className="transition-colors hover:text-[#31a3a3]"
                          >
                            {c} CZ
                          </Link>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 border-b border-neutral-100 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111111]">
                    Precision Shapes
                  </h4>
                  <ul className="space-y-2 text-[12px] text-[#444444]">
                    {['Round', 'Oval', 'Emerald', 'Cushion', 'Pear'].map((s) => (
                      <li key={s}>
                        <Link
                          to={`/gemstones?shape=${encodeURIComponent(s)}`}
                          onClick={() => setMegaOpen(false)}
                          className="transition-colors hover:text-[#31a3a3]"
                        >
                          {s} Cut
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 border-b border-neutral-100 pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111111]">
                    Color Spectrum
                  </h4>
                  <ul className="space-y-2 text-[12px] text-[#444444]">
                    {['D-Colorless', 'Paraiba Teal', 'Royal Blue', 'Emerald Green', 'Blush Pink'].map((c) => (
                      <li key={c}>
                        <Link
                          to={`/gemstones?color=${encodeURIComponent(c)}`}
                          onClick={() => setMegaOpen(false)}
                          className="transition-colors hover:text-[#31a3a3]"
                        >
                          {c}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between bg-[#f8f8f8] p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#31a3a3]">
                      Wholesale Direct
                    </p>
                    <p className="mt-1.5 font-serif-heading text-[15px] font-medium text-[#111111]">
                      Calibrated Melee &amp; Custom Parcels
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#666666]">
                      0.8mm to 15mm calibrated lots in all colors.
                    </p>
                  </div>
                  <Link
                    to="/gemstones"
                    onClick={() => setMegaOpen(false)}
                    className="btn-tactile mt-4 inline-block bg-[#111111] px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#31a3a3]"
                  >
                    View Full Catalog
                  </Link>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="animate-dropdown-enter border-t border-neutral-200 bg-white px-4 py-4 shadow-md sm:px-6">
            <div className="mx-auto max-w-3xl">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <Search className="h-4 w-4 text-[#666666]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Moissanite, Cubic Zirconia, Ruby Red, Paraiba, Oval..."
                  autoFocus
                  className="w-full border-b border-neutral-300 py-2 text-[13px] text-[#111111] placeholder:text-[#888888] focus:border-[#31a3a3] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-tactile cursor-pointer bg-[#111111] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#31a3a3]"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="cursor-pointer p-1.5 text-[#666666] hover:text-[#111111]"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>

              {searchResults.length > 0 && (
                <div className="mt-4 grid grid-cols-1 gap-2 border-t border-neutral-100 pt-3 sm:grid-cols-2">
                  {searchResults.map((gem) => (
                    <Link
                      key={gem.id}
                      to={`/gemstones?q=${encodeURIComponent(gem.color)}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center gap-3 p-2 transition-colors hover:bg-[#f5f5f5]"
                    >
                      <img
                        src={gem.image}
                        alt={gem.title}
                        className={`h-10 w-10 object-contain ${gem.imageClass || ''}`}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium uppercase text-[#111111]">
                          {gem.title}
                        </p>
                        <p className="text-[10px] text-[#666666]">
                          {gem.category} • {gem.color}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/45 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="animate-modal-enter flex h-full w-72 flex-col bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <span className="font-editorial text-[20px] font-semibold tracking-[0.14em] text-[#111111]">
                JAIPUR JEWELS
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1 text-[#444444]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              {[
                { to: '/', label: 'Home' },
                { to: '/gemstones', label: 'Gemstones (All Colors)' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-auto border-t border-neutral-100 pt-4 text-[12px] text-[#666666]">
              <p>sales@jaipurjewels.in</p>
              <p className="mt-1">+91 141 256 8900</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
