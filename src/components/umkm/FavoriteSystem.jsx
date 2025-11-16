import React, { useState, useEffect } from 'react';
import { Heart, Trash2, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    try {
      const saved = localStorage.getItem('umkm_favorites');
      if (saved) setFavorites(JSON.parse(saved));
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const saveFavorites = (newFavorites) => {
    try {
      localStorage.setItem('umkm_favorites', JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const addFavorite = (umkmId) => {
    if (!favorites.includes(umkmId)) {
      const newFavorites = [...favorites, umkmId];
      saveFavorites(newFavorites);
      return true;
    }
    return false;
  };

  const removeFavorite = (umkmId) => {
    const newFavorites = favorites.filter((id) => id !== umkmId);
    saveFavorites(newFavorites);
  };

  const isFavorite = (umkmId) => favorites.includes(umkmId);

  const toggleFavorite = (umkmId) => {
    if (isFavorite(umkmId)) {
      removeFavorite(umkmId);
      return false;
    } else {
      addFavorite(umkmId);
      return true;
    }
  };

  return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite };
};

export const FavoriteButton = ({ umkmId, className = '' }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [isAnimating, setIsAnimating] = useState(false);
  const isFav = isFavorite(umkmId);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(umkmId);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <button
      onClick={handleClick}
      className={`
        p-2 rounded-full transition-all duration-300 
        ${isFav 
          ? 'bg-red-200 text-red-600 hover:bg-red-300 dark:bg-red-900/40 dark:text-red-400 dark:hover:bg-red-800'
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-red-500 dark:bg-gray-800 dark:text-gray-500 dark:hover:bg-gray-700'
        }
        ${isAnimating ? 'scale-125' : 'scale-100'}
        ${className}
      `}
      aria-label={isFav ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}
    >
      <Heart size={20} className={`transition-all ${isFav ? 'fill-red-500 dark:fill-red-400' : ''}`} />
    </button>
  );
};

const FavoriteCard = ({ umkm, onRemove }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-gray-900/40 overflow-hidden hover:shadow-2xl transition-all duration-300">
      <Link to={`/umkm/${umkm.id_umkm}`} className="block">
        
        {/* IMAGE */}
        <div className="relative h-48">
          <img
            src={umkm.info_umkm.foto_suasana[0]}
            alt={umkm.info_umkm.nama_umkm}
            className="w-full h-full object-cover"
          />

          {/* Remove Favorite */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onRemove(umkm.id_umkm);
            }}
            className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all"
          >
            <Trash2 size={18} />
          </button>

          {/* Distance Badge */}
          <div className="absolute bottom-3 left-3 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
            <MapPin size={14} className="mr-1" /> {umkm.info_umkm.distance_m}m
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-5">

          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
              {umkm.info_umkm.kategori_usaha}
            </span>
            <div className="flex items-center text-yellow-500 dark:text-yellow-400">
              <Star size={14} className="fill-yellow-500 dark:fill-yellow-400 mr-1" />
              <span className="font-bold text-sm">{umkm.info_umkm.rating}</span>
            </div>
          </div>

          <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
            {umkm.info_umkm.nama_umkm}
          </h3>

          <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
            {umkm.info_umkm.description}
          </p>

          <div className="text-green-600 dark:text-green-400 font-bold text-lg">
            {umkm.info_umkm.kisaran_harga}
          </div>

        </div>
      </Link>
    </div>
  );
};

export const FavoritesPage = ({ umkmData }) => {
  const { favorites, removeFavorite } = useFavorites();

  const favoriteUMKMs = umkmData.filter((umkm) =>
    favorites.includes(umkm.id_umkm)
  );

  return (
    <div className="
      min-h-screen 
      bg-gradient-to-br from-pink-50 via-red-50 to-orange-50 
      dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-gray-900
      pt-32 pb-20 px-4
      text-gray-900 dark:text-gray-100
    ">
      <div className="container mx-auto">

        {/* HEADER */}
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-red-100 dark:bg-red-900/40 rounded-full mb-4">
            <Heart size={40} className="text-red-500 fill-red-500 dark:text-red-400 dark:fill-red-400" />
          </div>

          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            UMKM Favorit Kamu 💝
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-400">
            {favoriteUMKMs.length === 0
              ? 'Belum ada UMKM favorit. Yuk mulai tambahkan!'
              : `Kamu punya ${favoriteUMKMs.length} UMKM favorit`}
          </p>
        </div>

        {/* GRID */}
        {favoriteUMKMs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteUMKMs.map((umkm) => (
              <FavoriteCard key={umkm.id_umkm} umkm={umkm} onRemove={removeFavorite} />
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="text-center py-20">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-3xl p-12 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
              <Heart size={80} className="mx-auto mb-6 text-gray-300 dark:text-gray-600" />
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                Belum Ada Favorit
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Klik ikon hati ❤️ di UMKM yang kamu suka untuk menambahkannya ke sini!
              </p>

              <Link
                to="/"
                className="inline-block bg-gradient-to-r from-yellow-400 to-green-500 text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all"
              >
                Jelajahi UMKM
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default FavoritesPage;
