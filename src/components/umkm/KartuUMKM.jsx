import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowRight, Clock } from 'lucide-react';
import { FavoriteButton } from './FavoriteSystem';
import { isOpenNow } from './SmartRecommendations';

const KartuUMKM = ({ data, onHubungiClick }) => {
  const status = isOpenNow(data.info_umkm.jam_buka);
  const isKuliner = data.info_umkm.kategori_usaha === 'Kuliner' || data.info_umkm.kategori_usaha === 'Warkop';
  const buttonText = isKuliner ? 'Lihat Menu' : 'Lihat Layanan';
  const handleHubungiClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    onHubungiClick(); 
  };
  return (
    <div className="relative group">
      <Link 
        to={`/umkm/${data.id_umkm}`} 
        className="block bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-white/50 dark:border-gray-700 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
      >
        {/* Bagian Gambar */}
        <div 
          className="h-48 w-full bg-cover bg-center relative"
          style={{ backgroundImage: `url(${data.info_umkm.foto_suasana[0]})` }}
        >
          {/* Favorite Button*/}
          <div className="absolute top-3 right-3 z-10 transition-transform">
            <FavoriteButton 
              umkmId={data.id_umkm} 
              className="shadow-lg"
            />
          </div>
          
          {/* Discount Badge*/}
          {data.info_umkm.hasDiscount && (
            <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center animate-pulse">
              🎉 {data.info_umkm.promo_spesial || 'Diskon!'}
            </span>
          )}
          
          {/* Status Badge - Open/Closed */}
          <div className={`absolute top-14 left-3 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
            status.isOpen 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            <div className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-white animate-pulse' : 'bg-white'}`} />
            {status.message}
          </div>
          
          {/* Distance Badge (Umum) */}
          <div className="absolute bottom-3 left-3 text-white">
            <span className="bg-black/50 px-3 py-1 rounded-full text-sm font-semibold flex items-center backdrop-blur-sm">
              <MapPin size={14} className="mr-1" /> {data.info_umkm.distance_m}m
            </span>
          </div>
          
          {/* Rating Badge (Umum) */}
          <div className="absolute bottom-3 right-3">
            <span className="bg-black/50 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center backdrop-blur-sm">
              <Star size={14} className="fill-yellow-400 text-yellow-400 mr-1" />
              {data.info_umkm.rating}
            </span>
          </div>
        </div>
        
        {/*Bagian Konten*/}
        <div className="p-6">
          
          {/* Category Tags */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
              {data.info_umkm.kategori_usaha}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
              {data.info_umkm.tagline}
            </span>
          </div>
          
          {/*Nama dan Rating*/}
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1 pr-2">
              {data.info_umkm.nama_umkm}
            </h3>
            <span className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full font-bold text-sm shrink-0">
              <Star size={14} fill="currentColor" />
              {data.info_umkm.rating.toFixed(1)}
            </span>
          </div>
          
          {/*Description*/}
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 h-10">
            {data.info_umkm.description}
          </p>
          
          {/*Price & Hours*/}
          <div className="flex items-center justify-between mb-4 text-sm">
            <div className="text-green-600 font-bold text-lg">
              {data.info_umkm.kisaran_harga}
            </div>
            <div className="flex items-center text-gray-500 dark:text-gray-400">
              <Clock size={14} className="mr-1" />
              <span className="text-xs">{data.info_umkm.jam_buka}</span>
            </div>
          </div>
          
          {/*Action Buttons */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 bg-gray-900 dark:bg-gray-700 text-white dark:text-gray-100 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors flex items-center justify-center text-center">
              Lihat Detail <ArrowRight size={16} className="ml-1" />
            </div>
            <button
              onClick={handleHubungiClick}
              className="flex-1 bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-green-200 transition-colors flex items-center justify-center text-center"
            >
              {buttonText}
            </button>
          </div>
        </div>
        
      </Link>
    </div>
  );
};

export default KartuUMKM;