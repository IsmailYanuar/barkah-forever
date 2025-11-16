import React, { useState } from 'react';
import { ChevronDown, Mail, Phone } from 'lucide-react';

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-5 text-left"
      >
        <span className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          {question}
        </span>
        <ChevronDown
          size={24}
          className={`text-green-600 dark:text-green-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <p className="pt-0 pb-5 text-gray-600 dark:text-gray-400">
          {answer}
        </p>
      </div>
    </div>
  );
};

const HalamanTentang = () => {
  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br from-yellow-50 via-green-50 to-blue-50
        dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-900 dark:to-gray-900
        relative pt-24
        text-gray-900 dark:text-gray-100
      "
    >
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* --- Bagian Tentang Kami --- */}
        <section className="text-center mb-20">
          <h1 className="text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Tentang{' '}
            <span className="bg-gradient-to-br from-yellow-400 to-green-500 bg-clip-text text-transparent">
              Depok Local
            </span>
          </h1>

          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Depok Local adalah platform digital yang lahir dari semangat untuk
            menjembatani mahasiswa Universitas Indonesia dengan Usaha Mikro, Kecil,
            dan Menengah (UMKM) yang berada di sekitar kampus. Misi kami adalah
            memberdayakan bisnis lokal sambil memberikan kemudahan akses bagi
            mahasiswa untuk menemukan kebutuhan sehari-hari, dari kuliner lezat
            hingga jasa terpercaya.
          </p>
        </section>

        {/* --- Bagian FAQ --- */}
        <section className="mb-20">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white text-center mb-12">
            Frequently Asked Questions (FAQ)
          </h2>

          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl p-6 md:p-10">
            <FaqItem
              question="Apa itu Depok Local?"
              answer="Depok Local adalah direktori online dan platform pemesanan yang menghubungkan Anda dengan UMKM terbaik di sekitar UI Depok. Anggap kami sebagai teman lokal tepercaya Anda!"
            />
            <FaqItem
              question="Apakah saya bisa memesan langsung dari web ini?"
              answer="Ya! Anda bisa langsung memesan dari UMKM yang telah terintegrasi dengan sistem 'Beli/Pesan' kami. Untuk UMKM lain, kami menyediakan informasi kontak lengkap agar Anda bisa memesan langsung."
            />
            <FaqItem
              question="Bagaimana cara mendaftarkan UMKM saya?"
              answer="Saat ini, kami melakukan kurasi data secara manual. Namun, kami akan segera meluncurkan fitur pendaftaran mandiri. Silakan hubungi kami melalui email jika Anda tertarik."
            />
            <FaqItem
              question="Apakah ada diskon untuk mahasiswa?"
              answer="Tentu saja! Kami bekerja sama dengan banyak UMKM untuk menyediakan promo dan diskon khusus mahasiswa UI. Cukup cari badge 'Diskon Mahasiswa' pada daftar UMKM."
            />
          </div>
        </section>

        {/* --- Bagian Hubungi Kami --- */}
        <section>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white text-center mb-12">
            Hubungi Kami
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Customer Service */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <div className="p-4 bg-green-100 dark:bg-green-900/40 rounded-full mb-4">
                <Mail size={32} className="text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                Customer Service
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Punya pertanyaan atau kendala? Email kami!
              </p>
              <a
                href="mailto:cs@depoklocal.id"
                className="text-lg font-semibold text-green-700 dark:text-green-400 hover:underline"
              >
                cs@depoklocal.id
              </a>
            </div>

            {/* Partner UMKM */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <div className="p-4 bg-blue-100 dark:bg-blue-900/40 rounded-full mb-4">
                <Phone size={32} className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                Partner UMKM
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Ingin mendaftarkan usaha Anda? Hubungi tim kami.
              </p>
              <a
                href="tel:+62211234567"
                className="text-lg font-semibold text-blue-700 dark:text-blue-400 hover:underline"
              >
                (021) 123-4567
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HalamanTentang;
