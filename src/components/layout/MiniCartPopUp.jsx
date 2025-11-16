import React, { useEffect } from 'react';
import { useCart } from '../../context/CartContext.jsx';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, ArrowRight } from 'lucide-react';

// Fungsi format harga
const formatHarga = (harga) => {
  if (harga === null || harga === undefined) return '';
  if (harga === 0) return 'Gratis';
  return `Rp ${harga.toLocaleString('id-ID')}`;
};

const MiniCartPopup = () => {
  const { getCheckoutTotalQuantity, getCheckoutTotalPrice, isCheckoutMode } = useCart();
  const totalQuantity = getCheckoutTotalQuantity();
  const totalPrice = getCheckoutTotalPrice();
  
  const location = useLocation();
  const shouldShow = 
    isCheckoutMode &&
    totalQuantity > 0 &&
    location.pathname !== '/keranjang' &&
    location.pathname !== '/checkout';

  if (!shouldShow) {
    return null;
  }
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-[60] animate-fade-in-up">
      <Link 
        to="/checkout" 
        className="flex items-center justify-between p-4 bg-gray-800 text-white rounded-2xl shadow-xl hover:bg-gray-900 transition-all"
      >
        {/* Info Kiri: Jumlah & Ikon */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingCart size={24} />
            <span className="absolute -top-2 -right-3 bg-yellow-400 text-gray-900 font-bold text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {totalQuantity}
            </span>
          </div>
          <span className="font-bold text-lg">{formatHarga(totalPrice)}</span>
        </div>

        {/* Info Kanan: Tombol Beli */}
        <div className="flex items-center gap-2 font-semibold">
          <span>Lihat Checkout</span>
          <ArrowRight size={20} />
        </div>
      </Link>
    </div>
  );
};

export default MiniCartPopup;