import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { StorageSolutionsPage } from './pages/StorageSolutionsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { QualityStandardsPage } from './pages/QualityStandardsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<StorageSolutionsPage />} />
          <Route path="/storage-solutions" element={<Navigate to="/products" replace />} />
          <Route path="/distribution" element={<FacilitiesPage />} />
          <Route path="/facilities" element={<Navigate to="/distribution" replace />} />
          <Route path="/quality-standards" element={<QualityStandardsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
