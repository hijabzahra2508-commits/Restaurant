import { ArrowDown } from 'lucide-react';
import { IMAGES } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

const CIRCLE_INSETS = [
  {
    src: IMAGES.recipeRoastedLamb,
    alt: 'Roasted heirloom carrots and rosemary herbs',
    position: 'object-[32%_62%] scale-[1.9]',
  },
  {
    src: IMAGES.heroMainDish,
    alt: 'Charred rosemary steak crust and garlic mash',
    position: 'object-[46%_54%] scale-[1.8]',
  },
  {
    src: IMAGES.heroSoupBowl,
    alt: 'Cold-pressed olive oil and thyme herb infusion',
    position: 'object-[50%_52%] scale-[1.9]',
  },
];

interface HeroSectionProps {
  onOpenMenu?: () => void;
}

export function HeroSection({ onOpenMenu }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#172900] text-[#FAF9F4] pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Upper Hero Editorial Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
          {/* Headline & Copy Overlapping Right Main Photo on Desktop */}
          <div className="relative z-20 lg:col-span-7 lg:row-start-1 lg:pt-6">
            <h1 className="font-serif text-[clamp(2.6rem,5.2vw,4.75rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#FAF9F4] drop-shadow-[0_2px_18px_rgba(17,31,0,0.45)] max-w-[14ch]">
              Healthy Recipes for Every Part of Life
            </h1>
            <p className="mt-6 max-w-md text-[15px] md:text-base leading-relaxed text-[#FAF9F4]/80">
              Seasonal cooking rooted in peak organic harvests, cold-pressed oils, and
              calm hospitality crafted to nourish daily life.
            </p>

            {/* Primary CTA + Scroll Rail */}
            <div className="mt-8 flex items-center gap-6">
              {onOpenMenu ? (
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="inline-flex items-center justify-center bg-[#FAF9F4] px-6 py-3 text-sm font-medium text-[#172900] hover:bg-[#EAF0E4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore the Menu
                </button>
              ) : (
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center bg-[#FAF9F4] px-6 py-3 text-sm font-medium text-[#172900] hover:bg-[#EAF0E4] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore the Menu
                </a>
              )}
              <a
                href="#menu"
                className="hidden sm:inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#FAF9F4]/70 hover:text-[#FAF9F4] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Main Food Photography */}
          <div className="relative lg:col-span-6 lg:col-start-7 lg:row-start-1">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4] w-full overflow-hidden bg-[#213605]">
              <SafeImage
                src={IMAGES.heroMainDish}
                alt="Herb-roasted steak with charred rosemary, roasted shallots, and creamy garlic mash"
                loading="eager"
                className="h-full w-full object-cover object-center"
                wrapperClassName="h-full w-full"
              />
              {/* Subtle left scrim where display headline overlaps */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#172900]/70 via-[#172900]/25 to-transparent"
              />
            </div>

            {/* 3 Small Circular Food Insets Overlapping Bottom Edge */}
            <div className="relative z-20 -mt-12 sm:-mt-14 lg:-ml-24 flex items-center gap-4 sm:gap-5 px-2 sm:px-0">
              {CIRCLE_INSETS.map((item) => (
                <div
                  key={item.alt}
                  className="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 rounded-full overflow-hidden ring-4 ring-[#172900] bg-[#213605] shrink-0 shadow-lg"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    loading="eager"
                    className={`h-full w-full object-cover ${item.position} transition-transform duration-300 hover:scale-[2.05]`}
                    wrapperClassName="h-full w-full rounded-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Subtle vertical scroll rail on wide desktop */}
          <div
            aria-hidden="true"
            className="hidden xl:flex flex-col items-center gap-3 absolute -left-8 bottom-4 text-[#FAF9F4]/45"
          >
            <span className="writing-vertical text-[11px] tracking-[0.2em] uppercase">Scroll</span>
            <span className="block h-16 w-px border-l border-dashed border-[#FAF9F4]/40" />
          </div>
        </div>

        {/* Lower Asymmetrical Editorial Pair */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10 items-start">
          {/* Left: Soup bowl + Editorial Title */}
          <div className="md:col-span-6 lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#213605]">
              <SafeImage
                src={IMAGES.heroSoupBowl}
                alt="Creamy garden herb soup bowl with tender vegetables, thyme, and green olive oil"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                wrapperClassName="h-full w-full"
              />
            </div>
            <h2 className="mt-7 font-serif text-3xl md:text-[2.2rem] font-medium leading-[1.15] text-[#FAF9F4] max-w-[14ch]">
              Start to plan your diet today
            </h2>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[#FAF9F4]/75 max-w-sm">
              Begin each week with balanced soups, lean seasonal proteins, and slow-roasted
              vegetables made from scratch.
            </p>
          </div>

          {/* Right: Caption + Tall Vertical Photography */}
          <div className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9 md:pt-8">
            <p className="mb-6 text-sm leading-relaxed text-[#FAF9F4]/75 max-w-xs">
              Every plate highlights peak-season produce seasoned simply with wild herbs,
              sea salt, and first-press oils.
            </p>
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#213605]">
              <SafeImage
                src={IMAGES.recipeRoastedLamb}
                alt="Herb-crusted lamb chops alongside roasted heirloom carrots and charred scallions"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                wrapperClassName="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
