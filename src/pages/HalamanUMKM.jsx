import React, { useState, useMemo } from 'react';
import { Search, ListFilter, Star } from 'lucide-react';
import { umkmData } from '../data/umkmData.js';
import KartuUMKM from '../components/umkm/KartuUMKM.jsx';
import ModalKontak from '../components/umkm/ModalKontak.jsx';

// Ambil semua kategori unik dari data
const allKategori = ['Semua Kategori', ...new Set(umkmData.map(item => item.info_umkm.kategori_usaha))];

const HalamanUMKM = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('jarak');
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
  const [modalData, setModalData] = useState(null);

  const handleBukaModalKontak = (item) => {
    setModalData({
      nama: item.info_umkm.nama_umkm,
      kategori: item.kategori_menu || item.kategori_layanan || [],
      tipe: item.info_umkm.kategori_usaha 
    });
  };

  // Filter & sort
  const filteredAndSortedUMKMs = useMemo(() => {
    let results = [...umkmData];

    if (selectedCategory !== 'Semua Kategori') {
      results = results.filter(item => item.info_umkm.kategori_usaha === selectedCategory);
    }

    if (searchQuery) {
      results = results.filter(item =>
        item.info_umkm.nama_umkm.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (sortBy) {
      case 'jarak':
        results.sort((a, b) => a.info_umkm.distance_m - b.info_umkm.distance_m);
        break;
      case 'jarak_terjauh':
        results.sort((a, b) => b.info_umkm.distance_m - a.info_umkm.distance_m);
        break;
      case 'rating_tertinggi':
        results.sort((a, b) => b.info_umkm.rating - a.info_umkm.rating);
        break;
      case 'rating_terendah':
        results.sort((a, b) => a.info_umkm.rating - b.info_umkm.rating);
        break;
      default:
        results.sort((a, b) => a.info_umkm.distance_m - b.info_umkm.distance_m);
    }

    return results;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br from-yellow-50 via-green-50 to-blue-50
        dark:bg-gradient-to-br dark:from-gray-950 dark:via-slate-900 dark:to-gray-900
        relative pt-24
        text-gray-800 dark:text-gray-100
      "
    >
      {/* --- Konten Halaman --- */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {/* --- Header --- */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4">
              Semua UMKM
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Temukan dan dukung {umkmData.length}+ UMKM di sekitar kita.
            </p>
          </div>

          {/* --- Search & Filter Bar --- */}
          <div
            className="
              sticky top-[80px] z-20
              bg-white/90 dark:bg-gray-900/80
              backdrop-blur-md rounded-2xl shadow-lg p-4 mb-8
              flex flex-col md:flex-row gap-4 items-center
              border border-gray-200 dark:border-gray-700
            "
          >
            {/* Search Bar */}
            <div className="relative flex-grow w-full md:w-auto">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                size={20}
              />
              <input
                type="text"
                placeholder="Cari nama UMKM..."
                className="
                  w-full pl-12 pr-4 py-3 rounded-lg
                  bg-white dark:bg-gray-800
                  border border-gray-300 dark:border-gray-700
                  text-gray-800 dark:text-gray-100
                  placeholder-gray-400 dark:placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-500
                "
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter Kategori */}
            <div className="relative w-full md:w-auto">
              <ListFilter
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                size={18}
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="
                  w-full appearance-none pl-11 pr-8 py-3 rounded-lg font-medium
                  bg-white dark:bg-gray-800
                  border border-gray-300 dark:border-gray-700
                  text-gray-700 dark:text-gray-200
                  focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-500
                "
              >
                {allKategori.map(kategori => (
                  <option key={kategori} value={kategori}>{kategori}</option>
                ))}
              </select>
            </div>

            {/* Filter Urutkan */}
            <div className="relative w-full md:w-auto">
              <Star
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                size={18}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="
                  w-full appearance-none pl-11 pr-8 py-3 rounded-lg font-medium
                  bg-white dark:bg-gray-800
                  border border-gray-300 dark:border-gray-700
                  text-gray-700 dark:text-gray-200
                  focus:outline-none focus:ring-2 focus:ring-green-400 dark:focus:ring-green-500
                "
              >
                <option value="jarak">Jarak Terdekat</option>
                <option value="jarak_terjauh">Jarak Terjauh</option>
                <option value="rating_tertinggi">Rating Tertinggi</option>
                <option value="rating_terendah">Rating Terendah</option>
              </select>
            </div>
          </div>

          {/* --- Grid untuk Kartu --- */}
          {filteredAndSortedUMKMs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedUMKMs.map((item) => (
                <KartuUMKM
                  key={item.id_umkm}
                  data={item}
                  onHubungiClick={() => handleBukaModalKontak(item)}
                />
              ))}
            </div>
          ) : (
            <div
              className="
                col-span-full text-center py-16
                bg-white dark:bg-gray-800
                rounded-2xl shadow border border-gray-200 dark:border-gray-700
              "
            >
              <p className="text-3xl text-gray-400 dark:text-gray-500 mb-4">(·_·)</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                Oops! Tidak Ditemukan
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Tidak ada UMKM yang cocok dengan pencarian Anda.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* --- Render Modal --- */}
      {modalData && (
        <ModalKontak
          data={modalData}
          onClose={() => setModalData(null)}
        />
      )}
    </div>
  );
};

export default HalamanUMKM;
