import React, { useState } from 'react';
import { BookOpen, Quote } from 'lucide-react';

export default function SejarahView() {
  const [activeSection, setActiveSection] = useState('asal-usul');

  const sections = [
    { id: 'asal-usul', title: 'Asal-usul Nama Jadimulya', num: '01' },
    { id: 'era-kolonial', title: 'Ketangguhan di Era Kolonial', num: '02' },
    { id: 'era-digital', title: 'Era Digital & Kemandirian', num: '03' },
  ];

  const handleScrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Title & Introduction */}
      <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Dokumentasi Budaya & Sejarah</p>
        <h1 className="text-4xl font-serif font-bold text-white tracking-tight">
          Menelusuri Akar Budaya dan Sejarah Desa Jadimulya
        </h1>
        <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed">
          Kilas balik perjalanan panjang sebuah pemukiman asri sejak abad ke-18 hingga bertransformasi menjadi salah satu desa digital teladan di tanah air.
        </p>
        <div className="w-12 h-0.5 bg-[#CCFF00] mx-auto mt-4"></div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Vertical Timeline / TOC */}
        <div className="lg:col-span-4 sticky top-28 space-y-8 bg-[#121212] p-8 rounded-none text-white border border-white/10">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Kronologi Sejarah</span>
            <h3 className="text-xl font-serif font-semibold text-white">Bab Perjalanan Desa</h3>
          </div>

          <div className="relative border-l border-white/10 ml-3 space-y-6">
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => handleScrollTo(sec.id)}
                className="group relative flex items-start space-x-4 pl-6 py-2 w-full text-left focus:outline-none cursor-pointer"
              >
                {/* Bullet active indicator */}
                <div className={`absolute -left-[5px] top-4 w-2.5 h-2.5 rounded-none border transition-all duration-300 ${
                  activeSection === sec.id
                    ? 'bg-[#CCFF00] border-[#CCFF00] scale-125 shadow-[0_0_8px_rgba(204,255,0,0.8)]'
                    : 'bg-black border-zinc-700 group-hover:border-[#CCFF00]'
                }`} />

                <div className="shrink-0">
                  <span className={`font-mono text-xs font-semibold px-2 py-1 rounded-none transition-colors ${
                    activeSection === sec.id
                      ? 'bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/40'
                      : 'bg-black text-zinc-500 border border-white/10'
                  }`}>
                    {sec.num}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className={`text-sm font-semibold transition-colors font-serif ${
                    activeSection === sec.id ? 'text-[#CCFF00]' : 'text-zinc-400 group-hover:text-white'
                  }`}>
                    {sec.title}
                  </h4>
                  <p className="text-[10px] text-zinc-500 group-hover:text-zinc-400 font-mono uppercase tracking-wider">
                    {sec.id === 'asal-usul' && 'Abad ke-18, Prasasti'}
                    {sec.id === 'era-kolonial' && 'Periode 1900 - 1945'}
                    {sec.id === 'era-digital' && 'Tahun 2018 - Kini'}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Info banner */}
          <div className="bg-black/50 border border-white/10 p-4 rounded-none flex items-start space-x-3 text-xs">
            <BookOpen className="w-5 h-5 text-[#CCFF00] shrink-0 mt-0.5" />
            <p className="text-zinc-400 font-light leading-relaxed">
              Arsip sejarah ini disarikan dari manuskrip kuno dan wawancara lisan dengan para sesepuh adat Desa Jadimulya.
            </p>
          </div>
        </div>

        {/* Right Column: Content Articles with Photos */}
        <div className="lg:col-span-8 space-y-20">
          
          {/* Section 1: Asal Usul */}
          <section id="asal-usul" className="space-y-6 pt-4 scroll-mt-24">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-[10px] font-bold bg-[#CCFF00]/10 text-[#CCFF00] px-3 py-1 border border-[#CCFF00]/30 uppercase tracking-widest rounded-none">Prasasti</span>
              <h2 className="text-2xl font-serif font-bold text-white">01. Asal-usul Nama Jadimulya</h2>
            </div>
            
            <p className="text-zinc-300 font-light text-xs sm:text-sm leading-relaxed">
              Menurut legenda setempat dan catatan prasasti batu tulis yang ditemukan di hulu air terjun Curug Jadimulya, wilayah ini dahulunya merupakan hutan belantara subur bernama <span className="font-semibold text-[#CCFF00]">Alas Mulya</span>. Tempat ini didirikan pertama kali pada tahun 1785 oleh sekelompok pengembara pimpinan <span className="italic text-white">Ki Gede Sela</span>.
            </p>

            {/* Prasasti Stone Image */}
            <div className="rounded-none overflow-hidden border border-white/10 bg-[#121212] p-3 space-y-2.5">
              <div className="h-64 sm:h-80 relative overflow-hidden rounded-none">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHgj_gOVOfAht_JiD3Fpe5PVC6clUFax4fdP7kqcFxPV2uhEBV5ORt0Opjup3VKkMitudcB8AUCXcSI18lBfi5I4Lge1I50_8yxYPV315P957e5t_fzbC6dvP0GKUPFibnnPISQkWOCVZQjlJyC2G4RqAeouZrrTC7ywPWBiLU6vWayOt-MudJjook3uvp2_prhr63c3nC6bJg9MWAb1hCbQTQp0iaF5wn-CwUzCzuXvbPksxqOF9F" 
                  alt="Prasasti Batu Tulis Desa" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[10px] text-zinc-500 font-mono text-center">
                Gambar 1.1: Fragmen Prasasti Batu Tulis di wilayah hulu sungai Curug Jadimulya, mencatat pembukaan permukiman pertama.
              </p>
            </div>

            <p className="text-zinc-300 font-light text-xs sm:text-sm leading-relaxed">
              Nama <span className="font-semibold text-[#CCFF00] font-serif">Jadimulya</span> sendiri digabungkan dari kata sansekerta <span className="italic">"Jadi"</span> (terbentuk/terwujud) dan <span className="italic">"Mulya"</span> (keagungan/kesejahteraan). Gabungan kata ini mencerminkan tekad luhur para perintis agar desa ini senantiasa tumbuh menjadi kawasan yang makmur, mandiri, dan berbudaya mulia.
            </p>

            {/* Quote Block */}
            <div className="bg-black/50 border-l-4 border-[#CCFF00] p-6 rounded-none italic text-zinc-300 relative overflow-hidden">
              <Quote className="absolute -right-2 -bottom-2 w-24 h-24 text-zinc-900 -z-0" />
              <p className="relative z-10 font-serif text-xs sm:text-sm leading-relaxed font-light">
                "Jadimulya bukan sekadar nama geografi. Jadimulya adalah sumpah para leluhur kami. Sebuah janji bahwa di atas tanah ini, kehormatan budi pekerti warga berpadu dengan berkah kesuburan bumi."
              </p>
              <p className="relative z-10 text-[10px] font-mono text-zinc-500 mt-2 text-right uppercase tracking-wider">— Wawancara Juru Adat Desa</p>
            </div>
          </section>

          {/* Section 2: Era Kolonial */}
          <section id="era-kolonial" className="space-y-6 pt-4 border-t border-white/10 scroll-mt-24">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-[10px] font-bold bg-[#CCFF00]/10 text-[#CCFF00] px-3 py-1 border border-[#CCFF00]/30 uppercase tracking-widest rounded-none">Kolonial</span>
              <h2 className="text-2xl font-serif font-bold text-white">02. Ketangguhan di Era Kolonial</h2>
            </div>

            <p className="text-zinc-300 font-light text-xs sm:text-sm leading-relaxed">
              Pada masa pendudukan Belanda (awal abad ke-20), Desa Jadimulya dikenal sebagai lumbung pertanian komoditas unggulan kopi robusta dan tenunan anyaman bambu. Warga desa kala itu dipaksa berkontribusi pada komoditas ekspor. Meski demikian, kepemimpinan lokal yang kokoh berhasil mempertahankan sebagian lumbung beras mandiri warga.
            </p>

            {/* Vintage Alun Alun Image */}
            <div className="rounded-none overflow-hidden border border-white/10 bg-[#121212] p-3 space-y-2.5">
              <div className="h-64 sm:h-85 relative overflow-hidden rounded-none">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8rgllda5tMsW7tmTwFe26eeC3P1v4xKtOVFLm7Fay9xjOrF3gP4o0Kvl5AiZwj3-zlW9mqc2xbyhsyz0CjSy-f6vSJskHZV-JH3eVyUsDaJJAdelVvYjH3IGj9X39uafJQHJFjuzMS-4N94xc-oCZe64mAK5iC-qOn6yvyQ1oy_k8Uw7kJtsb8uYtf1IrIfy_qGJCZQaPAmeGqrHLukoZBhW088dv9KdVafEW0ep0mSxtYxp8-2C1" 
                  alt="Alun Alun Desa Jadimulya 1935" 
                  className="w-full h-full object-cover filter sepia duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[10px] text-zinc-500 font-mono text-center">
                Gambar 1.2: Suasana Alun-Alun dan Kantor Kepatihan Desa Jadimulya, sekitar tahun 1935.
              </p>
            </div>

            <p className="text-zinc-300 font-light text-xs sm:text-sm leading-relaxed">
              Ketangguhan taktis warga terbukti saat mereka secara gerilya melindungi para pejuang kemerdekaan dengan menyembunyikan logistik di dalam goa-goa sekitar pegunungan hutan pinus. Sinergi antara para petani, pengrajin anyaman, dan laskar rakyat memperkokoh ikatan persaudaraan yang mengakar kuat hingga kini.
            </p>
          </section>

          {/* Section 3: Era Digital */}
          <section id="era-digital" className="space-y-6 pt-4 border-t border-white/10 scroll-mt-24">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-[10px] font-bold bg-[#CCFF00]/10 text-[#CCFF00] px-3 py-1 border border-[#CCFF00]/30 uppercase tracking-widest rounded-none">Masa Kini</span>
              <h2 className="text-2xl font-serif font-bold text-white">03. Transformasi Menuju Desa Digital</h2>
            </div>

            <p className="text-zinc-300 font-light text-xs sm:text-sm leading-relaxed">
              Memasuki era abad ke-21, Desa Jadimulya tidak ingin tertinggal. Sejak tahun 2018, di bawah kepemimpinan inovatif jajaran pamong desa yang berorientasi teknologi, dicanangkan visi <span className="font-semibold text-[#CCFF00]">"Smart Village"</span>. Infrastruktur internet serat optik ditarik ke empat dusun utama, meretas keterisolasian informasi bagi para petani kopi dan pelaku industri anyaman.
            </p>

            {/* Eyang Wiryo Image */}
            <div className="rounded-none overflow-hidden border border-white/10 bg-[#121212] p-3 space-y-2.5">
              <div className="h-64 sm:h-80 relative overflow-hidden rounded-none">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZvIvlU2wHf8KV4ni-1QTCZYu2wfhdEjSCCvDVvMEebMYS3LcWJ_j_yLTZdl2HdWYvRC_tMpBAtHXXl1AKf04aU6o_XAeTbLKTMNG5VbQn-Z_kZzPFygjfGihtj5Uxw5vrzOs71okOd_Zuf6gxVv-e-7AcXScsbTz1JllPVz3h1AutmdIhGtESVtupzp3LJ3poGRvYQG7XPSDinp-l_NfeAcCJ-0wtpTj62_cpptOyYdTTDug9-6tI" 
                  alt="Eyang Wiryo Sesepuh Adat" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[10px] text-zinc-500 font-mono text-center">
                Gambar 1.3: Eyang Wiryo (92 th), sesepuh yang menyaksikan pergantian zaman keemasan agraris tradisional menuju era digitalisasi desa.
              </p>
            </div>

            <p className="text-zinc-300 font-light text-xs sm:text-sm leading-relaxed">
              Kini, di bawah kepemimpinan <span className="font-semibold text-white">H. Ahmad Fauzi, S.T.</span>, transformasi digital desa telah mencapai kematangan. Layanan publik mandiri berbasis web memangkas birokrasi, sedangkan BUMDes mengelola e-commerce produk anyaman bambu dan kopi robusta sehingga warga dapat bertransaksi langsung secara nasional tanpa perantara.
            </p>
          </section>

        </div>

      </div>

    </div>
  );
}
