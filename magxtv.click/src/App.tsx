import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router';
import { loadCatalog, type Catalog } from '@/lib/catalog';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import LiveTV from '@/pages/LiveTV';
import Watch from '@/pages/Watch';
import Category from '@/pages/Category';
import MyList from '@/pages/MyList';
import About from '@/pages/About';

interface CatalogState {
  catalog: Catalog | null;
  error: string | null;
}

const CatalogContext = createContext<CatalogState>({ catalog: null, error: null });

export function useCatalog() {
  return useContext(CatalogContext);
}

export default function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCatalog().then(setCatalog).catch((e: Error) => setError(e.message));
  }, []);

  const value = useMemo(() => ({ catalog, error }), [catalog, error]);

  return (
    <CatalogContext.Provider value={value}>
      <HashRouter>
        <div className="flex min-h-screen flex-col bg-[var(--ink)]">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/live-tv" element={<LiveTV />} />
              <Route path="/watch/:id" element={<Watch />} />
              <Route path="/category/:id" element={<Category />} />
              <Route path="/my-list" element={<MyList />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </HashRouter>
    </CatalogContext.Provider>
  );
}
