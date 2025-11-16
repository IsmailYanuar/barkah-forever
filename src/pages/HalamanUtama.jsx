import React, { useState, useMemo, useRef } from 'react';
import {
  Search, MapPin, Star, ArrowRight, ListFilter, X, ShoppingCart, TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { umkmData } from '../data/umkmData.js';
import KartuUMKM from '../components/umkm/KartuUMKM.jsx';
import ModalKontak from '../components/umkm/ModalKontak.jsx';
import SmartRecommendations from '../components/umkm/SmartRecommendations.jsx';
import { useCart } from '../context/CartContext.jsx';

const HalamanUtama = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState('default');
  const resultsRef = useRef(null);

  // State untuk modal
  const [modalData, setModalData] = useState(null);

  // Keranjang
  const { getCartTotalQuantity } = useCart();
  const totalQuantity = getCartTotalQuantity();

  // Filter utama
  const filteredUMKMs = useMemo(() => {
    let results = umkmData;

    if (searchQuery) {
      results = results.filter(item =>
        item.info_umkm.nama_umkm.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory !== 'Semua') {
      results = results.filter(item =>
        item.info_umkm.kategori_usaha === selectedCategory
      );
    }
    if (sortBy === 'jarak') {
      results = [...results].sort((a, b) => a.info_umkm.distance_m - b.info_umkm.distance_m);
    } else if (sortBy === 'rating') {
      results = [...results].sort((a, b) => b.info_umkm.rating - a.info_umkm.rating);
    }

    return results;
  }, [searchQuery, selectedCategory, sortBy]);

  // Saran pencarian
  const filteredSuggestions = useMemo(() => {
    if (!searchQuery || !isFocused) return [];
    const pool = umkmData.filter(item =>
      item.info_umkm.nama_umkm.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return pool.slice(0, 5);
  }, [searchQuery, isFocused]);

  // Scroll helper
  const scrollToResults = () => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    scrollToResults();
  };

  const handleCategoryClick = (kategori) => {
    setSelectedCategory(kategori);
    scrollToResults();
  };

  // Hitung kategori
  const categoryCounts = {
    Kuliner: umkmData.filter(item => item.info_umkm.kategori_usaha === 'Kuliner').length,
    Jasa: umkmData.filter(item => item.info_umkm.kategori_usaha === 'Jasa').length,
    Warkop: umkmData.filter(item => item.info_umkm.kategori_usaha === 'Warkop').length,
    Fotokopi: umkmData.filter(item => item.info_umkm.kategori_usaha === 'Fotokopi').length,
  };

  // Modal: kirim data utuh
  const handleBukaModalKontak = (item) => {
    setModalData({
      nama: item.info_umkm.nama_umkm,
      kategori: item.kategori_menu || item.kategori_layanan || [],
      tipe: item.info_umkm.kategori_usaha,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-green-50 to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-black transition-colors">
      {/* Tombol Keranjang */}
      <Link
        to="/keranjang"
        className="fixed bottom-6 right-6 z-30 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all"
      >
        <ShoppingCart size={28} />
        {totalQuantity > 0 && (
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 font-bold text-xs w-6 h-6 flex items-center justify-center rounded-full border-2 border-white dark:border-gray-900">
            {totalQuantity}
          </span>
        )}
      </Link>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full font-semibold text-sm mb-6 animate-shimmer bg-[length:1000px_100%]
                          bg-gradient-to-r from-yellow-200 via-white to-yellow-200 text-yellow-800
                          dark:from-yellow-600 dark:via-yellow-500 dark:to-yellow-600 dark:text-yellow-100">
            ✨ Temukan {umkmData.length}+ UMKM di Sekitar UI Depok
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            Jelajahi, Dukung,<br />
            <span className="bg-gradient-to-br from-yellow-400 to-green-500 bg-clip-text text-transparent">
              Rasakan Lokal
            </span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Platform digital yang menghubungkan mahasiswa dengan UMKM terbaik di sekitar kampus. Dari kopi hangat sampai nasi goreng legendaris! 🔥
          </p>

          {/* Search Bar */}
          <form className="max-w-2xl mx-auto mb-8" onSubmit={handleSearchSubmit}>
            <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-white/50 dark:border-gray-700 rounded-2xl shadow-xl overflow-hidden flex items-center">
              <Search className="ml-6 text-gray-400 dark:text-gray-500" size={24} />
              <input
                type="text"
                placeholder="Cari warung makan, kopi, laundry..."
                className="w-full px-4 py-5 text-lg focus:outline-none bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-yellow-400 to-green-500 text-white px-8 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                Cari
              </button>

              {/* Dropdown Saran */}
              {filteredSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                  {filteredSuggestions.map((item) => (
                    <Link
                      key={item.id_umkm}
                      to={`/umkm/${item.id_umkm}`}
                      className="block px-5 py-3 text-left text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      onClick={() => setIsFocused(false)}
                    >
                      {item.info_umkm.nama_umkm}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </form>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl font-extrabold text-green-600 dark:text-green-400">{umkmData.length}+</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">UMKM Terdaftar</div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl font-extrabold text-yellow-500">100m</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Radius Terdekat</div>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-4xl font-extrabold text-blue-600 dark:text-blue-400">4.7⭐</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Rating Rata-rata</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="kategori" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white text-center mb-4">
            Kategori Populer 🎯
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Pilih sesuai kebutuhan kamu!</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Kuliner */}
            <div
              onClick={() => handleCategoryClick('Kuliner')}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-white/50 dark:border-gray-700 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
            >
              {/* Wrapper agar ikon tidak terpotong */}
              <div className="mx-auto mb-4 w-24 h-24 rounded-xl grid place-items-center">
                <img
                  src="/images/kategori/kuliner.svg"
                  alt="Kuliner"
                  className="max-w-[88%] max-h-[88%] object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">Kuliner</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{categoryCounts.Kuliner} tempat</p>
            </div>

            {/* Warkop */}
            <div
              onClick={() => handleCategoryClick('Warkop')}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-white/50 dark:border-gray-700 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
            >
              <div className="mx-auto mb-4 w-24 h-24 rounded-xl grid place-items-center">
                <img
                  src="/images/kategori/warkop.svg"
                  alt="Warkop"
                  className="max-w-[88%] max-h-[88%] object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">Warkop</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{categoryCounts.Warkop} tempat</p>
            </div>

            {/* Laundry/Jasa */}
            <div
              onClick={() => handleCategoryClick('Jasa')}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-white/50 dark:border-gray-700 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
            >
              <div className="mx-auto mb-4 w-24 h-24 rounded-xl grid place-items-center">
                <img
                  src="/images/kategori/laundry.svg"
                  alt="Laundry"
                  className="max-w-[88%] max-h-[88%] object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">Laundry</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{categoryCounts.Jasa} tempat</p>
            </div>

            {/* Fotokopi */}
            <div
              onClick={() => handleCategoryClick('Fotokopi')}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-white/50 dark:border-gray-700 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
            >
              <div className="mx-auto mb-4 w-24 h-24 rounded-xl grid place-items-center">
                <img
                  src="/images/kategori/fotokopi.svg"
                  alt="Fotokopi"
                  className="max-w-[88%] max-h-[88%] object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">Fotokopi</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{categoryCounts.Fotokopi} tempat</p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Recommendations */}
      <SmartRecommendations umkmData={umkmData} />

      {/* Featured UMKM Section */}
      <section
        id="terdekat"
        ref={resultsRef}
        className="py-16 px-4 bg-white/50 dark:bg-gray-900/50 scroll-mt-20"
      >
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
                {searchQuery ? 'Hasil Pencarian' : 'UMKM Terdekat'} 📍
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Menampilkan {Math.min(filteredUMKMs.length, 6)} dari {umkmData.length} UMKM
              </p>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              {selectedCategory !== 'Semua' && (
                <button
                  onClick={() => setSelectedCategory('Semua')}
                  className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-full font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center"
                >
                  <X size={16} className="mr-1" />
                  {selectedCategory}
                </button>
              )}

              <div className="relative">
                <ListFilter
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-full font-bold focus:outline-none focus:ring-2 focus:ring-green-400"
                >
                  <option value="default">Urutkan</option>
                  <option value="jarak">Jarak Terdekat</option>
                  <option value="rating">Rating Tertinggi</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid Kartu */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUMKMs.length > 0 ? (
              filteredUMKMs.slice(0, 6).map((item) => (
                <KartuUMKM
                  key={item.id_umkm}
                  data={item}
                  onHubungiClick={() => handleBukaModalKontak(item)}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-10">
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  Oops! Tidak ada UMKM yang cocok dengan filter
                </p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-2">
                  "{searchQuery}"
                </p>
              </div>
            )}
          </div>

          {/* CTA link */}
          <div className="text-center mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/semua-umkm"
              className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-green-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all"
            >
              Lihat Semua UMKM ({umkmData.length}+) <ArrowRight size={20} className="ml-2" />
            </Link>
            <Link
              to="/map"
              className="inline-flex items-center bg-gray-700 dark:bg-gray-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all dark:hover:bg-gray-700"
            >
              Lihat Peta Lengkap 🗺️ <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="
          py-20 px-4 
          bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500
          dark:bg-gradient-to-r dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
        "
      >
        <div className="container mx-auto text-center text-white dark:text-gray-100">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 dark:text-white">
            Dapatkan Diskon Eksklusif! 🎉
          </h2>

          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90 dark:text-gray-300">
            Tunjukkan kartu mahasiswa UI kamu dan nikmati berbagai promo menarik dari UMKM favorit
          </p>

          <Link
            to="/promo"
            className="
              inline-block 
              bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-lg 
              hover:shadow-2xl transition-all hover:scale-105
              dark:bg-gray-200 dark:text-purple-700
            "
          >
            Lihat Semua Promo →
          </Link>
        </div>
      </section>

      {/* Modal Kontak */}
      {modalData && (
        <ModalKontak
          data={modalData}
          onClose={() => setModalData(null)}
        />
      )}
    </div>
  );
};

export default HalamanUtama;
