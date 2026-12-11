import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { StudioConfigModal } from './components/StudioConfigModal';
import {
  loadStoredPortrait,
  loadStudioConfig,
  saveStoredPortrait,
  saveStudioConfig,
  type StudioConfig,
} from './config/portfolioConfig';
import { type PageId } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_PAGES: PageId[] = ['home', 'about', 'portfolio', 'services', 'contact'];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [preselectedWebsiteType, setPreselectedWebsiteType] = useState<
    string | undefined
  >(undefined);

  const [studioConfig, setStudioConfig] = useState<StudioConfig>(() =>
    loadStudioConfig()
  );
  const [portraitUrl, setPortraitUrl] = useState<string | null>(() =>
    loadStoredPortrait()
  );
  const [configModalOpen, setConfigModalOpen] = useState(false);

  const handleNavigate = useCallback(
    (page: PageId, websiteType?: string) => {
      if (websiteType) {
        setPreselectedWebsiteType(websiteType);
      }
      setCurrentPage(page);
      if (typeof window !== 'undefined') {
        const targetHash = `#${page}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPage());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handlePortraitChange = useCallback((dataUrl: string | null) => {
    setPortraitUrl(dataUrl);
    saveStoredPortrait(dataUrl);
  }, []);

  const handleSaveConfig = useCallback((nextConfig: StudioConfig) => {
    setStudioConfig(nextConfig);
    saveStudioConfig(nextConfig);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F3] text-[#101A2C]">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            portraitUrl={portraitUrl}
            onPortraitChange={handlePortraitChange}
            studioConfig={studioConfig}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            portraitUrl={portraitUrl}
            onPortraitChange={handlePortraitChange}
          />
        )}

        {currentPage === 'portfolio' && (
          <PortfolioPage
            onNavigate={handleNavigate}
            studioConfig={studioConfig}
            onOpenConfig={() => setConfigModalOpen(true)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            preselectedWebsiteType={preselectedWebsiteType}
            studioConfig={studioConfig}
            onOpenConfig={() => setConfigModalOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        studioConfig={studioConfig}
        onOpenConfig={() => setConfigModalOpen(true)}
      />

      <StudioConfigModal
        isOpen={configModalOpen}
        config={studioConfig}
        onClose={() => setConfigModalOpen(false)}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
