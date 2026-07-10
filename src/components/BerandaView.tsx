import React from 'react';
import { motion } from 'motion/react';
import { Users, Home, BookOpen, Leaf, ArrowRight, FileText, Sparkles } from 'lucide-react';

interface BerandaViewProps {
  setCurrentTab: (tab: string) => void;
}

export default function BerandaView({ setCurrentTab }: BerandaViewProps) {
  // Stats items with icons
  const stats = [
    { label: 'Total Penduduk', value: '4,285 Jiwa', detail: 'Sensus Terbaru', icon: Users, color: 'text-[#CCFF00] border-white/10' },
    { label: 'Kepala Keluarga', value: '1,120 KK', detail: 'Tersebar di 4 Dusun', icon: Home, color: 'text-[#CCFF00] border-white/10' },
    { label: 'Tingkat Literasi', value: '85%', detail: 'Melek Aksara & Digital', icon: BookOpen, color: 'text-[#CCFF00] border-white/10' },
    { label: 'Lahan Produktif', value: '324 Ha', detail: 'Sawah & Perkebunan', icon: Leaf, color: 'text-[#CCFF00] border-white/10' },
  ];

  // News items
  const news = [
    {
      title: 'Musrenbangdes 2024: Prioritaskan Pembangunan Jalan dan Sanitasi Dusun',
      date: '12 Mei 2026',
      category: 'Pembangunan',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIkMu74K27Olx1iQ7WAsLmx7c2QA81s0BkIBC-VunL2Gt9ITSZbTwOlNb7uYMhGlMFYVDBNXOSdwakoiCcHJcEIjqaEYWTO_nKzEu7cEtD0cX0FGfTRv9IO5zPN1NVzqJ_GFXxbGsOjUDmgDeenAxK3EkUDDFRD0GzPwGvmI3g75cvNIzUwzj0X07bIIhKK1xaTbK7GowDUGmiosLCE6e7yiPKifSZ4Y0S96O4tVXyWCjDCDCPz4xp',
      summary: 'Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) tahun ini resmi menyepakati alokasi dana desa difokuskan pada pembenahan irigasi pertanian serta sanitasi lingkungan.',
    },
    {
      title: 'Pekan Imunisasi Nasional di Posyandu Melati: Targetkan 150 Balita Terlindungi',
      date: '08 Mei 2026',
      category: 'Kesehatan',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjsUHH-CMqyuF7sE_stL3RLv4BqjXhvKgXCrZDWx7wxMnnz1MLSuvxcywIGJXtzrj1VZjxtplocb4y4akFyMUMtjj7lgWnPdq15iM0yyHkw60DXZLkM0SDT9sSSpwdlxCGNJc-I8baiLg7tBDirA7HborwKxNJT80Gv1u9R2jGWlKPPrf5i5DX3iGDMujmvDzSAqy8vxzXY65p88J8bUHfj8NOdXt9RoNhJzxRbJRpF7FbjuU2Iabv',
      summary: 'Kader kesehatan Posyandu Melati bekerja sama dengan Puskesmas setempat menggelar imunisasi polio gratis guna menjamin tumbuh kembang balita Desa Jadimulya yang sehat.',
    },
    {
      title: 'Pojok Baca Digital Desa Resmi Beroperasi, Tingkatkan Minat Literasi Anak-Anak',
      date: '02 Mei 2026',
      category: 'Pendidikan',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxqgaVMqaaVvKRqp5sVpMt6o6g4ylvNIDMVxTD4hqe1efJ2qNtRNX9efj60_E951xwOFVdhmeJjvogjyCVRsohcbtYX5AzRolVwwta31PK5bI54Wq-1VIzXCczjrcL0UjLqb-M_knu3n1_Zl8v7lAYA6BShkZbAlQ6nPGBOt0rKKzO8_8XTMMxvs8g7munALp0pgyJlc7S6W53ZgGE1fk8ON8QaEZl_WA2GH06_VY0APDrWKY8ooSK',
      summary: 'Fasilitas perpustakaan digital bantuan Pemprov kini dapat diakses gratis oleh warga. Dilengkapi 10 unit tablet pintar, buku elektronik interaktif, dan akses internet cepat.',
    },
  ];

  return (
    <div className="space-y-24 pb-16">
      
      {/* Hero Section */}
      <div className="relative min-h-[550px] lg:h-[650px] flex items-center justify-center overflow-hidden border-b border-white/10">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxUEY5_2dejPGrFzuRv14fcWCapleDNN4ex3-gyCqRrobJdAC3eqaSfbYsbzVIl99dQjdlhtSf3sLFaGBd9hxdi1jd1O8TnXs1kazmhcHAjQUFakQDf-LJS_jDNCI3eNmzqDNNuX7li8_3H9EsjYn-Y5y09BzGa0CaVdI1dTvTDLd_0KKGkzU-xS_L4sSKu7WmQLFqgZK-xskpfI_N_CI1pDsqaFUaSB5c8h4DdEE3mGhu2yde62Xo" 
            alt="Pemandangan Desa Jadimulya" 
            className="w-full h-full object-cover object-center filter brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-[#CCFF00]/10 border border-[#CCFF00]/30 px-3.5 py-1.5 rounded-none text-xs font-semibold text-[#CCFF00] uppercase tracking-widest font-mono"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kecamatan Sukamaju - Jawa Tengah</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold tracking-tight leading-tight text-white"
          >
            DESA JADIMULYA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl sm:text-2xl font-serif italic text-zinc-300 font-light"
          >
            "Membangun Masa Depan Dari Akar Tradisi"
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed font-light"
          >
            Selamat datang di portal informasi resmi Desa Jadimulya. Wadah transparansi publik, kemudahan pelayanan administrasi mandiri, dan ruang pelestarian kebudayaan luhur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => setCurrentTab('layanan')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#CCFF00] hover:bg-[#b5e600] text-black px-7 py-3.5 rounded-none font-mono uppercase tracking-wider font-bold transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-lg shadow-[#CCFF00]/10"
            >
              <FileText className="w-4 h-4" />
              <span>Layanan Mandiri Warga</span>
            </button>
            <button
              onClick={() => setCurrentTab('potensi')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-[#CCFF00] px-7 py-3.5 rounded-none font-mono uppercase tracking-wider font-semibold transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <span>Jelajahi Potensi Desa</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Stats Section: Jadimulya Dalam Angka */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <p className="text-xs uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Statistik Cepat</p>
          <h2 className="text-3xl font-serif font-bold text-white tracking-tight">Jadimulya Dalam Angka</h2>
          <div className="w-12 h-0.5 bg-[#CCFF00] mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#121212] border border-white/10 p-6 rounded-none flex items-center space-x-4 group"
              >
                <div className={`p-4 rounded-none border border-white/10 bg-black/50 ${stat.color} transition-colors duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-400 font-sans">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-0.5 tracking-tight font-mono">{stat.value}</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5 font-light">{stat.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bento Grid: Potensi Desa Unggulan */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <p className="text-xs uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Komoditas & Unggulan</p>
          <h2 className="text-3xl font-serif font-bold text-white tracking-tight">Potensi Desa Unggulan</h2>
          <div className="w-12 h-0.5 bg-[#CCFF00] mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Anyaman Bambu (Large Left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-[#121212] rounded-none overflow-hidden border border-white/10 flex flex-col md:flex-row"
          >
            <div className="md:w-1/2 h-64 md:h-auto relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVlnqJLv55RNgFAdB6FT3AC9lKUxsMuPH1vbFtoauyc-pLy0hYH2dJ8y2w930cHDvIUuhBI73spiPr5gPn96gEfTonvCJpxdChsXB6z347RSJLxQoS7SbHwQZmsTv95wiP8YfKtMfOM5MYRfPSGNdjYdc1Z3k8h_cDvQLxg1P8-nygjXAfvgKNWOnnIDnQxi26ooFafsxBxEsmiI2P9l1Y-fddaur98iCede_RECdA-vSlibqwq6An" 
                alt="Seni Anyaman Bambu Tradisional" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-[#CCFF00] text-black text-[10px] uppercase font-mono tracking-wider font-bold px-2.5 py-1 rounded-none">
                UMKM Kerajinan
              </span>
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-white">Seni Anyaman Bambu Tradisional</h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Sentra anyaman bambu kami menghasilkan produk peralatan rumah tangga, hampers premium, hingga dekorasi artistik bernilai ekspor tinggi yang dikerjakan manual oleh seniman lokal.
                </p>
              </div>
              <button
                onClick={() => setCurrentTab('potensi')}
                className="inline-flex items-center text-xs font-bold text-[#CCFF00] hover:text-white space-x-1 hover:translate-x-1 transition-all duration-200 cursor-pointer text-left uppercase font-mono tracking-wider"
              >
                <span>Lihat Koleksi UMKM</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Card 2: Ekowisata Hutan Pinus (Small Right Top) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#121212] border border-white/10 rounded-none p-8 text-white flex flex-col justify-between h-80 relative overflow-hidden"
          >
            {/* Ambient Background decoration */}
            <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-[#CCFF00]/5 blur-3xl"></div>
            
            <div className="space-y-3 z-10">
              <span className="bg-black text-[#CCFF00] text-[10px] uppercase font-mono tracking-wider font-bold px-2.5 py-1 rounded-none border border-[#CCFF00]/30 inline-block">
                Ekowisata
              </span>
              <h3 className="text-2xl font-serif font-bold leading-tight">Ekowisata Hutan Pinus Permai</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Suasana asri pegunungan berpadu gemuruh air terjun alami. Menawarkan spot foto ikonik, lokasi perkemahan, dan kedai kopi bernuansa hutan pinus rindang.
              </p>
            </div>
            <button
              onClick={() => setCurrentTab('potensi')}
              className="inline-flex items-center text-xs font-bold text-[#CCFF00] hover:text-white space-x-1 hover:translate-x-1 transition-all duration-200 z-10 cursor-pointer text-left uppercase font-mono tracking-wider"
            >
              <span>Info Tiket & Rute</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Card 3: Kopi Organik (Small Left Bottom) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#121212] rounded-none overflow-hidden border border-white/10 flex flex-col justify-between h-96"
          >
            <div className="h-44 relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJgh-Pc4lqS9XBHMCSoTQwwSOtWpZI4Q_42xd6YO55VCyEX3ZvmMRey4g8ej2K-XnRsARzOodKCahEKuMobxE7RQbRfHFPAKZJ9xCcZrNd1j9Ym9EbUrhrPravDlTNAifPfgXq14RbOi7-LUxuiTn-XxrhuShTU7ujjF_wmaxvYJh-irDfnCEXrdZI35QtduJMgFZcnk0u3fJ2crg6ldhSxi4JssVdl0FbHI-ZCpW-Vhx7lAuTGKb2" 
                alt="Kopi Organik Jadimulya" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-[#CCFF00] text-black text-[10px] uppercase font-mono tracking-wider font-bold px-2.5 py-1 rounded-none">
                Pertanian Organik
              </span>
            </div>
            <div className="p-6 flex flex-col justify-between grow">
              <div className="space-y-2">
                <h3 className="text-lg font-serif font-bold text-white">Kopi Organik Jadimulya</h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Biji kopi robusta berkualitas tinggi yang ditanam langsung oleh gabungan kelompok tani (Gapoktan) lereng pegunungan secara ramah lingkungan.
                </p>
              </div>
              <button
                onClick={() => setCurrentTab('potensi')}
                className="inline-flex items-center text-xs font-bold text-[#CCFF00] hover:text-white space-x-1 hover:translate-x-1 transition-all duration-200 mt-4 cursor-pointer text-left uppercase font-mono tracking-wider"
              >
                <span>Pelajari Budidaya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Card 4: Digitalisasi Desa (Large Right Bottom) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-[#121212] rounded-none p-8 text-white flex flex-col justify-between h-96 border border-white/10 relative overflow-hidden"
          >
            {/* Visual background element */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#CCFF00]/5 border-l border-white/10 flex flex-col justify-around py-12 px-6 overflow-hidden hidden sm:flex">
              <div className="flex items-center space-x-3 text-[#CCFF00]/80">
                <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse"></div>
                <span className="text-[10px] font-mono tracking-wider">GATEWAY: OK</span>
              </div>
              <div className="flex items-center space-x-3 text-zinc-500">
                <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
                <span className="text-[10px] font-mono tracking-wider">DB: SECURE</span>
              </div>
              <div className="flex items-center space-x-3 text-[#CCFF00]/40">
                <div className="w-2 h-2 rounded-full bg-[#CCFF00]/40"></div>
                <span className="text-[10px] font-mono tracking-wider">PORTAL: SMART</span>
              </div>
            </div>

            <div className="max-w-md space-y-4 z-10">
              <span className="inline-block bg-black text-[#CCFF00] text-[10px] uppercase font-mono tracking-wider font-bold px-2.5 py-1 rounded-none border border-[#CCFF00]/30">
                Pelayanan Digital
              </span>
              <h3 className="text-3xl font-serif font-bold text-white leading-tight">Layanan Digital & Administrasi Mandiri</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Kami berkomitmen mempercepat pelayanan warga tanpa antrean. Pengurusan dokumen desa (Surat Keterangan Usaha, Domisili, SKTM) kini dapat diajukan secara online 24 jam penuh di modul Layanan Mandiri.
              </p>
            </div>
            
            <div className="z-10 pt-4 flex items-center space-x-4">
              <button
                onClick={() => setCurrentTab('layanan')}
                className="bg-[#CCFF00] hover:bg-[#b5e600] text-black text-xs font-mono uppercase font-bold tracking-wider px-5 py-3 rounded-none shadow-lg shadow-[#CCFF00]/10 transition-all duration-200 cursor-pointer"
              >
                Coba Ajukan Sekarang
              </button>
              <button
                onClick={() => setCurrentTab('statistik')}
                className="text-zinc-400 hover:text-white text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-1 cursor-pointer"
              >
                <span>Data Transparansi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* News Section: Warta Desa Terkini */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <p className="text-xs uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Berita Terkini</p>
          <h2 className="text-3xl font-serif font-bold text-white tracking-tight">Warta Desa Terkini</h2>
          <div className="w-12 h-0.5 bg-[#CCFF00] mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#121212] rounded-none overflow-hidden border border-white/10 flex flex-col group h-full"
            >
              <div className="h-48 relative overflow-hidden border-b border-white/10">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-black/90 backdrop-blur-sm text-[#CCFF00] text-[10px] uppercase font-mono tracking-wider font-bold px-2.5 py-1 rounded-none border border-[#CCFF00]/20">
                  {item.category}
                </span>
              </div>
              
              <div className="p-6 flex flex-col justify-between grow space-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">{item.date}</p>
                  <h3 className="text-base font-bold text-white leading-snug group-hover:text-[#CCFF00] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>
                
                <div className="pt-2 border-t border-white/10">
                  <span className="text-xs font-bold text-zinc-300 font-mono uppercase tracking-wider group-hover:text-[#CCFF00] flex items-center space-x-1 cursor-pointer">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#121212] border border-white/10 rounded-none p-8 sm:p-12 text-white relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          {/* Decorative graphic background lines */}
          <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#CCFF00]/5 blur-3xl"></div>
          <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-[#CCFF00]/5 blur-3xl"></div>

          <div className="max-w-2xl space-y-4 z-10 text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">Butuh Layanan Administrasi Kilat?</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              Ajukan permohonan surat keterangan (Kependudukan, Usaha, atau Keterangan Kurang Mampu) langsung melalui portal kami. Tanpa antre, proses digital, dan dipantau langsung oleh admin balaidesa.
            </p>
          </div>

          <div className="z-10 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => {
                setCurrentTab('layanan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#CCFF00] hover:bg-[#b5e600] text-black font-mono uppercase tracking-wider font-bold px-7 py-4 rounded-none transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <FileText className="w-4 h-4 text-black" />
              <span>Buka Layanan Mandiri</span>
            </button>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
