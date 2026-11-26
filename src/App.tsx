import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PricingCatalog } from './components/PricingCatalog';
import { ApproachSection } from './components/ApproachSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ServiceCategoryId, ServiceItem } from './data/studioData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('web');
  const [briefItems, setBriefItems] = useState<ServiceItem[]>([]);

  const handleToggleBriefItem = (item: ServiceItem) => {
    setBriefItems((prev) =>
      prev.some((existing) => existing.id === item.id)
        ? prev.filter((existing) => existing.id !== item.id)
        : [...prev, item]
    );
  };

  const handleClearBrief = () => {
    setBriefItems([]);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0F1013] text-[#F4F4F6]">
      <Header />
      <main>
        <Hero onSelectCategory={setActiveCategory} />
        <PricingCatalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          briefItems={briefItems}
          onToggleBriefItem={handleToggleBriefItem}
          onClearBrief={handleClearBrief}
        />
        <ApproachSection onJumpToCategory={setActiveCategory} />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp briefItems={briefItems} />
    </div>
  );
}
