import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  Grid3x3,
  Map as MapIcon,
  X,
  Star,
  Phone,
  Clock,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const generateCoords = (baseLatitude, baseLongitude) => {
  const offset = 0.002;
  return {
    lat: baseLatitude + (Math.random() - 0.5) * offset,
    lng: baseLongitude + (Math.random() - 0.5) * offset,
  };
};

const MapPinMarker = ({ umkm, onClick, isActive }) => {
  const baseCoords = { lat: -6.3621, lng: 106.8142 };
  const coords = generateCoords(baseCoords.lat, baseCoords.lng, umkm.id_umkm);

  const latRange = 0.01;
  const lngRange = 0.01;
  const top = ((baseCoords.lat - coords.lat + latRange / 2) / latRange) * 100;
  const left = ((coords.lng - baseCoords.lng + lngRange / 2) / lngRange) * 100;

  return (
    <button
      onClick={onClick}
      className={`absolute transform -translate-x-1/2 -translate-y-full transition-all duration-300 ${
        isActive ? 'z-30 scale-125' : 'z-20 hover:scale-110'
      }`}
      style={{ top: `${top}%`, left: `${left}%` }}
    >
      <div className={`relative ${isActive ? 'animate-bounce' : ''}`}>
        <div
          className={`w-10 h-10 rounded-full shadow-lg flex items-center justify-center ${
            isActive
              ? 'bg-gradient-to-br from-yellow-400 to-orange-500 ring-4 ring-yellow-200'
              : 'bg-gradient-to-br from-blue-500 to-purple-600'
          }`}
        >
          <MapPin className="text-white" size={20} />
        </div>

        {/*Label*/}
        {!isActive && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            {umkm.info_umkm.nama_umkm}
          </div>
        )}
      </div>
    </button>
  );
};

const MapPopupCard = ({ umkm, onClose }) => {
  return (
    <div className="fixed inset-0 z-40 flex items-end md:items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-gray-900 rounded-t-3xl md:rounded-3xl w-full max-w-md shadow-2xl animate-slide-up md:animate-fade-in border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="relative">
          <img
            src={umkm.info_umkm.foto_suasana[0]}
            alt={umkm.info_umkm.nama_umkm}
            className="w-full h-48 object-cover rounded-t-3xl"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/80 backdrop-blur-sm p-2 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-all"
          >
            <X size={20} className="text-gray-800 dark:text-gray-100" />
          </button>

          {/* Distance Badge */}
          <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center backdrop-blur-sm">
            <MapPin size={14} className="mr-1" /> {umkm.info_umkm.distance_m}m
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Category & Rating */}
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded-full text-xs font-bold">
              {umkm.info_umkm.kategori_usaha}
            </span>
            <div className="flex items-center text-yellow-500">
              <Star size={14} className="fill-yellow-500 mr-1" />
              <span className="font-bold text-sm">{umkm.info_umkm.rating}</span>
              <span className="text-gray-400 dark:text-gray-500 text-sm ml-1">
                ({umkm.info_umkm.num_reviews})
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-3">
            {umkm.info_umkm.nama_umkm}
          </h3>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {umkm.info_umkm.description}
          </p>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Clock size={16} className="text-blue-500" />
              <span>{umkm.info_umkm.jam_buka}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Phone size={16} className="text-green-500" />
              <span>{umkm.info_umkm.kontak?.telepon ? 'Ada' : 'N/A'}</span>
            </div>
          </div>

          {/* Price */}
          <div className="text-green-600 dark:text-green-400 font-bold text-lg mb-4">
            {umkm.info_umkm.kisaran_harga}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Link
              to={`/umkm/${umkm.id_umkm}`}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-bold text-center hover:shadow-lg transition-all"
            >
              Lihat Detail
            </Link>
            <a
              href={umkm.info_umkm.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-500 text-white py-3 rounded-lg font-bold text-center hover:bg-green-600 transition-all flex items-center justify-center gap-2"
            >
              <Navigation size={18} />
              Navigasi
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const MapView = ({ umkmData }) => {
  const [activeUmkm, setActiveUmkm] = useState(null);
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'grid'
  const [filterCategory, setFilterCategory] = useState('Semua');

  const categories = ['Semua', ...new Set(umkmData.map((u) => u.info_umkm.kategori_usaha))];

  const filteredData =
    filterCategory === 'Semua'
      ? umkmData
      : umkmData.filter((u) => u.info_umkm.kategori_usaha === filterCategory);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900/40 text-gray-800 dark:text-gray-100 pt-24 pb-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
                Peta UMKM Sekitar UI 🗺️
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Menampilkan {filteredData.length} UMKM di sekitar kampus
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all ${
                  viewMode === 'map'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <MapIcon size={18} />
                Peta
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <Grid3x3 size={18} />
                Grid
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-full font-bold transition-all ${
                  filterCategory === cat
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Map View */}
        {viewMode === 'map' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="relative w-full h-[600px] bg-gradient-to-br from-blue-100 to-purple-100 dark:from-slate-800 dark:to-slate-900">
              {/* Map Background grid */}
              <div className="absolute inset-0 opacity-30">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px',
                  }}
                />
              </div>

              {/* Center Marker (User Location) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-2xl animate-pulse">
                    <Navigation className="text-white" size={32} />
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-900 px-3 py-1 rounded-full text-sm font-bold text-gray-700 dark:text-gray-200 whitespace-nowrap shadow-lg border border-gray-200 dark:border-gray-700">
                    📍 Lokasi Kamu
                  </div>
                </div>
              </div>

              {/* UMKM Pins */}
              {filteredData.map((umkm) => (
                <MapPinMarker
                  key={umkm.id_umkm}
                  umkm={umkm}
                  onClick={() => setActiveUmkm(umkm)}
                  isActive={activeUmkm?.id_umkm === umkm.id_umkm}
                />
              ))}
            </div>
          </div>
        )}

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((umkm) => (
              <Link
                key={umkm.id_umkm}
                to={`/umkm/${umkm.id_umkm}`}
                className="block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48">
                  <img
                    src={umkm.info_umkm.foto_suasana[0]}
                    alt={umkm.info_umkm.nama_umkm}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
                    <MapPin size={14} className="inline mr-1" />
                    {umkm.info_umkm.distance_m}m
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded-full text-xs font-bold">
                      {umkm.info_umkm.kategori_usaha}
                    </span>
                    <div className="flex items-center text-yellow-500 text-sm">
                      <Star size={14} className="fill-yellow-500 mr-1" />
                      {umkm.info_umkm.rating}
                    </div>
                  </div>

                  <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                    {umkm.info_umkm.nama_umkm}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">
                    {umkm.info_umkm.description}
                  </p>

                  <div className="text-green-600 dark:text-green-400 font-bold">
                    {umkm.info_umkm.kisaran_harga}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Popup Card */}
        {activeUmkm && (
          <MapPopupCard umkm={activeUmkm} onClose={() => setActiveUmkm(null)} />
        )}
      </div>
    </div>
  );
};

export default MapView;
