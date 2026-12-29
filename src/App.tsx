import { useState } from 'react';
import { CausesSection } from './components/CausesSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { HelpAnotherWaySection } from './components/HelpAnotherWaySection';
import { HeroSection } from './components/HeroSection';
import { HighlightsModal } from './components/Modals';
import { StorySection } from './components/StorySection';
import { WhyUsSection } from './components/WhyUsSection';
import { type ProgramCategory } from './data/foundationData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProgramCategory | 'All'>('All');
  const [highlightsOpen, setHighlightsOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F6FAF5] text-[#172817]">
      <main>
        <HeroSection onOpenHighlights={() => setHighlightsOpen(true)} />

        <StorySection />

        <WhyUsSection />

        <HelpAnotherWaySection />

        <CausesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </main>

      <ContactFooterSection />

      {highlightsOpen && <HighlightsModal onClose={() => setHighlightsOpen(false)} />}
    </div>
  );
}
