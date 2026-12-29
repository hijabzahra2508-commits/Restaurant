import { ArrowRight } from 'lucide-react';
import { FEATURED_DISHES, type FeaturedDish } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

interface FeaturedDishesSectionProps {
  onSelectDish: (dish: FeaturedDish) => void;
}

export function FeaturedDishesSection({ onSelectDish }: FeaturedDishesSectionProps) {
  return (
    <section className="bg-[#FFFFFF] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14">
          {FEATURED_DISHES.map((dish) => (
            <article key={dish.id} className="group flex flex-col">
              {/* Image with small category badge */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F0E8]">
                <SafeImage
                  src={dish.image}
                  alt={dish.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  wrapperClassName="h-full w-full"
                />
                <span className="absolute top-4 right-4 bg-[#172900] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#FAF9F4]">
                  {dish.badge}
                </span>
              </div>

              {/* Clean unboxed metadata row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#55594D]">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#EAF0E4] font-serif text-[11px] font-medium text-[#172900] shrink-0">
                  {dish.authorInitials}
                </span>
                <span className="font-medium text-[#25291F]">{dish.author}</span>
                <span aria-hidden="true">·</span>
                <span>{dish.date}</span>
                <span aria-hidden="true">·</span>
                <span>{dish.calories}</span>
              </div>

              {/* Title + price line */}
              <div className="dotted-rule mt-4 pb-4 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl md:text-[1.75rem] font-medium leading-snug text-[#172900] group-hover:text-[#4A5A2A] transition-colors">
                  {dish.title}
                </h3>
                <span className="font-serif text-xl font-medium tabular-nums text-[#172900] shrink-0">
                  ${dish.price}
                </span>
              </div>

              <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[#55594D] flex-1">
                {dish.description}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectDish(dish)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#172900] hover:text-[#4A5A2A] transition-colors cursor-pointer group/btn focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172900]"
                >
                  <span>Read More</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
