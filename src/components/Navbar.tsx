import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/restaurantData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#172900]/95 backdrop-blur-md border-b border-[#FAF9F4]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="font-serif text-xl md:text-2xl font-medium tracking-tight text-[#FAF9F4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF9F4]"
        >
          FoodZero
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-normal text-[#FAF9F4]/85 hover:text-[#FAF9F4] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#FAF9F4] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF9F4]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center justify-center border border-[#FAF9F4]/70 px-5 py-2 text-xs font-medium tracking-wide text-[#FAF9F4] hover:bg-[#FAF9F4] hover:text-[#172900] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF9F4]"
          >
            Reservations
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[#FAF9F4] hover:bg-[#FAF9F4]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#FAF9F4]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#FAF9F4]/10 bg-[#172900] px-6 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3 text-base text-[#FAF9F4]/90 hover:text-[#FAF9F4] border-b border-[#FAF9F4]/10 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={handleNavClick}
              className="mt-4 inline-flex items-center justify-center border border-[#FAF9F4]/80 px-5 py-3 text-sm font-medium text-[#FAF9F4] hover:bg-[#FAF9F4] hover:text-[#172900] transition-colors"
            >
              Reservations
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
