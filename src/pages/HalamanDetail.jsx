import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Star, Clock, Phone, 
  Utensils, Wifi, CheckCircle2, Share2 
} from 'lucide-react';
import { umkmData } from '../data/umkmData';
import { FavoriteButton } from '../components/umkm/FavoriteSystem';
import { ReviewSection } from '../components/umkm/ReviewSystem';
import { isOpenNow } from '../components/umkm/SmartRecommendations';

const HalamanDetail = () => {
  const { id } = useParams();
  const umkm = umkmData.find((item) => item.id_umkm === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!umkm) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">Oops!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            UMKM yang kamu cari tidak ditemukan.
          </p>
          <Link
            to="/"
            className="bg-green-500 text-white px-6 py-3 rounded-full font-bold hover:bg-green-600 transition"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  const { info_umkm } = umkm;
  const googleMapsUrl = info_umkm.googleMapsLink;
  const googleMapsDirectUrl = info_umkm.googleMapsLink;

  const phone = info_umkm.kontak?.telepon || info_umkm.kontak?.customer_service;
  let waLink = null;
  if (phone) {
    const waNumber = phone.replace(/\D/g, '');
    waLink = `https://wa.me/62${waNumber.startsWith('0') ? waNumber.slice(1) : waNumber}`;
  }

  const status = isOpenNow(info_umkm.jam_buka);

  const isFood = ['kuliner', 'warkop'].includes(
    info_umkm.kategori_usaha?.toLowerCase()
  );
  const titleMain = isFood ? 'Menu Andalan' : 'Layanan Andalan';
  const titleList = isFood ? 'Pilihan Menu' : 'Pilihan Layanan';


  const handleShare = async () => {
    const shareData = {
      title: info_umkm.nama_umkm,
      text: `Check out ${info_umkm.nama_umkm} di Depok Local!`,
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link berhasil disalin!');
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors">
      {/* Header Gambar & Navigasi */}
      <div className="relative h-[40vh] md:h-[50vh] bg-gray-900">
        <img 
          src={info_umkm.foto_suasana[0]} 
          alt={info_umkm.nama_umkm} 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
        
        {/* Navigation Buttons */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center safe-area-top">
          <Link
            to="/"
            className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/30 transition-all"
          >
            <ArrowLeft size={24} />
          </Link>
          
          <div className="flex gap-2">
            <div className="bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all">
              <FavoriteButton umkmId={umkm.id_umkm} className="!bg-transparent" />
            </div>
            <button 
              onClick={handleShare}
              className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/30 transition-all"
            >
              <Share2 size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Konten Utama */}
      <main className="container mx-auto px-4 relative -mt-20 z-10 pb-20">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 md:p-10">
          
          {/* Header Info */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-bold">
                  {info_umkm.kategori_usaha}
                </span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm font-medium">
                  {info_umkm.tagline}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 ${
                    status.isOpen 
                      ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                      : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      status.isOpen ? 'bg-green-600 animate-pulse' : 'bg-red-600'
                    }`}
                  />
                  {status.message}
                </span>
                <div className="flex items-center text-yellow-500 bg-yellow-50 dark:bg-yellow-900/30 px-2 py-1 rounded-lg">
                  <Star size={18} className="fill-yellow-500 mr-1" />
                  <span className="font-bold">{info_umkm.rating}</span>
                  <span className="text-gray-400 dark:text-gray-500 text-sm ml-1">
                    ({info_umkm.num_reviews} ulasan)
                  </span>
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight mb-2">
                {info_umkm.nama_umkm}
              </h1>
              
              <div className="flex items-center text-gray-500 dark:text-gray-400">
                <MapPin size={18} className="mr-1 shrink-0" />
                <p className="text-sm md:text-base line-clamp-1">{info_umkm.alamat}</p>
              </div>
            </div>

            {/* Kanan */}
            <div className="flex flex-col items-end gap-3">
              <div className="flex items-center gap-2">
                <FavoriteButton umkmId={umkm.id_umkm} />
                <button 
                  onClick={handleShare}
                  className="hidden md:inline-flex items-center bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-3 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                >
                  <Share2 size={18} className="mr-1" />
                  Bagikan
                </button>
              </div>

              <div className="text-green-600 dark:text-green-400 font-extrabold text-2xl md:text-3xl">
                {info_umkm.kisaran_harga}
              </div>
              {info_umkm.hasDiscount && (
                <span className="inline-block bg-yellow-400 dark:bg-yellow-500 text-yellow-900 dark:text-yellow-100 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
                  🎉 {info_umkm.promo_spesial || 'Diskon Tersedia!'}
                </span>
              )}
            </div>
          </div>

          {/* Deskripsi */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Tentang</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-lg">
              {info_umkm.description}
            </p>
          </div>

          {/* Grid Informasi Detail */}
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {/* Kolom Kiri: Info Praktis */}
            <div className="md:col-span-1 space-y-6">
              <section className="bg-gray-50 dark:bg-gray-700 p-5 rounded-2xl border border-gray-100 dark:border-gray-600">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Clock size={20} className="mr-2 text-blue-600 dark:text-blue-400" /> Jam Operasional
                </h3>
                <p className="text-gray-700 dark:text-gray-300 font-medium text-lg">
                  {info_umkm.jam_buka}
                </p>
              </section>

              <section className="bg-gray-50 dark:bg-gray-700 p-5 rounded-2xl border border-gray-100 dark:border-gray-600">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Phone size={20} className="mr-2 text-green-600 dark:text-green-400" /> Kontak
                </h3>
                <p className="text-gray-700 dark:text-gray-300 font-medium text-lg mb-3">
                  {phone || 'N/A'}
                </p>
                {waLink ? (
                  <a 
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full bg-green-500 text-white py-2 px-4 rounded-xl font-bold hover:bg-green-600 transition"
                  >
                    Hubungi via WhatsApp
                  </a>
                ) : (
                  <button
                    disabled
                    className="flex items-center justify-center w-full bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 py-2 px-4 rounded-xl font-bold cursor-not-allowed"
                  >
                    WhatsApp Tidak Tersedia
                  </button>
                )}
              </section>

              {info_umkm.facilities && info_umkm.facilities.length > 0 && (
                <section>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Wifi size={20} className="mr-2 text-purple-600 dark:text-purple-400" /> Fasilitas
                  </h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {info_umkm.facilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-gray-600 dark:text-gray-300 text-sm bg-white dark:bg-gray-700 p-2 rounded-lg border border-gray-100 dark:border-gray-600"
                      >
                        <CheckCircle2 size={16} className="text-green-500 dark:text-green-400 mr-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Kolom Kanan: Menu/Layanan & Peta */}
            <div className="md:col-span-2 space-y-8">
              {info_umkm.menu_andalan && info_umkm.menu_andalan.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-5 flex items-center">
                    <Utensils size={24} className="mr-2 text-orange-500 dark:text-orange-400" /> {titleMain}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {info_umkm.menu_andalan.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-orange-50 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 px-4 py-3 rounded-xl font-medium text-center border border-orange-100 dark:border-orange-800 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition cursor-default"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {Array.isArray(umkm.kategori_menu) && umkm.kategori_menu.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-5 flex items-center">
                    <Utensils size={24} className="mr-2 text-orange-500 dark:text-orange-400" /> {titleList}
                  </h3>
                  <div className="space-y-4">
                    {umkm.kategori_menu.map((kat, i) => (
                      <div key={i}>
                        <h4 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">{kat.kategori}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {(kat.items || []).slice(0, 6).map((it, j) => (
                            <div
                              key={j}
                              className="bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl px-4 py-3 text-sm text-gray-700 dark:text-gray-200"
                            >
                              {it.nama}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-5 flex items-center">
                  <MapPin size={24} className="mr-2 text-red-500 dark:text-red-400" /> Lokasi
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">{info_umkm.alamat}</p>
                <div className="w-full h-64 md:h-80 bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden shadow-inner">
                  <iframe
                    title="Lokasi UMKM"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight="0"
                    marginWidth="0"
                    src={googleMapsUrl}
                    className="filter grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <a 
                  href={googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center text-blue-600 dark:text-blue-400 font-bold hover:underline"
                >
                  <MapPin size={18} className="mr-1" /> Buka di Google Maps
                </a>
              </section>
            </div>
          </div>

          {/* Review Section */}
          <ReviewSection 
            umkmId={umkm.id_umkm} 
            umkmName={info_umkm.nama_umkm}
          />
        </div>
      </main>

      {/* Floating Action Button (Mobile Only) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden w-full px-4">
        <a 
          href={googleMapsDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition active:scale-95"
        >
          <MapPin size={20} className="mr-2" /> Navigasi ke Lokasi
        </a>
      </div>
    </div>
  );
};

export default HalamanDetail;
