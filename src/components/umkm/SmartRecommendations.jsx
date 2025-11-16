import React, { useState, useEffect } from 'react';
import { Clock, TrendingUp, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const isOpenNow = (jamBuka) => {
  if (!jamBuka) return { isOpen: false, message: 'Jam tidak tersedia' };
  
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour * 60 + currentMinute;
  
  // Handle 24 hours
  if (jamBuka.toLowerCase().includes('24 jam') || jamBuka.toLowerCase().includes('buka 24 jam')) {
    return { isOpen: true, message: 'Buka 24 Jam' };
  }
  
  // Parse jam buka
  const timeMatch = jamBuka.match(/(\d+)\.(\d+)\s*-\s*(\d+)\.(\d+)/);
  if (!timeMatch) return { isOpen: false, message: 'Format jam tidak valid' };
  
  const [, openHour, openMin, closeHour, closeMin] = timeMatch;
  const openTime = parseInt(openHour) * 60 + parseInt(openMin);
  const closeTime = parseInt(closeHour) * 60 + parseInt(closeMin);
  
  const isOpen = currentTime >= openTime && currentTime <= closeTime;
  
  return {
    isOpen,
    message: isOpen ? 'Buka Sekarang' : 'Tutup'
  };
};

// Calculate trending score based on rating and reviews
const getTrendingScore = (umkm) => {
  const rating = umkm.info_umkm.rating || 0;
  const reviews = umkm.info_umkm.num_reviews || 0;
  const distance = umkm.info_umkm.distance_m || 1000;
  
  return (rating * 10 + Math.log(reviews + 1) * 5) / (distance / 100);
};

const RecommendationCard = ({ umkm, reason }) => {
  const status = isOpenNow(umkm.info_umkm.jam_buka);
  
  return (
    <Link
      to={`/umkm/${umkm.id_umkm}`}
      className="block bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image Section */}
      <div className="relative h-40">
        <img
          src={umkm.info_umkm.foto_suasana[0]}
          alt={umkm.info_umkm.nama_umkm}
          className="w-full h-full object-cover"
        />

        {/* Status Badge */}
        <div
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
            status.isOpen ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
          }`}
        >
          <div className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-white animate-pulse' : 'bg-white'}`} />
          {status.message}
        </div>

        {/* Reason Badge */}
        <div className="absolute bottom-3 left-3 bg-yellow-400 dark:bg-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
          {reason}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">
          {umkm.info_umkm.nama_umkm}
        </h3>

        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded-full text-xs font-semibold">
            {umkm.info_umkm.kategori_usaha}
          </span>
          <div className="flex items-center text-yellow-500 text-xs">
            <Star size={14} className="fill-yellow-500 mr-1" />
            <span className="font-bold">{umkm.info_umkm.rating}</span>
            <span className="text-gray-400 dark:text-gray-400 ml-1">
              ({umkm.info_umkm.num_reviews})
            </span>
          </div>
        </div>

        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-2">
          <MapPin size={14} className="mr-1" />
          <span>{umkm.info_umkm.distance_m}m</span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
          {umkm.info_umkm.description}
        </p>

        <div className="mt-3 text-green-600 dark:text-green-400 font-bold">
          {umkm.info_umkm.kisaran_harga}
        </div>
      </div>
    </Link>
  );
};

const SmartRecommendations = ({ umkmData, currentCategory = null }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [activeTab, setActiveTab] = useState('terdekat');

  useEffect(() => {
    generateRecommendations();
  }, [activeTab, umkmData, currentCategory]);

  const generateRecommendations = () => {
    let filtered = [...umkmData];
    let reason = '';

    switch (activeTab) {
      case 'terdekat':
        filtered = filtered
          .sort((a, b) => a.info_umkm.distance_m - b.info_umkm.distance_m)
          .slice(0, 3);
        reason = '🎯 Terdekat';
        break;

      case 'trending':
        filtered = filtered
          .sort((a, b) => getTrendingScore(b) - getTrendingScore(a))
          .slice(0, 3);
        reason = '🔥 Trending';
        break;

      case 'buka-sekarang':
        filtered = filtered
          .filter((umkm) => isOpenNow(umkm.info_umkm.jam_buka).isOpen)
          .sort((a, b) => a.info_umkm.distance_m - b.info_umkm.distance_m)
          .slice(0, 3);
        reason = '⏰ Buka Sekarang';
        break;

      case 'rating-tinggi':
        filtered = filtered
          .sort((a, b) => b.info_umkm.rating - a.info_umkm.rating)
          .slice(0, 3);
        reason = '⭐ Rating Tertinggi';
        break;

      default:
        break;
    }

    setRecommendations(filtered.map((umkm) => ({ umkm, reason })));
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-900">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Rekomendasi Untuk Kamu ✨
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Dipilih khusus berdasarkan preferensi dan lokasi kamu
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => setActiveTab('terdekat')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeTab === 'terdekat'
                ? 'bg-gradient-to-r from-yellow-400 to-green-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:border dark:border-gray-700'
            }`}
          >
            📍 Terdekat
          </button>

          <button
            onClick={() => setActiveTab('trending')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeTab === 'trending'
                ? 'bg-gradient-to-r from-yellow-400 to-green-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:border dark:border-gray-700'
            }`}
          >
            🔥 Trending
          </button>

          <button
            onClick={() => setActiveTab('buka-sekarang')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeTab === 'buka-sekarang'
                ? 'bg-gradient-to-r from-yellow-400 to-green-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:border dark:border-gray-700'
            }`}
          >
            ⏰ Buka Sekarang
          </button>

          <button
            onClick={() => setActiveTab('rating-tinggi')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeTab === 'rating-tinggi'
                ? 'bg-gradient-to-r from-yellow-400 to-green-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:border dark:border-gray-700'
            }`}
          >
            ⭐ Rating Tertinggi
          </button>
        </div>

        {/* Recommendation Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {recommendations.length > 0 ? (
            recommendations.map(({ umkm, reason }) => (
              <RecommendationCard key={umkm.id_umkm} umkm={umkm} reason={reason} />
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-600 dark:text-gray-400">
              Tidak ada rekomendasi tersedia saat ini.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SmartRecommendations;
