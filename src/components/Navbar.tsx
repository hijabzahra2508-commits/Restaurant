import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/restaurantData';

export type PageRoute = 'home' | 'menu';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (label: string, href: string) => {
    setMobileOpen(false);
    if (label === 'Menu') {
      onNavigate('menu');
    } else if (label === 'Home') {
      onNavigate('home');
    } else if (label === 'Contact') {
      onNavigate(currentPage, 'contact');
    } else {
      onNavigate('home', href.replace('#', ''));
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#263600]/95 backdrop-blur-md border-b border-[#FFFFFF]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
          }}
          className="font-serif text-xl md:text-2xl font-medium tracking-tight text-[#FFFFFF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
        >
          FoodZero
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.label === 'Menu' && currentPage === 'menu') ||
              (item.label === 'Home' && currentPage === 'home');
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleLinkClick(item.label, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-normal transition-colors whitespace-nowrap shrink-0 relative py-1 cursor-pointer after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#FFFFFF] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] ${
                  isActive
                    ? 'text-[#FFFFFF] after:w-full'
                    : 'text-[#FFFFFF]/80 hover:text-[#FFFFFF] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate(currentPage, 'reservation');
            }}
            className="hidden sm:inline-flex items-center justify-center border border-[#FFFFFF]/75 px-5 py-2 text-xs font-medium tracking-wide text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#263600] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
          >
            Reservations
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFFFFF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#FFFFFF]/10 bg-[#263600] px-6 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleLinkClick(item.label, item.href)}
                className="py-3 text-left text-base text-[#FFFFFF]/90 hover:text-[#FFFFFF] border-b border-[#FFFFFF]/10 last:border-b-0 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate(currentPage, 'reservation');
              }}
              className="mt-4 inline-flex items-center justify-center border border-[#FFFFFF]/80 px-5 py-3 text-sm font-medium text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#263600] transition-colors cursor-pointer"
            >
              Reservations
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
