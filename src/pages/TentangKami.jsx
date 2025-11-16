import React from 'react';
import { Heart, Target, Users, Zap, TrendingUp, Award, Sparkles, MapPin } from 'lucide-react';

const TentangKami = () => {
  const stats = [
    { icon: Users, value: '50+', label: 'UMKM Terdaftar', color: 'from-blue-500 to-cyan-500' },
    { icon: MapPin, value: '1km', label: 'Radius Jangkauan', color: 'from-green-500 to-emerald-500' },
    { icon: Heart, value: '1000+', label: 'Pengguna Aktif', color: 'from-pink-500 to-rose-500' },
    { icon: TrendingUp, value: '95%', label: 'Tingkat Kepuasan', color: 'from-purple-500 to-violet-500' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Dukung Lokal',
      description: 'Kami percaya dengan mendukung UMKM lokal, kita turut membangun ekonomi yang lebih kuat dan berkelanjutan.',
      color: 'from-red-400 to-pink-500'
    },
    {
      icon: Target,
      title: 'Mudah & Cepat',
      description: 'Platform yang user-friendly memudahkan mahasiswa menemukan UMKM terdekat hanya dalam hitungan detik.',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Sparkles,
      title: 'Transparansi',
      description: 'Informasi lengkap, rating jujur, dan review asli dari sesama mahasiswa untuk pengalaman terbaik.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Zap,
      title: 'Inovasi',
      description: 'Terus berinovasi menghadirkan fitur-fitur baru untuk menghubungkan mahasiswa dengan UMKM favorit mereka.',
      color: 'from-purple-400 to-pink-500'
    }
  ];

  const team = [
    {
      name: 'Andi Aqsa Mappatunru Marzuki',
      role: 'Founder & Developer',
      description: 'Mahasiswa Ilmu Komputer yang tertarik dengan teknologi dan UMKM lokal.',
      avatar: '👨‍💻'
    },
    {
      name: 'Affandi Shafwan Soleh',
      role: 'Founder & Developer',
      description: 'Mahasiswa Ilmu Komputer yang tertarik dengan teknologi dan UMKM lokal.',
      avatar: '👨‍💻'
    },
    {
      name: 'Ismail Yanuar Anwas',
      role: 'Founder & Developer',
      description: 'Mahasiswa Sistem Informasi yang tertarik dengan teknologi dan UMKM lokal.',
      avatar: '👨‍💻'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-block animate-bounce mb-6">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-6 rounded-full shadow-2xl">
              <Heart size={60} className="text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
            Tentang
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent"> Depok Local</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Platform digital yang menghubungkan mahasiswa UI dengan UMKM terbaik di sekitar kampus. 
            Karena setiap pembelian kecil kamu adalah dukungan besar bagi mereka! 💪
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${stat.color} mb-4`}>
                  <stat.icon size={32} className="text-white" />
                </div>
                <div className="text-4xl font-extrabold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Cerita Kami 📖
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              <strong className="text-gray-900">Depok Local</strong> lahir dari keresahan sederhana seorang mahasiswa UI yang 
              sering kesulitan menemukan tempat makan dan UMKM favorit di sekitar kampus. Terlalu banyak pilihan, 
              tapi informasinya tersebar dan tidak lengkap.
            </p>
            
            <p>
              Dari situlah ide untuk membuat platform yang <strong className="text-yellow-600">mudah diakses</strong>, 
              <strong className="text-green-600"> informatif</strong>, dan <strong className="text-blue-600">mendukung UMKM lokal</strong> mulai 
              terwujud. Kami percaya bahwa teknologi dapat menjembatani mahasiswa dengan pengusaha kecil di sekitar mereka.
            </p>
            
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-orange-400 p-6 rounded-lg my-8">
              <p className="text-xl font-bold text-gray-900 mb-2">
                "Setiap rupiah yang kamu belanjakan di UMKM lokal adalah investasi untuk ekonomi yang lebih baik."
              </p>
              <p className="text-gray-600">- Tim Depok Local</p>
            </div>
            
            <p>
              Kami bukan sekadar platform direktori biasa. Kami adalah <strong className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              komunitas</strong> yang peduli dengan pertumbuhan UMKM dan kenyamanan mahasiswa dalam berbelanja lokal.
            </p>
            
            <p>
              Dengan fitur-fitur seperti <strong>rating real-time</strong>, <strong>rekomendasi personal</strong>, 
              dan <strong>promo eksklusif mahasiswa</strong>, kami terus berinovasi untuk memberikan pengalaman terbaik.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Nilai-Nilai Kami 🌟
            </h2>
            <p className="text-xl text-gray-600">
              Prinsip yang membimbing setiap langkah kami
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-opacity-100"
                style={{ borderTopColor: `transparent` }}
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${value.color} mb-4`}>
                  <value.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Tim Kami 👥
            </h2>
            <p className="text-xl text-gray-600">
              Orang-orang di balik layar yang membuat ini semua terjadi
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-7xl mb-4">{member.avatar}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <div className="inline-block px-4 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-3xl p-12 text-white text-center shadow-2xl">
            <Award size={60} className="mx-auto mb-6" />
            <h2 className="text-4xl font-extrabold mb-6">
              Misi Kami
            </h2>
            <p className="text-xl leading-relaxed mb-8">
              Menjadi jembatan terpercaya yang menghubungkan mahasiswa dengan UMKM lokal, 
              membantu keduanya tumbuh dan berkembang bersama dalam ekosistem yang saling menguntungkan.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full font-bold">
                🎯 Kemudahan Akses
              </div>
              <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full font-bold">
                💡 Inovasi Berkelanjutan
              </div>
              <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full font-bold">
                🤝 Kolaborasi Kuat
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
            Mari Bergabung! 🚀
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Jadilah bagian dari gerakan untuk mendukung UMKM lokal dan nikmati berbagai keuntungan eksklusif!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="/"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all hover:scale-105"
            >
              Mulai Jelajahi
            </a>
            <a 
              href="/promo"
              className="bg-white text-gray-900 border-2 border-gray-300 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all hover:scale-105"
            >
              Lihat Promo
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default TentangKami;