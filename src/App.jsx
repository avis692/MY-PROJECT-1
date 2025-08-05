
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import StorePage from '@/pages/StorePage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import SuccessPage from '@/pages/SuccessPage';
import SalePage from './pages/salepage';
<Route path="/sale" element={<salepage/>}/>
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="store" element={<StorePage />} />
          <Route path="product/:id" element={<ProductDetailPage />} />
          <Route path="success" element={<SuccessPage />} />
          <Route path="sale" element={<SalePage />} /> {/* ✅ FIXED */}
        </Route>
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
