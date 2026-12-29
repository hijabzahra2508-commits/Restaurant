import type { MenuCourseItem } from '../data/restaurantData';
import { BotanicalFruitSketch } from './BotanicalAccents';
import { SafeImage } from './SafeImage';

interface MenuCourseSectionProps {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageSide: 'left' | 'right';
  items: MenuCourseItem[];
  accentPosition?: 'top-right' | 'behind-title' | 'none';
}

export function MenuCourseSection({
  id,
  title,
  subtitle,
  image,
  imageAlt,
  imageSide,
  items,
  accentPosition = 'none',
}: MenuCourseSectionProps) {
  const isImageLeft = imageSide === 'left';

  return (
    <section
      id={id}
      className="relative bg-[#FFFFFF] py-20 md:py-28 overflow-hidden"
    >
      {/* Subtle botanical artwork matching reference screenshot */}
      {accentPosition === 'top-right' && (
        <BotanicalFruitSketch className="pointer-events-none select-none absolute -top-4 -right-6 w-52 sm:w-64 md:w-80 opacity-25" />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Centered section heading */}
        <div className="relative mx-auto max-w-2xl text-center">
          {accentPosition === 'behind-title' && (
            <BotanicalFruitSketch className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 sm:w-64 opacity-20" />
          )}
          <h2 className="relative z-10 font-serif text-4xl sm:text-5xl md:text-[3.5rem] font-medium leading-[1.1] tracking-[-0.01em] text-[#24251D]">
            {title}
          </h2>
          <p className="relative z-10 mt-3 text-sm md:text-[15px] text-[#55594D]">
            {subtitle}
          </p>
        </div>

        {/* Alternating two-column editorial layout */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Square food photograph */}
          <div
            className={`lg:col-span-6 ${
              isImageLeft ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="group aspect-square w-full overflow-hidden bg-[#F8F7F0]">
              <SafeImage
                src={image}
                alt={imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                wrapperClassName="h-full w-full"
              />
            </div>
          </div>

          {/* Menu items list */}
          <div
            className={`lg:col-span-6 flex flex-col gap-10 md:gap-12 ${
              isImageLeft ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            {items.map((item) => (
              <article key={item.id} className="group">
                {/* Price right-aligned directly above dashed divider */}
                <div className="flex items-end justify-end pb-2.5 border-b border-dashed border-[#24251D]/35">
                  <span className="font-serif text-2xl font-medium tabular-nums text-[#24251D]">
                    ${item.price}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl sm:text-[2rem] font-medium leading-[1.18] text-[#24251D] group-hover:text-[#263600] transition-colors">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-sm md:text-[15px] leading-relaxed text-[#55594D] max-w-md">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
