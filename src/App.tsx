import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { RoutePath } from './data/claireAidData';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { StoriesPage } from './pages/StoriesPage';
import { GalleryPage } from './pages/GalleryPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { DonatePage } from './pages/DonatePage';
import { ContactPage } from './pages/ContactPage';

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return '/';
  if (
    raw === '/about' ||
    raw === '/programs' ||
    raw === '/stories' ||
    raw === '/gallery' ||
    raw === '/get-involved' ||
    raw === '/donate' ||
    raw === '/contact' ||
    raw.startsWith('/programs/') ||
    raw.startsWith('/stories/')
  ) {
    return raw as RoutePath;
  }
  return '/';
}

const PAGE_TITLES: Record<string, string> = {
  '/': 'Claire Aid Foundation — Empowering & Inspiring Vulnerable Communities',
  '/about': 'About & Leadership — Claire Aid Foundation',
  '/programs': 'Programs & Initiatives — Claire Aid Foundation',
  '/stories': 'Stories & Field Journal — Claire Aid Foundation',
  '/gallery': 'Documentary Gallery — Claire Aid Foundation',
  '/get-involved': 'Get Involved & Volunteer — Claire Aid Foundation',
  '/donate': 'Donate & Stewardship — Claire Aid Foundation',
  '/contact': 'Contact Us — Claire Aid Foundation',
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => parseHashRoute());

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const baseKey = currentPath.startsWith('/programs/')
      ? '/programs'
      : currentPath.startsWith('/stories/')
      ? '/stories'
      : currentPath;
    document.title = PAGE_TITLES[baseKey] || PAGE_TITLES['/'];
  }, [currentPath]);

  const navigate = (path: RoutePath) => {
    if (window.location.hash !== `#${path}`) {
      window.location.hash = `#${path}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setCurrentPath(path);
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/programs') {
      return <ProgramsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/programs/')) {
      const slug = currentPath.replace('/programs/', '');
      return <ProgramDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/stories') {
      return <StoriesPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/stories/')) {
      const slug = currentPath.replace('/stories/', '');
      return <StoriesPage selectedSlug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/gallery') {
      return <GalleryPage onNavigate={navigate} />;
    }
    if (currentPath === '/get-involved') {
      return <GetInvolvedPage onNavigate={navigate} />;
    }
    if (currentPath === '/donate') {
      return <DonatePage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
