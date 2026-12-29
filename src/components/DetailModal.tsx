import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { FeaturedDish, RecipeCardItem } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export type ModalContent =
  | { type: 'dish'; data: FeaturedDish }
  | { type: 'recipe'; data: RecipeCardItem };

interface DetailModalProps {
  content: ModalContent | null;
  onClose: () => void;
}

export function DetailModal({ content, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!content) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [content, onClose]);

  if (!content) return null;

  const isDish = content.type === 'dish';
  const title = content.data.title;
  const image = content.data.image;
  const imageAlt = content.data.imageAlt;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172900]/65 p-4 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#FAF9F4] text-[#25291F] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#FAF9F4]/95 text-[#172900] hover:bg-[#172900] hover:text-[#FAF9F4] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#EAF0E4]">
            <SafeImage
              src={image}
              alt={imageAlt}
              className="h-full w-full object-cover"
              wrapperClassName="h-full w-full"
            />
          </div>

          <div className="md:col-span-7 p-7 sm:p-9">
            <p className="text-xs tracking-[0.1em] uppercase text-[#55594D]">
              {isDish ? (
                <>
                  {content.data.badge} · {content.data.calories} ·{' '}
                  <span className="tabular-nums">${content.data.price}</span>
                </>
              ) : (
                <>
                  {content.data.category} · {content.data.prepTime} ·{' '}
                  <span className="tabular-nums">{content.data.calories}</span>
                </>
              )}
            </p>

            <h3
              id="detail-modal-title"
              className="mt-3 font-serif text-3xl font-medium leading-tight text-[#172900]"
            >
              {title}
            </h3>

            <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[#55594D]">
              {isDish ? content.data.story : content.data.shortDescription}
            </p>

            <div className="mt-6 border-t border-[#25291F]/15 pt-5">
              <h4 className="font-serif text-lg font-medium text-[#172900]">
                Key Ingredients
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#25291F]/85">
                {content.data.ingredients.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[#4A5A2A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {!isDish && (
              <div className="mt-6 border-t border-[#25291F]/15 pt-5">
                <h4 className="font-serif text-lg font-medium text-[#172900]">
                  Preparation
                </h4>
                <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#25291F]/85 list-decimal list-inside">
                  {content.data.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            <div className="mt-8 flex items-center gap-4">
              {isDish ? (
                <a
                  href="#reservation"
                  onClick={onClose}
                  className="inline-flex items-center justify-center bg-[#172900] px-6 py-2.5 text-sm font-medium text-[#FAF9F4] hover:bg-[#253D05] transition-colors"
                >
                  Reserve to Taste
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center bg-[#172900] px-6 py-2.5 text-sm font-medium text-[#FAF9F4] hover:bg-[#253D05] transition-colors cursor-pointer"
                >
                  Done Reading
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-[#55594D] hover:text-[#172900] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
