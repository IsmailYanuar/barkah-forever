import React, { useState, useMemo } from 'react';
import {
  X,
  Menu as MenuIcon,
  ClipboardList,
  Check,
  Star,
  MessageSquare,
  ShoppingCart,
  ArrowRight,
} from 'lucide-react';

import { useCart } from '../../context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';

// Format harga
const formatHarga = (harga) => {
  if (harga === null || harga === undefined) return '';
  if (harga === 0) return 'Gratis';
  return `Rp ${harga.toLocaleString('id-ID')}`;
};

const getSlug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-');

const ModalKontak = ({ data, onClose }) => {
  if (!data) return null;

  const { addToCart, addToCheckout, enableCheckoutMode } = useCart();
  const navigate = useNavigate();

  const [addedToCart, setAddedToCart] = useState([]);
  const [addedToCheckout, setAddedToCheckout] = useState([]);
  const kategoriList = useMemo(() => {
    if (Array.isArray(data.kategori)) return data.kategori;
    if (Array.isArray(data.kategori_menu)) return data.kategori_menu;
    return [];
  }, [data]);

  const tipeUsaha =
    data.tipe ||
    data.kategori_usaha ||
    data?.info_umkm?.kategori_usaha ||
    '';

  const isKuliner = ['kuliner', 'warkop'].includes(
    String(tipeUsaha).toLowerCase()
  );

  const headerTitle = isKuliner ? 'Pilihan Menu' : 'Pilihan Layanan';
  const HeaderIcon = isKuliner ? MenuIcon : ClipboardList;
  const headerIconClass = isKuliner ? 'text-green-600' : 'text-blue-600';
  const buyButtonText = isKuliner ? 'Beli' : 'Pesan';
  const handleAddToCart = (item) => {
    const uniqueId = `${data.nama}-${item.nama}`;
    const itemToAdd = {
      ...item,
      id: uniqueId,
      umkmNama: data.nama,
      note: '',
    };

    addToCart(itemToAdd);
    setAddedToCart((prev) => [...prev, uniqueId]);
    setTimeout(
      () => setAddedToCart((prev) => prev.filter((id) => id !== uniqueId)),
      900
    );
  };

  const handleBuyNow = (item) => {
    const uniqueId = `${data.nama}-${item.nama}`;
    const itemToAdd = {
      ...item,
      id: uniqueId,
      umkmNama: data.nama,
      note: '',
    };

    addToCheckout(itemToAdd);
    enableCheckoutMode();
    setAddedToCheckout((prev) => [...prev, uniqueId]);
    setTimeout(
      () =>
        setAddedToCheckout((prev) => prev.filter((id) => id !== uniqueId)),
      900
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <HeaderIcon className={headerIconClass} size={20} />
            <h3 className="text-xl font-bold text-gray-900">
              {headerTitle} di {data.nama}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors"
            aria-label="Tutup"
          >
            <X size={24} />
          </button>
        </div>

        {/* Konten */}
        <div className="p-5 overflow-y-auto flex-grow">
          {kategoriList.length === 0 ? (
            <p className="text-center text-gray-600">
              Informasi {isKuliner ? 'menu' : 'layanan'} belum tersedia.
            </p>
          ) : (
            kategoriList.map((kategori, index) => (
              <div key={index} className="mb-6 last:mb-0">
                <h4 className="font-bold text-lg text-gray-800 mb-3">
                  {kategori.kategori}
                </h4>

                <ul className="space-y-4">
                  {(kategori.items || []).map((item, itemIndex) => {
                    const uniqueId = `${data.nama}-${item.nama}`;
                    const isAddedToCart = addedToCart.includes(uniqueId);
                    const isAddedToCheckout =
                      addedToCheckout.includes(uniqueId);

                    const slug = getSlug(item.nama);
                    const imageUrl = `/images/menu/${slug}.jpg`;

                    return (
                      <li
                        key={itemIndex}
                        className="flex items-center justify-between gap-4 border-b pb-4"
                      >
                        {/* Foto */}
                        <img
                          src={imageUrl}
                          onError={(e) => (e.currentTarget.style.display = 'none')}
                          className="w-20 h-20 rounded-lg object-cover border"
                          alt={item.nama}
                          loading="lazy"
                        />

                        {/* Info */}
                        <div className="flex flex-col flex-grow">
                          <span className="font-semibold text-gray-800 text-base">
                            {item.nama}
                          </span>

                          <div className="flex items-center gap-2 text-xs text-gray-500 my-1">
                            <div className="flex items-center gap-1 text-yellow-500">
                              <Star size={14} fill="currentColor" />
                              4.{itemIndex + 3}
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageSquare size={14} />
                              {10 + itemIndex} ulasan
                            </div>
                          </div>

                          <p className="text-xs text-gray-600 mb-1">
                            {item.keterangan || 'Lezat dan recommended!'}
                          </p>

                          <span className="font-mono font-semibold text-green-700 text-base">
                            {formatHarga(item.harga)}
                          </span>
                        </div>

                        {/* Tombol */}
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => handleAddToCart(item)}
                            className={`p-2 w-20 rounded-lg flex items-center justify-center transition \
                              ${
                                isAddedToCart
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                              }
                            `}
                            aria-label="Tambah ke keranjang"
                          >
                            {isAddedToCart ? (
                              <Check size={18} />
                            ) : (
                              <ShoppingCart size={18} />
                            )}
                          </button>

                          <button
                            onClick={() => handleBuyNow(item)}
                            className={`p-2 w-20 rounded-lg flex items-center justify-center transition \
                              ${
                                isAddedToCheckout
                                  ? 'bg-green-600 text-white'
                                  : 'bg-green-600 text-white hover:bg-green-700'
                              }
                            `}
                          >
                            {isAddedToCheckout ? <Check size={18} /> : buyButtonText}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalKontak;