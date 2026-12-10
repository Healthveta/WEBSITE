import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { ScopeModuleItem } from './components/CustomScopeBuilder';
import { FloatingQuickAction } from './components/FloatingQuickAction';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageId, ServicePillarId } from './data/healthvetaData';
import { AboutPage } from './pages/AboutPage';
import { AppliedScopeDraft, ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ServicesPage } from './pages/ServicesPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'why-choose-us',
  'reviews',
  'contact',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [selectedPillar, setSelectedPillar] = useState<ServicePillarId | 'all'>('all');
  const [scopeSelectedIds, setScopeSelectedIds] = useState<string[]>([
    'website',
    'content',
  ]);
  const [appliedScopeDraft, setAppliedScopeDraft] = useState<AppliedScopeDraft | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId, pillar?: ServicePillarId) => {
    if (page === 'services') {
      setSelectedPillar(pillar ?? 'all');
    }
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleScopeId = (id: string) => {
    setScopeSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const buildDraftFromModules = (
    modules: ScopeModuleItem[],
    timelineLabel: string,
  ): AppliedScopeDraft => {
    const services = Array.from(new Set(modules.map((m) => m.pillarName)));
    const itemList = modules.map((m) => `• ${m.label}`).join('\n');
    const brief = `Selected Needs (${timelineLabel}):\n${itemList}\n\nPlease share a tailored call agenda and timeline for these offerings.`;
    return {
      services,
      brief,
      timeline: timelineLabel,
      timestamp: Date.now(),
    };
  };

  const handleApplyScopeToContact = (modules: ScopeModuleItem[], timelineLabel: string) => {
    setAppliedScopeDraft(buildDraftFromModules(modules, timelineLabel));
    handleNavigate('contact');
  };

  const handleApplyScopeInline = (modules: ScopeModuleItem[], timelineLabel: string) => {
    setAppliedScopeDraft(buildDraftFromModules(modules, timelineLabel));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0A2540]">
        <Navbar activePage={activePage} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
              {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
              {activePage === 'services' && (
                <ServicesPage
                  selectedPillar={selectedPillar}
                  onSelectPillar={setSelectedPillar}
                  onNavigate={handleNavigate}
                  scopeSelectedIds={scopeSelectedIds}
                  onToggleScopeId={handleToggleScopeId}
                  onApplyScopeToContact={handleApplyScopeToContact}
                />
              )}
              {activePage === 'why-choose-us' && (
                <WhyChooseUsPage onNavigate={handleNavigate} />
              )}
              {activePage === 'reviews' && <ReviewsPage onNavigate={handleNavigate} />}
              {activePage === 'contact' && (
                <ContactPage
                  onNavigate={handleNavigate}
                  scopeSelectedIds={scopeSelectedIds}
                  onToggleScopeId={handleToggleScopeId}
                  appliedScopeDraft={appliedScopeDraft}
                  onApplyScopeInline={handleApplyScopeInline}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingQuickAction activePage={activePage} onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
