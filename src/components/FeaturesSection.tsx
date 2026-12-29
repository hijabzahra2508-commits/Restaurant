import { Carrot, Fish, Leaf } from 'lucide-react';
import { FEATURES, type FeatureItem } from '../data/restaurantData';

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  const iconClass = 'h-9 w-9 text-[#172900] stroke-[1.35]';
  switch (icon) {
    case 'fish':
      return <Fish className={iconClass} aria-hidden="true" />;
    case 'carrot':
      return <Carrot className={iconClass} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={iconClass} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  return (
    <section className="bg-[#FAF9F4] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="flex flex-col items-center text-center px-2"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EAF0E4] transition-transform duration-300 hover:scale-105">
                <FeatureIcon icon={feature.icon} />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-medium text-[#172900]">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-xs text-sm md:text-[15px] leading-relaxed text-[#55594D]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
