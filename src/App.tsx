import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CollectionProvider } from './context/CollectionContext';
import { CommunityProvider } from './context/CommunityContext';
import { FiltersProvider } from './context/FiltersContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import CollectionPage from './pages/Collection';
import CommunityPage from './pages/Community';
import MarketplacePage from './pages/Marketplace';
import PostDetailsPage from './pages/PostDetails';
import ProductDetailsPage from './pages/ProductDetails';
import { Toaster } from './components/common/Toaster';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <CollectionProvider>
          <CommunityProvider>
            <FiltersProvider>
              <BrowserRouter>
                <Routes>
                  <Route element={<DashboardLayout />}>
                    <Route index element={<Navigate to="/marketplace" replace />} />
                    <Route path="/marketplace" element={<MarketplacePage />} />
                    <Route path="/marketplace/:productId" element={<ProductDetailsPage />} />
                    <Route path="/community" element={<CommunityPage />} />
                    <Route path="/community/:postId" element={<PostDetailsPage />} />
                    <Route path="/collection" element={<CollectionPage />} />
                    <Route path="*" element={<Navigate to="/marketplace" replace />} />
                  </Route>
                </Routes>
              </BrowserRouter>
            </FiltersProvider>
          </CommunityProvider>
        </CollectionProvider>
        <Toaster />
      </ToastProvider>
    </ThemeProvider>
  );
}