import { useState } from 'react';
import { AboutChefSection } from './components/AboutChefSection';
import { DetailModal, type ModalContent } from './components/DetailModal';
import { FeaturedDishesSection } from './components/FeaturedDishesSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { RecipesSection } from './components/RecipesSection';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';

export default function App() {
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#25291F]">
      <Navbar />
      <main>
        <HeroSection />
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
      </main>
      <Footer />
      <DetailModal content={modalContent} onClose={() => setModalContent(null)} />
    </div>
  );
}
