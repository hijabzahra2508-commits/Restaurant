import { useCallback, useEffect, useState } from 'react';
import { AboutChefSection } from './components/AboutChefSection';
import { DetailModal, type ModalContent } from './components/DetailModal';
import { FeaturedDishesSection } from './components/FeaturedDishesSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuPage } from './components/MenuPage';
import { MenuSection } from './components/MenuSection';
import { Navbar, type PageRoute } from './components/Navbar';
import { RecipesSection } from './components/RecipesSection';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'menu';
  const hash = window.location.hash.replace('#', '');
  if (hash === 'home' || hash === 'about' || hash === 'recipes') {
    return 'home';
  }
  return 'menu';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    setModalContent(null);

    if (typeof window !== 'undefined') {
      const nextHash = sectionId ? `#${sectionId}` : `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }

    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'menu' || hash === 'starters' || hash === 'mains' || hash === 'pastries-drinks') {
        setCurrentPage('menu');
      } else if (hash === 'home' || hash === 'about' || hash === 'recipes') {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#24251D]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main>
        {currentPage === 'menu' ? (
          <MenuPage onNavigate={handleNavigate} />
        ) : (
          <>
            <HeroSection onOpenMenu={() => handleNavigate('menu')} />
            <MenuSection />
            <AboutChefSection />
            <FeaturesSection />
            <FeaturedDishesSection
              onSelectDish={(dish) => setModalContent({ type: 'dish', data: dish })}
            />
            <ReservationSection />
            <RecipesSection
              onSelectRecipe={(recipe) => setModalContent({ type: 'recipe', data: recipe })}
            />
            <ReviewsSection />
            <Footer onNavigate={handleNavigate} bgClassName="bg-[#172900]" />
          </>
        )}
      </main>

      <DetailModal content={modalContent} onClose={() => setModalContent(null)} />
    </div>
  );
}
