import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { CHAPTERS } from './data/navigation.js';
import { LanguageProvider, useLanguage } from './context/LanguageContext.jsx';
import { useActiveChapter } from './hooks/useActiveChapter.js';
import { Header } from './components/layout/Header.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { ChapterHud } from './components/scrollytelling/ChapterHud.jsx';
import { HeroSection } from './components/sections/HeroSection.jsx';
import { PhilosophySection } from './components/sections/PhilosophySection.jsx';
import { TechToolsMarquee } from './components/sections/TechToolsMarquee.jsx';
import { ProjectsSection } from './components/sections/ProjectsSection.jsx';
import { TechSection } from './components/sections/TechSection.jsx';
import { ContactSection } from './components/sections/ContactSection.jsx';

function PortfolioShell() {
  const { chapters } = useLanguage();
  const { activeChapterId, isPastHero, isFooterVisible } = useActiveChapter(CHAPTERS);
  const localizedChapter =
    chapters.find((chapter) => chapter.id === activeChapterId) ?? chapters[0];

  return (
    <div className="bg-surface-container-lowest text-on-surface font-body-md text-body-md selection:bg-primary selection:text-on-primary min-h-screen">
      <Header activeChapterId={activeChapterId} />

      <main className="w-full bg-surface-container-lowest min-h-screen">
        <div className="flex flex-col w-full text-on-surface">
          <HeroSection />
          <TechToolsMarquee />
          <PhilosophySection />
          <ProjectsSection />
          <TechSection />
          <ContactSection />
        </div>
      </main>

      <ChapterHud
        activeChapter={localizedChapter}
        totalChapters={chapters.length}
        visible={isPastHero && !isFooterVisible}
      />

      <Footer />
    </div>
  );
}

/**
 * Root single-page scrollytelling application wrapped in LanguageProvider,
 * reduced-motion configuration, and strict LazyMotion domAnimation context.
 */
export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <PortfolioShell />
        </LazyMotion>
      </MotionConfig>
    </LanguageProvider>
  );
}
