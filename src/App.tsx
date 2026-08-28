import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { ProductsPage } from '@/pages/ProductsPage';
import { AboutPage } from '@/pages/AboutPage';
import { CareersPage } from '@/pages/CareersPage';
import { ContactPage } from '@/pages/ContactPage';
import { type Page } from '@/types';

function App() {
  const [page, setPage] = useState<Page>('home');

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Sync with hash for basic browser back/forward support
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as Page;
    if (hash && ['home', 'products', 'about', 'careers', 'contact'].includes(hash)) {
      setPage(hash);
    }
    const onHashChange = () => {
      const h = window.location.hash.replace('#', '') as Page;
      if (['home', 'products', 'about', 'careers', 'contact'].includes(h)) {
        setPage(h);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', `#${page}`);
  }, [page]);

  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <Navbar current={page} onNavigate={navigate} />
      <main>
        {page === 'home' && <HomePage onNavigate={navigate} />}
        {page === 'products' && <ProductsPage onNavigate={navigate} />}
        {page === 'about' && <AboutPage onNavigate={navigate} />}
        {page === 'careers' && <CareersPage onNavigate={navigate} />}
        {page === 'contact' && <ContactPage />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
