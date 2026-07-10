import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart } from 'lucide-react';

export default function StrukturView() {
  const kaurList = [
    {
      name: 'Rian Hidayat',
      role: 'Kaur Keuangan',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBikE-LkDPHuOJqFxgKPdDI-aOgzlttlPi_tAXkswtWVEdO9qcHLAu_dk6jrlAfHW1q1Y5NuL0Fd9A6Xvfi6Seop_yGw4BSvz19Raj0y85tabJKaPcHP7v-KluQ0Hmu25U8nZYyFyjnLRUmmhVVFYYjxQlFz4sajwqZ_nsndV1YSfNmO2yEbfJrZiszV7UxYvnh-_jFx9UDz6YpFiuefy_ilJrfSfw_0f3F4xPxufjlFVhMlIaL8nry',
      desc: 'Pengelolaan anggaran pendapatan, belanja, pencatatan transaksi keuangan desa secara transparan.',
    },
    {
      name: 'Dewi Sartika',
      role: 'Kaur Perencanaan',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByOBH_grGKKJgFmC9OmwpRshJzsm7yvWTgwqiXJAp2ujYnu-zxiCZHG_3kvGK8gjV9uxXuOQrauVAIrKmjIbNVVOYoR_NDk-_x0OPM49JRvrOSASpxTNhzRYq_-KY4ihw5XaQdNrDbC-Ps1ryh3K-DR2nBU2MsPtTJ9g7blj-Db6Z7Azex1zVlbvGMEoMuFg5_ZYab3AzkGIsfSkl65CdjgFokYLsxc0bhoKbQxxvCyZE6fkOOpeY_',
      desc: 'Penyusunan Rencana Kerja Pemerintah Desa (RKPDes) dan koordinasi program jangka panjang.',
    },
    {
      name: 'Agus Setiawan',
      role: 'Kaur Umum & TU',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPH1SD2TMJi3aW8aZi-xmoF3sLIbi2k9xsCrSwQY_NzvNV9MMQuNR9cgm66ao0OC9vuEC0IiMBacCaFXtyT_YiI-jgEGw4kI-hxlynBCP_-JBitGDjkb3BFp8gjND1IKgtZCk6N_BXqLXjk9bNYPM1Rsn9yBlAaUUQ1YXuxOVGqEpZZ7KFTWmy8P0K3rDDHkbulB0CWh5yALzypTcL27bvSHi9juYJl7CLqlVf23fd31qbdSvngvye',
      desc: 'Pelayanan persuratan, inventarisasi aset, pengarsipan, serta administrasi kepegawaian pamong.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      
      {/* Title Header */}
      <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Pemerintahan Desa</p>
        <h1 className="text-4xl font-serif font-bold text-white tracking-tight">
          Struktur Organisasi & Tata Kerja Pemerintah Desa
        </h1>
        <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed">
          Sinergi kepemimpinan dan pelayanan prima pamong Desa Jadimulya demi mewujudkan tata kelola desa yang bersih, transparan, dan akuntabel.
        </p>
        <div className="w-12 h-0.5 bg-[#CCFF00] mx-auto mt-4"></div>
      </div>

      {/* Interactive Hierarchical Org Tree Grid */}
      <div className="space-y-16">
        
        {/* LEVEL 1: KEPALA DESA (Main Boss) */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm bg-[#121212] rounded-none border border-white/10 p-6 shadow-xl text-center relative group"
          >
            {/* Elegant badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#CCFF00] text-black border border-[#CCFF00] text-[10px] uppercase font-mono tracking-widest px-3.5 py-1 rounded-none font-bold shadow-md">
              KEPALA DESA
            </div>
            
            <div className="mt-4 flex flex-col items-center space-y-4">
              <div className="w-28 h-28 rounded-none overflow-hidden border-2 border-[#CCFF00] p-0.5 shadow-lg relative shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ8_C0V3ebhZL2W4x9Kq7hy8gkOnFf6crQLfCVBJBZAuyq9lKfmErW9ea-xxzVnT9IyNE_07AUKntmmGmeNiljbpBvw4NkVWaCCLogP7AvRsTd8Im-m03_ta5oR51Z8xyyAwu48AgsNgr3i7d4dMJIs1X5agW2eSTTY4Fvd6WYWN0pTZB1qNuChl5QGQ9O1rXY0C2-OH2WNp6IS7UiGYZqYfmsHgFwTIu2jzlwBT7BoNECII4HMwD0" 
                  alt="H. Ahmad Fauzi, S.T." 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white tracking-wide">H. Ahmad Fauzi, S.T.</h3>
                <p className="text-[#CCFF00] font-mono text-xs mt-1">NIPD. 19740512 201211 1 002</p>
                <p className="text-xs text-zinc-400 mt-3 font-light leading-relaxed max-w-xs mx-auto">
                  "Memimpin arah pembangunan desa dengan pendekatan modern berbasis pelayanan digital, tanpa meninggalkan akar luhur kekeluargaan."
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Vertical connecting line */}
          <div className="w-0.5 h-12 bg-white/10 mt-2"></div>
        </div>

        {/* LEVEL 2: SEKRETARIS & KETUA BPD (Sub Leaders) */}
        <div className="relative">
          {/* Connecting line bar spanning across */}
          <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-white/10 hidden md:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {/* Card Left: Sekretaris Desa */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#121212] rounded-none border border-white/10 p-6 shadow-md relative group flex flex-col items-center text-center md:items-start md:text-left md:flex-row gap-5"
            >
              {/* Connector line segment */}
              <div className="absolute top-1/2 left-0 w-0.5 h-full bg-white/10 -z-10 block md:hidden"></div>
              
              <div className="absolute -top-3 bg-[#CCFF00] text-black border border-[#CCFF00] text-[9px] uppercase font-mono tracking-widest px-3 py-0.5 rounded-none font-bold">
                SEKRETARIS DESA
              </div>

              <div className="w-24 h-24 rounded-none overflow-hidden border border-white/10 p-0.5 shadow-sm mt-2 shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB3zBhGMpKD8NxMBTrSCxMWwIFF17BAvcC7szTLZJGFGFIxIawFV6lRSMZg0Rq_rABwTH-F2k-MW0g_F72Ihwe3v_THGf9TtLYrYymy01OJrNE8OuhQ5SBtUAkh9O575_ubuBy4Nf7aJ-urVatgOygbIzk0kzBJcJSnJbMuQdFxwVCtPikSdjyqEk8E5EpB5SCODKRJew-CE4wDJe2WWpzoCJYgEJkMN3_PewrZPodLPL4W14Xdv-I" 
                  alt="Siti Nurhaliza, M.Pd." 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1.5 grow">
                <h4 className="text-lg font-serif font-bold text-white mt-1 md:mt-2">Siti Nurhaliza, M.Pd.</h4>
                <p className="text-xs text-zinc-500 font-mono">NIPD. 19850204 201802 2 001</p>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Penanggung jawab administrasi umum, keuangan, dan koordinator kinerja Kaur (Kepala Urusan).
                </p>
              </div>
            </motion.div>

            {/* Card Right: Ketua BPD */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#121212] rounded-none border border-white/10 p-6 shadow-md relative group flex flex-col items-center text-center md:items-start md:text-left md:flex-row gap-5"
            >
              <div className="absolute -top-3 bg-[#CCFF00] text-black border border-[#CCFF00] text-[9px] uppercase font-mono tracking-widest px-3 py-0.5 rounded-none font-bold">
                KETUA BPD
              </div>

              <div className="w-24 h-24 rounded-none overflow-hidden border border-white/10 p-0.5 shadow-sm mt-2 shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjq-F7DRs0gmEaMUumMCgPrmO73ELoLDFLvmjCBf26aIF_C2edX8HUsyQ6GquqBy8qLuKsugLC-2vd4Ni1jMP0AeWicUsWQNfi-qZs5mg1TojPjpOvDleHxG5EecE5MWm-1Xn7VwSqNL_4FEHr_kh_alqJOGnjGywDwWSVpcbkdmkVZMZqIunRAZkl0fekU1BWnx6jbONg6n6gJe9D-y8P_OJHzPdnAthz9Az2vdR96MEPlGIxyfby" 
                  alt="Drs. Bambang Wijaya" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1.5 grow">
                <h4 className="text-lg font-serif font-bold text-white mt-1 md:mt-2">Drs. Bambang Wijaya</h4>
                <p className="text-xs text-zinc-500 font-mono">BPD Masa Bhakti 2022-2028</p>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Ketua Badan Permusyawaratan Desa. Mitra strategis pemdes dalam penyaluran aspirasi warga dan pengawasan regulasi.
                </p>
              </div>
            </motion.div>
          </div>
          
          {/* Vertical connecting line below the level 2 cards */}
          <div className="w-0.5 h-12 bg-white/10 mx-auto mt-8 hidden md:block"></div>
        </div>

        {/* LEVEL 3: KAUR / SEKSI (Operational Officers) */}
        <div className="relative">
          {/* Horizontal line spanning kaur columns */}
          <div className="absolute top-0 left-1/6 right-1/6 h-0.5 bg-white/10 hidden md:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {kaurList.map((kaur, i) => (
              <motion.div
                key={kaur.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="bg-[#121212] rounded-none border border-white/10 p-6 shadow-sm hover:border-[#CCFF00]/30 transition-all duration-300 relative group text-center"
              >
                {/* Vertical connecting line for desktop only */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-white/10 hidden md:block" />
                
                <span className="inline-block bg-[#CCFF00]/10 text-[#CCFF00] text-[9px] uppercase font-mono tracking-widest px-3 py-0.5 rounded-none font-bold border border-[#CCFF00]/30 mb-4">
                  {kaur.role}
                </span>

                <div className="w-20 h-20 rounded-none overflow-hidden border border-white/10 p-0.5 mx-auto mb-4 relative shrink-0 shadow-sm">
                  <img 
                    src={kaur.image} 
                    alt={kaur.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-serif font-bold text-white">{kaur.name}</h4>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Pemerintah Desa</p>
                  <p className="text-xs text-zinc-400 font-light mt-3 leading-relaxed">
                    {kaur.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Visi, Misi & Pakta Integritas Commitment Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-[#121212] to-black border border-white/10 rounded-none p-8 sm:p-12 relative overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
            <span className="inline-block bg-black border border-white/10 text-[#CCFF00] text-[10px] uppercase font-mono tracking-widest px-3 py-1 rounded-none font-semibold">
              PAKTA INTEGRITAS
            </span>
            <h3 className="text-2xl font-serif font-bold text-white leading-snug">Visi & Misi Pelayanan Prima</h3>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Seluruh jajaran pamong Desa Jadimulya berkomitmen melayani warga dengan tulus, transparan, cepat, dan responsif terhadap aspirasi kependudukan.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#181818] p-6 rounded-none border border-white/10 space-y-2.5">
              <div className="flex items-center space-x-2 text-[#CCFF00]">
                <Award className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold tracking-wider uppercase font-mono">Pelayanan Jujur</span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Bebas pungli dan gratifikasi. Seluruh administrasi diurus berdasarkan prosedur perundang-undangan nasional yang transparan.
              </p>
            </div>

            <div className="bg-[#181818] p-6 rounded-none border border-white/10 space-y-2.5">
              <div className="flex items-center space-x-2 text-[#CCFF00]">
                <Heart className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold tracking-wider uppercase font-mono">Dedikasi Tulus</span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Membantu warga kurang mampu mendapatkan jaminan sosial, bantuan kesehatan, fasilitas pendidikan, dan fasilitas perizinan UMKM.
              </p>
            </div>
          </div>

        </div>
      </motion.div>

    </div>
  );
}
