import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Clock, MapPin, Star, Gift, Zap, TrendingUp, Calendar } from 'lucide-react';

//PromoCard Komponen
const PromoCard = ({ umkm }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyPromo = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const promoText = "MAHASISWAUI";
    navigator.clipboard.writeText(promoText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <Link
      to={`/umkm/${umkm.id_umkm}`}
      className="
        block rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1
        bg-white dark:bg-gray-800
        border-2 border-yellow-200 dark:border-gray-700
        shadow-lg
      "
    >
      {/* Image with Promo Badge */}
      <div className="relative h-48">
        <img
          src={umkm.info_umkm.foto_suasana[0]}
          alt={umkm.info_umkm.nama_umkm}
          className="w-full h-full object-cover"
        />

        {/* Promo Flash Badge */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white px-4 py-2 flex items-center justify-center gap-2 animate-pulse">
          <Zap size={18} className="fill-white" />
          <span className="font-bold text-sm">PROMO AKTIF!</span>
        </div>

        {/* Distance */}
        <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center backdrop-blur-sm">
          <MapPin size={12} className="mr-1" /> {umkm.info_umkm.distance_m}m
        </div>

        {/* Rating */}
        <div className="absolute bottom-3 right-3 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center backdrop-blur-sm">
          <Star size={12} className="fill-yellow-400 text-yellow-400 mr-1" />
          {umkm.info_umkm.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category & Tags */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
            {umkm.info_umkm.kategori_usaha}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold flex items-center bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
            <Gift size={12} className="mr-1" /> Promo
          </span>
        </div>

        {/* Title */}
        <h3 className="font-extrabold text-xl text-gray-900 dark:text-white mb-2">
          {umkm.info_umkm.nama_umkm}
        </h3>

        {/* Promo Details */}
        <div className="
          bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-gray-900 dark:to-gray-800
          border-2 border-yellow-300 dark:border-gray-700
          rounded-xl p-4 mb-3
        ">
          <div className="flex items-start gap-2 mb-2">
            <Tag size={20} className="text-orange-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-1">
                {umkm.info_umkm.promo_spesial}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Khusus mahasiswa UI dengan kartu mahasiswa
              </p>
            </div>
          </div>

          {/* Copy Promo Button */}
          <button
            onClick={handleCopyPromo}
            className={`w-full mt-2 py-2 px-4 rounded-lg font-bold text-sm transition-all ${
              isCopied
                ? 'bg-green-500 text-white'
                : 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500 dark:bg-yellow-500 dark:text-gray-900 dark:hover:bg-yellow-400'
            }`}
          >
            {isCopied ? '✓ Disalin!' : '📋 Salin Kode: MAHASISWAUI'}
          </button>
        </div>

        {/* Price Range */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500 dark:text-gray-400">Harga Normal:</span>
          <span className="text-lg font-bold text-green-600 dark:text-green-400">
            {umkm.info_umkm.kisaran_harga}
          </span>
        </div>

        {/* CTA Button */}
        <div className="flex gap-2">
          <div className="flex-1 bg-gray-900 dark:bg-gray-700 text-white py-3 rounded-lg font-bold text-center hover:bg-gray-800 dark:hover:bg-gray-600 transition-all">
            Lihat Detail
          </div>
        </div>
      </div>
    </Link>
  );
};
const PromoPage = ({ umkmData }) => {
  // Filter UMKM yang punya promo
  const promoUMKMs = umkmData.filter(
    (umkm) => umkm.info_umkm.hasDiscount && umkm.info_umkm.promo_spesial
  );

  const [filter, setFilter] = useState('semua');

  const filteredPromos =
    filter === 'semua'
      ? promoUMKMs
      : promoUMKMs.filter((umkm) => umkm.info_umkm.kategori_usaha === filter);

  const categories = [...new Set(promoUMKMs.map((umkm) => umkm.info_umkm.kategori_usaha))];

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50
        dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-gray-900
        pt-32 pb-20 px-4
        text-gray-800 dark:text-gray-100
      "
    >
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block animate-bounce mb-4">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 p-5 rounded-full">
              <Gift size={50} className="text-white" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4">
            Promo & Diskon Hari Ini 🔥
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Hemat lebih banyak dengan promo spesial mahasiswa!
          </p>

          <div className="inline-flex items-center gap-3 bg-white/90 dark:bg-gray-800/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-gray-200 dark:border-gray-700">
            <TrendingUp className="text-green-500" size={20} />
            <span className="font-bold text-gray-900 dark:text-gray-100">
              {promoUMKMs.length} Promo Aktif
            </span>
            <span className="text-gray-400 dark:text-gray-500">•</span>
            <Clock className="text-blue-500" size={20} />
            <span className="text-gray-600 dark:text-gray-400">
              Update {new Date().toLocaleDateString('id-ID')}
            </span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => setFilter('semua')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              filter === 'semua'
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
            }`}
          >
            🎯 Semua Promo
          </button>

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                filter === category
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Promo Grid */}
        {filteredPromos.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPromos.map((umkm) => (
              <PromoCard key={umkm.id_umkm} umkm={umkm} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-3xl p-12 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
              <Tag size={80} className="mx-auto mb-6 text-gray-300 dark:text-gray-600" />
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                Belum Ada Promo di Kategori Ini
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Coba filter kategori lain atau cek lagi nanti!
              </p>
              <button
                onClick={() => setFilter('semua')}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all"
              >
                Lihat Semua Promo
              </button>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-3xl p-8 text-center">
          <h3 className="text-3xl font-extrabold mb-3">💡 Tips Hemat Maksimal!</h3>
          <p className="text-lg mb-4 opacity-90">
            Jangan lupa tunjukkan kartu mahasiswa saat memesan untuk mendapatkan promo spesial
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <Calendar className="text-yellow-300" size={20} />
              <span className="font-semibold">Update Setiap Hari</span>
            </div>
            <div className="flex items-center gap-2">
              <Gift className="text-yellow-300" size={20} />
              <span className="font-semibold">Hemat hingga 50%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoPage;
