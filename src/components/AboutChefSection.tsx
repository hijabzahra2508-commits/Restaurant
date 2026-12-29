import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/restaurantData';
import { BotanicalSketch } from './BotanicalAccents';
import { SafeImage } from './SafeImage';

export function AboutChefSection() {
  return (
    <section
      id="about"
      className="relative bg-[#EAF0E4] py-20 md:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Chef photo on left */}
          <div className="relative lg:col-span-7">
            <BotanicalSketch className="pointer-events-none select-none absolute -top-8 -left-6 w-40 md:w-52 opacity-20" />
            <div className="relative z-10 aspect-[4/3] w-full overflow-hidden bg-[#DCE5D3]">
              <SafeImage
                src={IMAGES.chefPlatingFood}
                alt="Chef plating fresh micro-herbs over pan-seared salmon with roasted vegetables"
                className="h-full w-full object-cover object-top"
                wrapperClassName="h-full w-full"
              />
            </div>
          </div>

          {/* Editorial copy on right */}
          <div className="relative lg:col-span-5">
            <h2 className="font-serif text-4xl md:text-[2.85rem] font-medium leading-[1.12] tracking-[-0.01em] text-[#172900]">
              Experience the Art of Healthy Cooking
            </h2>
            <p className="mt-5 text-[15px] md:text-base leading-relaxed text-[#25291F]/80 max-w-md">
              In our open kitchen, every dish begins with whole, traceable ingredients prepared
              using gentle heat and fresh garden aromatics. Balanced meals should feel vibrant,
              generous, and deeply satisfying.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#reservation"
                className="inline-flex items-center gap-2 bg-[#172900] px-6 py-3 text-sm font-medium text-[#FAF9F4] hover:bg-[#253D05] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Reserve a Table</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#recipes"
                className="text-sm font-medium text-[#172900] border-b border-[#172900]/40 pb-0.5 hover:border-[#172900] transition-colors whitespace-nowrap shrink-0"
              >
                Browse Our Recipes
              </a>
            </div>
            <BotanicalSketch className="pointer-events-none select-none hidden lg:block ml-auto mt-6 w-44 opacity-20 rotate-12" />
          </div>
        </div>
      </div>
    </section>
  );
}
