/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ArticleModal} from './components/ArticleModal';
import {BlogSection} from './components/BlogSection';
import {CelestialBackdrop} from './components/CelestialBackdrop';
import {ContactSection} from './components/ContactSection';
import {DiagnosticFormPage} from './components/DiagnosticFormPage';
import {FaqSection} from './components/FaqSection';
import {FloatingWhatsAppButton} from './components/FloatingWhatsAppButton';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {PrivacyModal} from './components/PrivacyModal';
import {ServicesSection} from './components/ServicesSection';
import {WhatsAppDialog} from './components/WhatsAppDialog';
import {getWhatsAppUrl} from './config/siteConfig';
import {BlogArticle} from './data/blogArticles';

type ActivePage = 'home' | 'form';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    typeof window !== 'undefined' && window.location.hash === '#diagnostico' ? 'form' : 'home'
  );
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [whatsappDialogOpen, setWhatsappDialogOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#diagnostico') {
        setActivePage('form');
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openFormPage = (planLabel?: string) => {
    if (planLabel) {
      setSelectedPlan(planLabel);
    }
    setActivePage('form');
    if (window.location.hash !== '#diagnostico') {
      window.history.pushState(null, '', '#diagnostico');
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const navigateHomeSection = (sectionId: string) => {
    const scrollToTarget = () => {
      if (sectionId === 'inicio') {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    };

    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState(null, '', `#${sectionId}`);
      window.setTimeout(scrollToTarget, 60);
    } else {
      window.history.replaceState(null, '', `#${sectionId}`);
      scrollToTarget();
    }
  };

  const handleOpenWhatsApp = (customMessage?: string) => {
    const url = getWhatsAppUrl(customMessage);
    if (!url) {
      setWhatsappDialogOpen(true);
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="relative isolate z-0 min-h-screen text-[#2B435C]">
      <CelestialBackdrop subtle={activePage === 'form'} />

      <Header
        activePage={activePage}
        onNavigateHomeSection={navigateHomeSection}
        onOpenForm={() => openFormPage()}
      />

      <main className="relative z-10">
        {activePage === 'home' ? (
          <>
            <HeroSection
              onExploreConsultoria={() => navigateHomeSection('consultoria')}
              onStartForm={() => openFormPage()}
            />
            <AboutSection />
            <ServicesSection onSelectPlan={(plan) => openFormPage(plan)} />
            <HowItWorksSection onStartForm={() => openFormPage()} />
            <BlogSection onSelectArticle={(article) => setSelectedArticle(article)} />
            <FaqSection />
            <ContactSection
              onOpenWhatsApp={() => handleOpenWhatsApp()}
              onStartForm={() => openFormPage()}
            />
          </>
        ) : (
          <DiagnosticFormPage
            initialPlan={selectedPlan}
            onBackHome={() => navigateHomeSection('inicio')}
            onOpenPrivacy={() => setPrivacyOpen(true)}
            onOpenWhatsApp={(msg) => handleOpenWhatsApp(msg)}
          />
        )}
      </main>

      <Footer
        onNavigateHomeSection={navigateHomeSection}
        onOpenForm={() => openFormPage()}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <FloatingWhatsAppButton onClick={() => handleOpenWhatsApp()} />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onStartForm={() => openFormPage()}
      />

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      <WhatsAppDialog
        open={whatsappDialogOpen}
        onClose={() => setWhatsappDialogOpen(false)}
        onGoToForm={() => openFormPage()}
      />
    </div>
  );
}
