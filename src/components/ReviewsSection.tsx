import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { REVIEWS } from '../data/restaurantData';

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const current = REVIEWS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  return (
    <section className="relative bg-[#FFFFFF] py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="relative">
          {/* Oversized faint sage quotation mark accent matching reference */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute -top-8 right-0 font-serif text-[11rem] leading-none text-[#EAF0E4]"
          >
            &rdquo;
          </span>

          <div className="relative z-10 max-w-3xl">
            {/* Accessible Star Rating */}
            <div
              className="flex items-center gap-1 text-[#4A5A2A]"
              aria-label={`Rated ${current.rating} out of 5 stars`}
            >
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#4A5A2A] text-[#4A5A2A]"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="mt-6 font-serif text-2xl sm:text-3xl md:text-[2.1rem] font-normal leading-[1.35] text-[#172900]">
              {current.quote}
            </blockquote>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#172900] font-serif text-lg font-medium text-[#FAF9F4] shrink-0">
                  {current.initials}
                </div>
                <div>
                  <p className="font-serif text-xl font-medium text-[#172900]">
                    {current.name}
                  </p>
                  <p className="text-xs tracking-wide text-[#55594D]">{current.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-[#172900]">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous customer review"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#25291F]/20 hover:border-[#172900] hover:bg-[#EAF0E4] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-serif text-base tabular-nums min-w-[44px] text-center">
                  {index + 1} / {REVIEWS.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next customer review"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#25291F]/20 hover:border-[#172900] hover:bg-[#EAF0E4] transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
