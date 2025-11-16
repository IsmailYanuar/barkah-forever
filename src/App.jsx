import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import { umkmData } from './data/umkmData.js';
import Navbar from './components/layout/Navbar.jsx';
import MiniCartPopup from './components/layout/MiniCartPopUp.jsx';
import HalamanUtama from './pages/HalamanUtama.jsx';
import HalamanDetail from './pages/HalamanDetail.jsx';
import HalamanKeranjang from './pages/HalamanKeranjang.jsx';
import HalamanInfoBeliDetail from './pages/HalamanInfoBeliDetail.jsx';
import HalamanUMKM from './pages/HalamanUMKM.jsx';
import HalamanTentang from './pages/HalamanTentang.jsx';
import MapView from './components/umkm/MapView.jsx';
import PromoPage from './components/umkm/PromoPage.jsx';
import FavoritesPage from './components/umkm/FavoriteSystem.jsx';
import HalamanInvoice from './pages/HalamanInvoice.jsx';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-white text-slate-800 dark:bg-gray-950 dark:text-slate-100 transition-colors">
          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<HalamanUtama />} />
              <Route path="/umkm/:id" element={<HalamanDetail />} />

              {/* --- Rute Keranjang & Checkout --- */}
              <Route path="/keranjang" element={<HalamanKeranjang />} />
              <Route path="/checkout" element={<HalamanInfoBeliDetail />} />

              {/* --- Rute Halaman UMKM & Tentang --- */}
              <Route path="/semua-umkm" element={<HalamanUMKM />} />
              <Route path="/tentang" element={<HalamanTentang />} />

              {/* --- Rute Baru --- */}
              <Route path="/map" element={<MapView umkmData={umkmData} />} />
              <Route path="/promo" element={<PromoPage umkmData={umkmData} />} />
              <Route path="/favorites" element={<FavoritesPage umkmData={umkmData} />} />

              {/* --- Rute Redirect --- */}
              <Route path="/categories" element={<MapView umkmData={umkmData} />} />
              <Route path="/terdekat" element={<HalamanUtama />} />
                <Route path="/invoice" element={<HalamanInvoice />} />
            </Routes>
          </main>
          <MiniCartPopup />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
