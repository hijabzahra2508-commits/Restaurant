import { MENU_PAGE_COURSES } from '../data/restaurantData';
import { Footer } from './Footer';
import { MenuCourseSection } from './MenuCourseSection';
import { MenuHeroSection } from './MenuHeroSection';
import type { PageRoute } from './Navbar';
import { ReservationSection } from './ReservationSection';

interface MenuPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function MenuPage({ onNavigate }: MenuPageProps) {
  return (
    <div className="bg-[#FFFFFF] text-[#24251D]">
      <MenuHeroSection />

      {MENU_PAGE_COURSES.map((course) => (
        <MenuCourseSection
          key={course.id}
          id={course.id}
          title={course.title}
          subtitle={course.subtitle}
          image={course.image}
          imageAlt={course.imageAlt}
          imageSide={course.imageSide}
          accentPosition={course.accentPosition}
          items={course.items}
        />
      ))}

      <ReservationSection />
      <Footer onNavigate={onNavigate} bgClassName="bg-[#263600]" />
    </div>
  );
}
