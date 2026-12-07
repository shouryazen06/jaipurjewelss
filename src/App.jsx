import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { Toaster } from 'sonner';
import { WishlistProvider } from './context/WishlistContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { HomePage } from './pages/HomePage';
import { GemstonesPage } from './pages/GemstonesPage';
import { GemstoneDetailPage } from './pages/GemstoneDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function FloatingControls() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!showTop) return null;

  return (
    <div className="fixed bottom-5 right-5 z-30">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="btn-tactile flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] shadow-md hover:border-[#31a3a3] hover:text-[#31a3a3]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <WishlistProvider>
        <ScrollToTopOnNavigate />
        <div className="flex min-h-screen flex-col bg-white text-[#111111]">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/gemstones" element={<GemstonesPage />} />
              <Route path="/gemstone/:id" element={<GemstoneDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
        <WishlistDrawer />
        <FloatingControls />
        <Toaster position="bottom-left" richColors />
      </WishlistProvider>
    </HashRouter>
  );
}
