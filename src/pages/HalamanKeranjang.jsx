import React, { useEffect, useMemo } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Minus, Trash2, ArrowLeft, AlertTriangle } from 'lucide-react';

//format harga
const formatHarga = (harga) => {
  if (harga === null || harga === undefined) return '';
  if (harga === 0) return 'Gratis';
  return `Rp ${harga.toLocaleString('id-ID')}`;
};

const HalamanKeranjang = () => {
  const {
    cartItems,
    addToCart,
    decreaseQuantity,
    getCartTotalPrice,
    disableCheckoutMode,
    moveCartToCheckout,
  } = useCart();

  const totalHarga = getCartTotalPrice();
  const navigate = useNavigate();

  useEffect(() => {
    disableCheckoutMode();
  }, [disableCheckoutMode]);

  const uniqueStores = useMemo(() => {
    const s = new Set(cartItems.map((i) => i.umkmNama).filter(Boolean));
    return Array.from(s);
  }, [cartItems]);

  const hasMultipleStores = uniqueStores.length > 1;

  const handleCheckoutClick = () => {
    if (hasMultipleStores) {
      alert(
        `Keranjang Anda berisi produk dari beberapa UMKM:\n- ${uniqueStores.join(
          '\n- '
        )}\n\nSilakan sisakan produk dari satu UMKM saja sebelum melanjutkan ke pembayaran.`
      );
      return;
    }
    moveCartToCheckout();
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-gray-100 p-4 pt-24 pb-32">
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Link
            to="/"
            className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 transition-colors"
          >
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white ml-4">
            Keranjang Anda
          </h1>
        </div>

        {cartItems.length === 0 ? (
          /* Empty state */
          <div className="text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-10 rounded-lg shadow">
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              Keranjang Anda masih kosong.
            </p>
            <Link
              to="/"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {hasMultipleStores && (
              <div className="flex items-start gap-3 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200 p-4 rounded-lg">
                <AlertTriangle className="mt-0.5 shrink-0" size={18} />
                <div>
                  <p className="font-semibold">Checkout dibatasi 1 UMKM.</p>
                  <p className="text-sm">
                    Saat ini keranjang berisi produk dari beberapa UMKM:
                  </p>
                  <ul className="text-sm list-disc ml-5">
                    {uniqueStores.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className="text-sm mt-2">
                    Hapus produk dari UMKM lain atau simpan untuk nanti, lalu
                    lanjutkan pembayaran.
                  </p>
                </div>
              </div>
            )}

            {/* Daftar Item */}
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-lg shadow"
              >
                <div className="flex-1">
                  <h2 className="font-bold text-lg text-gray-800 dark:text-gray-100">
                    {item.nama}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.umkmNama}
                  </p>
                  <p className="text-lg font-semibold text-green-700 dark:text-green-400 mt-1">
                    {formatHarga(item.harga * item.quantity)}
                  </p>

                  {/* Catatan (jika ada) */}
                  {item.note && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 italic">
                      Catatan: "{item.note}"
                    </p>
                  )}
                </div>

                {/* Kontrol Kuantitas */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(item)}
                    className="
                      p-2 rounded-full transition-colors
                      bg-gray-200 text-gray-700 hover:bg-gray-300
                      dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600
                    "
                    aria-label={item.quantity === 1 ? 'Hapus item' : 'Kurangi jumlah'}
                  >
                    {item.quantity === 1 ? (
                      <Trash2 size={16} className="text-red-500" />
                    ) : (
                      <Minus size={16} />
                    )}
                  </button>

                  <span className="font-bold text-lg w-8 text-center">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => addToCart(item)}
                    className="
                      p-2 rounded-full transition-colors
                      bg-gray-200 text-gray-700 hover:bg-gray-300
                      dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600
                    "
                    aria-label="Tambah jumlah"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}

            {/* Total Belanja */}
            <div className="mt-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium text-gray-700 dark:text-gray-200">
                  Total Harga:
                </span>
                <span className="text-2xl font-bold text-green-700 dark:text-green-400">
                  {formatHarga(totalHarga)}
                </span>
              </div>

              <button
                onClick={handleCheckoutClick}
                disabled={hasMultipleStores}
                className={`
                  w-full text-white font-bold py-3 rounded-lg text-lg hover:shadow-lg transition-all
                  bg-gradient-to-r from-yellow-400 to-green-500
                  focus:outline-none focus:ring-2 focus:ring-green-400
                  ${hasMultipleStores ? 'opacity-60 cursor-not-allowed' : ''}
                `}
                title={
                  hasMultipleStores
                    ? 'Keranjang berisi beberapa UMKM. Sisakan satu UMKM untuk lanjut.'
                    : undefined
                }
              >
                Lanjut ke Pembayaran
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HalamanKeranjang;
