/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ArticlePage} from './components/ArticlePage';
import {BlogPage} from './components/BlogPage';
import {BlogSection} from './components/BlogSection';
import {CelestialBackdrop} from './components/CelestialBackdrop';
import {ContactSection} from './components/ContactSection';
import {DiagnosticFormPage} from './components/DiagnosticFormPage';
import {FaqSection} from './components/FaqSection';
import {FloatingWhatsAppButton} from './components/FloatingWhatsAppButton';
import {Footer} from './components/Footer';
import {FooterSkyStrip} from './components/FooterSkyStrip';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {PrivacyModal} from './components/PrivacyModal';
import {ServicesSection} from './components/ServicesSection';
import {WhatsAppDialog} from './components/WhatsAppDialog';
import {getWhatsAppUrl} from './config/siteConfig';
import {BLOG_ARTICLES, BlogArticle} from './data/blogArticles';

type ActivePage = 'home' | 'blog' | 'article' | 'form';

function resolveRouteFromHash(): {page: ActivePage; article: BlogArticle | null} {
  if (typeof window === 'undefined') {
    return {page: 'home', article: null};
  }
  const hash = window.location.hash;
  if (hash === '#diagnostico') {
    return {page: 'form', article: null};
  }
  if (hash === '#blog') {
    return {page: 'blog', article: null};
  }
  if (hash.startsWith('#blog/')) {
    const articleId = hash.slice('#blog/'.length);
    const found = BLOG_ARTICLES.find((item) => item.id === articleId);
    if (found) {
      return {page: 'article', article: found};
    }
    return {page: 'blog', article: null};
  }
  return {page: 'home', article: null};
}

export default function App() {
  const initialRoute = resolveRouteFromHash();
  const [activePage, setActivePage] = useState<ActivePage>(initialRoute.page);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(initialRoute.article);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [whatsappDialogOpen, setWhatsappDialogOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = resolveRouteFromHash();
      setActivePage(nextRoute.page);
      setSelectedArticle(nextRoute.article);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openFormPage = (planLabel?: string) => {
    if (planLabel) {
      setSelectedPlan(planLabel);
    }
    setActivePage('form');
    setSelectedArticle(null);
    if (window.location.hash !== '#diagnostico') {
      window.history.pushState(null, '', '#diagnostico');
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const openBlogPage = () => {
    setActivePage('blog');
    setSelectedArticle(null);
    if (window.location.hash !== '#blog') {
      window.history.pushState(null, '', '#blog');
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const openArticlePage = (article: BlogArticle) => {
    setSelectedArticle(article);
    setActivePage('article');
    const targetHash = `#blog/${article.id}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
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
      setSelectedArticle(null);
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
        onOpenBlog={openBlogPage}
        onOpenForm={() => openFormPage()}
      />

      <main className="relative z-10">
        {activePage === 'home' && (
          <>
            <HeroSection
              onExploreConsultoria={() => navigateHomeSection('consultoria')}
              onStartForm={() => openFormPage()}
            />
            <AboutSection />
            <ServicesSection onSelectPlan={(plan) => openFormPage(plan)} />
            <HowItWorksSection onStartForm={() => openFormPage()} />
            <BlogSection
              onSelectArticle={openArticlePage}
              onOpenBlog={openBlogPage}
            />
            <FaqSection />
            <ContactSection
              onOpenWhatsApp={() => handleOpenWhatsApp()}
              onStartForm={() => openFormPage()}
            />
          </>
        )}

        {activePage === 'blog' && (
          <BlogPage
            onSelectArticle={openArticlePage}
            onBackHome={() => navigateHomeSection('inicio')}
            onStartForm={() => openFormPage()}
          />
        )}

        {activePage === 'article' && selectedArticle && (
          <ArticlePage
            article={selectedArticle}
            onBackToBlog={openBlogPage}
            onBackHome={() => navigateHomeSection('inicio')}
            onSelectArticle={openArticlePage}
            onStartForm={() => openFormPage()}
          />
        )}

        {activePage === 'form' && (
          <DiagnosticFormPage
            initialPlan={selectedPlan}
            onBackHome={() => navigateHomeSection('inicio')}
            onOpenPrivacy={() => setPrivacyOpen(true)}
            onOpenWhatsApp={(msg) => handleOpenWhatsApp(msg)}
          />
        )}
      </main>

      <FooterSkyStrip />

      <Footer
        onNavigateHomeSection={navigateHomeSection}
        onOpenBlog={openBlogPage}
        onOpenForm={() => openFormPage()}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <FloatingWhatsAppButton onClick={() => handleOpenWhatsApp()} />

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      <WhatsAppDialog
        open={whatsappDialogOpen}
        onClose={() => setWhatsappDialogOpen(false)}
        onGoToForm={() => openFormPage()}
      />
    </div>
  );
}

