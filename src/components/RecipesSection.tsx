import { ArrowRight } from 'lucide-react';
import { RECIPES, type RecipeCardItem } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

interface RecipesSectionProps {
  onSelectRecipe: (recipe: RecipeCardItem) => void;
}

export function RecipesSection({ onSelectRecipe }: RecipesSectionProps) {
  return (
    <section id="recipes" className="bg-[#FAF9F4] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.12] tracking-[-0.01em] text-[#172900]">
            Culinary Energy Recipes
          </h2>
          <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-[#55594D]">
            Balanced everyday dishes designed in our kitchen to keep you nourished and
            inspired at home.
          </p>
        </div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {RECIPES.map((recipe) => (
            <article key={recipe.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectRecipe(recipe)}
                className="relative block aspect-[3/4] w-full overflow-hidden bg-[#F2F0E8] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172900]"
                aria-label={`Read recipe for ${recipe.title}`}
              >
                <SafeImage
                  src={recipe.image}
                  alt={recipe.imageAlt}
                  className={`h-full w-full object-cover ${recipe.imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                  wrapperClassName="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#172900]/55 via-[#172900]/20 to-transparent"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-[#FAF9F4]">
                  <span className="font-serif text-2xl font-medium tracking-tight">
                    {recipe.category}
                  </span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>

              <div className="mt-5 flex items-center gap-2 text-xs text-[#55594D]">
                <span>{recipe.prepTime}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{recipe.calories}</span>
                <span aria-hidden="true">·</span>
                <span>{recipe.servings}</span>
              </div>

              <h3 className="mt-2 font-serif text-xl font-medium text-[#172900] group-hover:text-[#4A5A2A] transition-colors">
                {recipe.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55594D] flex-1">
                {recipe.shortDescription}
              </p>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onSelectRecipe(recipe)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#172900] hover:text-[#4A5A2A] transition-colors cursor-pointer"
                >
                  <span>View Recipe</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
