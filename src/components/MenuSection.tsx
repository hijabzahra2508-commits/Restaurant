import { useState } from 'react';
import { MENU_ITEMS, type MenuCategory } from '../data/restaurantData';
import { OliveBranchCorner } from './BotanicalAccents';

const CATEGORIES: MenuCategory[] = ['All', 'Starters', 'Mains', 'Soups & Sides'];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const visibleItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative bg-[#FAF9F4] py-24 md:py-32 overflow-hidden"
    >
      {/* Botanical olive sprig anchored top-right */}
      <OliveBranchCorner className="pointer-events-none select-none absolute -top-2 -right-8 w-56 sm:w-72 md:w-96 opacity-90" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 max-w-5xl">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-[-0.01em] text-[#172900]">
              Our Menu
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#55594D]">
              Thoughtfully prepared daily plates celebrating peak seasonal produce, crisp
              textures, and unhurried flavor.
            </p>
          </div>

          {/* Interactive category underline tabs */}
          <div
            role="tablist"
            aria-label="Filter menu categories"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#25291F]/15 pb-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2 -mb-[9px] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172900] ${
                    isActive
                      ? 'text-[#172900] border-b-2 border-[#172900]'
                      : 'text-[#55594D] hover:text-[#172900]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-column editorial menu layout */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {visibleItems.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <div className="dotted-rule pb-2.5 flex items-baseline justify-between gap-4">
                <span className="text-xs tracking-[0.06em] text-[#55594D]">
                  {item.category}
                  {item.dietary ? ` · ${item.dietary}` : ''}
                </span>
                <span className="font-serif text-xl font-medium tabular-nums text-[#172900] shrink-0">
                  ${item.price}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-2xl md:text-[1.7rem] font-medium leading-snug text-[#25291F] group-hover:text-[#172900] transition-colors">
                {item.name}
              </h3>
              <p className="mt-2.5 text-sm md:text-[15px] leading-relaxed text-[#55594D] max-w-md">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
