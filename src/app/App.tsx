import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

type Page = 'home' | 'products' | 'product-detail' | 'about' | 'contact';

interface NavigationState {
  page: Page;
  productId?: string;
  category?: string;
  subcategory?: string;
}

export default function App() {
  const [navState, setNavState] = useState<NavigationState>({ page: 'home' });
  const [history, setHistory] = useState<NavigationState[]>([{ page: 'home' }]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navState]);

  const handleNavigate = (
    page: Page,
    categoryOrProductId?: string,
    subcategory?: string
  ) => {
    let newState: NavigationState;
    
    if (page === 'product-detail') {
      newState = { page, productId: categoryOrProductId };
    } else if (page === 'products') {
      newState = { page, category: categoryOrProductId, subcategory };
    } else {
      newState = { page };
    }

    setNavState(newState);
    setHistory([...history, newState]);
  };

  const handleBack = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setNavState(newHistory[newHistory.length - 1]);
    } else {
      handleNavigate('products');
    }
  };

  const renderPage = () => {
    switch (navState.page) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      
      case 'products':
        return (
          <ProductsPage
            onNavigate={handleNavigate}
            initialCategory={navState.category}
            initialSubcategory={navState.subcategory}
          />
        );
      
      case 'product-detail':
        return (
          <ProductDetailPage
            productId={navState.productId || ''}
            onNavigate={(page) => handleNavigate(page as Page)}
            onBack={handleBack}
          />
        );
      
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      
      case 'contact':
        return <ContactPage />;
      
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation
        currentPage={navState.page}
        onNavigate={handleNavigate}
      />
      
      <main className="flex-1">
        {renderPage()}
      </main>
      
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
