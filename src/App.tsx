import React, { useCallback, useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { RoutePath, routesMeta } from './data/raveoley';
import { AboutPage } from './pages/AboutPage';
import { ClipsPage } from './pages/ClipsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/clips' || clean === '/about' || clean === '/contact') {
    return clean;
  }
  return '/';
}

export function App() {
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
  const [hash, setHash] = useState<string>(() => window.location.hash);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      setHash(window.location.hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = routesMeta[route];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', meta.canonical);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.canonical);
  }, [route]);

  const navigate = useCallback((target: string) => {
    const url = new URL(target, window.location.origin);
    const nextRoute = normalizeRoute(url.pathname);
    const nextHash = url.hash;

    if (url.pathname + url.hash !== window.location.pathname + window.location.hash) {
      window.history.pushState({}, '', `${nextRoute}${nextHash}`);
    }

    setRoute(nextRoute);
    setHash(nextHash);

    if (!nextHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader currentPath={route} onNavigate={navigate} />

      <main id="main" tabIndex={-1}>
        {route === '/' && <HomePage onNavigate={navigate} hash={hash} />}
        {route === '/clips' && <ClipsPage onNavigate={navigate} hash={hash} />}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage />}
      </main>

      <SiteFooter onNavigate={navigate} />
    </>
  );
}
