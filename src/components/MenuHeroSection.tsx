import { IMAGES } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export function MenuHeroSection() {
  return (
    <section
      aria-label="Menu Hero"
      className="relative min-h-[460px] md:min-h-[540px] lg:min-h-[600px] w-full flex items-center overflow-hidden bg-[#263600]"
    >
      {/* Full-width background photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.menuHeroInterior}
          alt="Evening fine-dining table with chilled white wine, candle, and plated seasonal dish"
          loading="eager"
          className="h-full w-full object-cover object-center"
          wrapperClassName="h-full w-full"
        />
        {/* Measured dark overlay for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12190A]/80 via-[#12190A]/55 to-[#12190A]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#12190A]/55 via-transparent to-[#12190A]/45"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10 pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="max-w-xl">
          <h1 className="font-serif text-[clamp(2.85rem,6vw,5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#FFFFFF]">
            View Our
            <br />
            New Menu
          </h1>
          <p className="mt-5 text-sm sm:text-base font-normal tracking-[0.02em] text-[#FFFFFF]/85 max-w-md">
            The freshest ingredients for you every day
          </p>
        </div>
      </div>
    </section>
  );
}
