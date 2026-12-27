import React, { useEffect, useState } from 'react';
import type { RoutePath, SessionRecord, ToolSlug } from './types/speaker';
import { buildPath, getPageMeta, parseRoute } from './utils/audioLogic';
import { appendHistory, clearHistory, loadHistory, loadTheme, saveTheme } from './utils/storage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ToolsPage } from './pages/ToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { FaqPage } from './pages/FaqPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { sharedAudioEngine } from './utils/audioEngine';

export function App() {
  const [route, setRoute] = useState<RoutePath>(() => parseRoute(window.location.pathname));
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [history, setHistory] = useState<SessionRecord[]>(() => loadHistory());
  const [toast, setToast] = useState<{ message: string; kind: 'success' | 'info' } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      sharedAudioEngine.stop();
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = getPageMeta(route);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', meta.title);
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', meta.description);
    const canonicalUrl = `${window.location.origin}${buildPath(route)}`;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [route]);

  const navigate = (nextRoute: RoutePath) => {
    const nextPath = buildPath(nextRoute);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    sharedAudioEngine.stop();
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSessionComplete = (toolSlug: ToolSlug, toolName: string, detail: string, durationSec: number) => {
    const updated = appendHistory({ toolSlug, toolName, detail, durationSec });
    setHistory(updated);
    setToast({ message: `${toolName} session saved to local history.`, kind: 'success' });
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
    setToast({ message: 'Local session history cleared.', kind: 'info' });
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            theme={theme}
            onNavigate={navigate}
            onSessionComplete={(toolName, detail, sec) =>
              handleSessionComplete('water-eject', toolName, detail, sec)
            }
          />
        );
      case 'tools':
        return (
          <ToolsPage
            history={history}
            onClearHistory={handleClearHistory}
            onNavigate={navigate}
          />
        );
      case 'tool':
        return (
          <ToolDetailPage
            slug={route.slug}
            theme={theme}
            onNavigate={navigate}
            onSessionComplete={(toolName, detail, sec) =>
              handleSessionComplete(route.slug, toolName, detail, sec)
            }
          />
        );
      case 'guides':
        return <GuidesPage onNavigate={navigate} />;
      case 'guide':
        return <GuideDetailPage slug={route.slug} onNavigate={navigate} />;
      case 'faq':
        return <FaqPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      case 'privacy-policy':
      case 'terms':
      case 'disclaimer':
      case 'cookie-policy':
        return <LegalPage docType={route.page} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F1F5F9]">
      <Header currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onNavigate={navigate}
      />
      <Toast
        message={toast?.message ?? null}
        kind={toast?.kind}
        onDismiss={() => setToast(null)}
      />
    </div>
  );
}

export default App;
