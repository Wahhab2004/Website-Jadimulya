import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, User, Landmark, ChevronRight, Activity } from 'lucide-react';

export default function StatistikView() {
  const [hoveredSlice, setHoveredSlice] = useState<string | null>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Demographics Data
  const summaryMetrics = [
    { label: 'Total Penduduk', value: '4,281 Jiwa', icon: Users, desc: 'Tercatat per April 2026', color: 'text-[#CCFF00] bg-black border-white/10' },
    { label: 'Kepala Keluarga', value: '1,142 KK', icon: Landmark, desc: 'Rasio 3.7 jiwa / KK', color: 'text-[#CCFF00] bg-black border-white/10' },
    { label: 'Laki-Laki', value: '2,114 Jiwa', icon: User, desc: 'Porsi 49.4%', color: 'text-[#CCFF00] bg-black border-white/10' },
    { label: 'Perempuan', value: '2,167 Jiwa', icon: User, desc: 'Porsi 50.6%', color: 'text-[#CCFF00] bg-black border-white/10' },
  ];

  // Age group dataset - premium lime-to-dark-olive gradient scale
  const ageGroups = [
    { label: 'Balita (0-5 th)', count: 382, color: '#CCFF00' },
    { label: 'Anak (6-12 th)', count: 512, color: '#A4CC00' },
    { label: 'Remaja (13-18 th)', count: 598, color: '#7C9900' },
    { label: 'Produktif (19-59 th)', count: 2120, color: '#546600' },
    { label: 'Lansia (60+ th)', count: 669, color: '#2C3300' },
  ];

  // Education level dataset
  const educationLevels = [
    { label: 'SD / Sederajat', count: 1152, pct: '26.9%' },
    { label: 'SMP / Sederajat', count: 1230, pct: '28.7%' },
    { label: 'SMA / Sederajat', count: 1420, pct: '33.2%' },
    { label: 'Diploma / Sarjana', count: 428, pct: '10.0%' },
    { label: 'Tidak / Belum Sekolah', count: 51, pct: '1.2%' },
  ];

  // Dusun detailed table dataset
  const dusunData = [
    { name: 'Dusun Krajan', male: 652, female: 642, kk: 320, total: 1294 },
    { name: 'Dusun Mekarsari', male: 490, female: 512, kk: 280, total: 1002 },
    { name: 'Dusun Sukamaju', male: 512, female: 538, kk: 312, total: 1050 },
    { name: 'Dusun Tanjung', male: 460, female: 475, kk: 230, total: 935 },
  ];

  // Calculate totals for verification
  const totalMale = dusunData.reduce((acc, curr) => acc + curr.male, 0);
  const totalFemale = dusunData.reduce((acc, curr) => acc + curr.female, 0);
  const totalKK = dusunData.reduce((acc, curr) => acc + curr.kk, 0);
  const totalPopulation = dusunData.reduce((acc, curr) => acc + curr.total, 0);

  // SVG calculations for beautiful donut chart
  const circum = 219.91;
  const malePercent = 49.38;
  const femalePercent = 50.62;
  const maleStrokeOffset = circum - (malePercent / 100) * circum;
  const femaleStrokeOffset = circum - (femalePercent / 100) * circum;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20 animate-fadeIn">
      
      {/* Title Header */}
      <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Sistem Transparansi Data</p>
        <h1 className="text-4xl font-serif font-bold text-white tracking-tight">
          Visualisasi Data Kependudukan Desa Jadimulya
        </h1>
        <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed">
          Data demografi, sebaran usia, dan statistik latar belakang pendidikan warga dikelola transparan demi penataan program subsidi bantuan sosial tepat sasaran.
        </p>
        <div className="w-12 h-0.5 bg-[#CCFF00] mx-auto mt-4"></div>
      </div>

      {/* Quick Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryMetrics.map((met, i) => {
          const Icon = met.icon;
          return (
            <motion.div
              key={met.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-[#121212] rounded-none p-6 border border-white/10 flex items-center justify-between"
            >
              <div className="space-y-1.5">
                <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">{met.label}</p>
                <p className="text-2xl font-bold text-white tracking-tight font-mono">{met.value}</p>
                <p className="text-[10px] text-zinc-500 font-light font-mono">{met.desc}</p>
              </div>
              <div className={`p-4 rounded-none border ${met.color} shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Charts Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Card: Gender & Age (Lg Col 7) */}
        <div className="lg:col-span-7 bg-[#121212] rounded-none border border-white/10 p-6 sm:p-8 space-y-10">
          
          {/* Age Bar Chart */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <h3 className="text-lg font-serif font-bold text-white">Demografi Kelompok Usia</h3>
                <p className="text-xs text-zinc-400 font-light">Jumlah warga berdasar klasifikasi usia produktif & non-produktif.</p>
              </div>
              <Activity className="w-5 h-5 text-[#CCFF00] shrink-0" />
            </div>

            {/* Custom Interactive SVG/HTML Bar Chart */}
            <div className="relative">
              {/* Chart container */}
              <div className="h-64 flex items-end justify-between gap-3 px-2 sm:px-6 pt-6 pb-2 border-b border-white/10">
                
                {/* Horizontal reference lines behind bars */}
                <div className="absolute inset-x-0 top-6 h-px bg-white/5 border-dashed" />
                <div className="absolute inset-x-0 top-20 h-px bg-white/5 border-dashed" />
                <div className="absolute inset-x-0 top-36 h-px bg-white/5 border-dashed" />
                <div className="absolute inset-x-0 top-52 h-px bg-white/5 border-dashed" />

                {ageGroups.map((group, idx) => {
                  const maxVal = 2200;
                  const heightPct = (group.count / maxVal) * 100;
                  
                  return (
                    <div
                      key={group.label}
                      className="relative flex flex-col items-center grow group cursor-pointer"
                      onMouseEnter={() => setHoveredBar(idx)}
                      onMouseLeave={() => setHoveredBar(null)}
                    >
                      {/* Tooltip on hover */}
                      <div className={`absolute -top-12 z-20 bg-black border border-white/10 text-[#CCFF00] text-[10px] font-mono px-2 py-1.5 rounded-none shadow-lg transition-opacity duration-200 pointer-events-none ${
                        hoveredBar === idx ? 'opacity-100' : 'opacity-0'
                      }`}>
                        {group.count} Jiwa ({( (group.count / 4281) * 100 ).toFixed(1)}%)
                      </div>

                      {/* Bar body with animation and rounded top */}
                      <div 
                        style={{ height: `${heightPct}%` }}
                        className="w-full max-w-[45px] rounded-none transition-all duration-300 relative overflow-hidden"
                      >
                        {/* Colored bar background */}
                        <div 
                          style={{ backgroundColor: group.color }}
                          className={`w-full h-full transition-opacity duration-300 ${
                            hoveredBar === null || hoveredBar === idx ? 'opacity-100' : 'opacity-45'
                          }`}
                        />
                      </div>

                      {/* Bar Value label inside or above */}
                      <span className="text-[10px] font-bold text-zinc-400 font-mono mt-1.5">{group.count}</span>
                    </div>
                  );
                })}
              </div>

              {/* Chart X Axis Labels */}
              <div className="flex justify-between px-2 sm:px-6 pt-2 font-mono text-[9px] uppercase tracking-wider">
                {ageGroups.map((group) => (
                  <span key={group.label} className="text-zinc-500 font-medium text-center shrink-0 w-16 sm:w-20 truncate">
                    {group.label.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key age metrics summary */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-bold text-white font-mono uppercase tracking-wider">Metrik Usia Kunci</h4>
              <span className="text-[9px] font-mono bg-black text-[#CCFF00] px-2 py-0.5 border border-white/10">Rasio Ketergantungan: Rendah</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-light text-zinc-350">
              <div className="bg-black/40 p-3 rounded-none border border-white/10 space-y-1">
                <p className="text-zinc-500 uppercase text-[9px] font-mono">Angkatan Kerja (19-59 th)</p>
                <p className="text-base font-bold text-white font-mono">2,120 Jiwa <span className="text-xs text-[#CCFF00] font-normal">(49.5%)</span></p>
              </div>
              <div className="bg-black/40 p-3 rounded-none border border-white/10 space-y-1">
                <p className="text-zinc-500 uppercase text-[9px] font-mono">Usia Sekolah Mandiri (6-18 th)</p>
                <p className="text-base font-bold text-white font-mono">1,110 Jiwa <span className="text-xs text-[#CCFF00] font-normal">(25.9%)</span></p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Columns: Gender Donut & Education (Lg Col 5) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          
          {/* Gender Donut Chart Card */}
          <div className="bg-[#121212] rounded-none border border-white/10 p-6 space-y-6 text-white">
            <div className="space-y-0.5">
              <h3 className="text-lg font-serif font-bold text-white">Distribusi Gender</h3>
              <p className="text-xs text-zinc-400 font-light">Keseimbangan gender tercatat seimbang dan sehat.</p>
            </div>

            <div className="flex items-center justify-around py-4">
              {/* Clean SVG Donut Chart */}
              <div className="relative w-32 h-32 shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {/* Outer circle track */}
                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#222222" strokeWidth="15" />
                  
                  {/* Laki-laki: electric lime stroke */}
                  <circle
                    cx="50"
                    cy="50"
                    r="35"
                    fill="transparent"
                    stroke="#CCFF00"
                    strokeWidth="15"
                    strokeDasharray={circum}
                    strokeDashoffset={maleStrokeOffset}
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredSlice('Laki-laki')}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />

                  {/* Perempuan: white stroke (starts offset by male's length) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="35"
                    fill="transparent"
                    stroke="#ffffff"
                    strokeWidth="15"
                    strokeDasharray={circum}
                    strokeDashoffset={femaleStrokeOffset}
                    transform="rotate(177.77 50 50)" // Rotate to align immediately next to male slice
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredSlice('Perempuan')}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                </svg>

                {/* Text overlay inside donut */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  {hoveredSlice ? (
                    <>
                      <p className="text-[8px] text-zinc-400 font-mono uppercase">{hoveredSlice}</p>
                      <p className="text-xs font-bold font-mono text-[#CCFF00]">
                        {hoveredSlice === 'Laki-laki' ? '49.4%' : '50.6%'}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-[8px] text-zinc-500 font-mono tracking-widest">RASIO</p>
                      <p className="text-sm font-bold font-mono text-[#CCFF00]">97.5</p>
                    </>
                  )}
                </div>
              </div>

              {/* Legends details */}
              <div className="space-y-3 shrink-0">
                <div className="space-y-1 flex items-start space-x-2">
                  <span className="w-3 h-3 bg-[#CCFF00] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">Laki-Laki</p>
                    <p className="text-[10px] text-zinc-400 font-mono">2,114 Jw (49.4%)</p>
                  </div>
                </div>

                <div className="space-y-1 flex items-start space-x-2">
                  <span className="w-3 h-3 bg-white mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">Perempuan</p>
                    <p className="text-[10px] text-zinc-400 font-mono">2,167 Jw (50.6%)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education level card */}
          <div className="bg-[#121212] rounded-none border border-white/10 p-6 space-y-6 text-white">
            <div className="space-y-0.5">
              <h3 className="text-lg font-serif font-bold text-white">Tingkat Pendidikan Terakhir</h3>
              <p className="text-xs text-zinc-400 font-light">Distribusi kualifikasi pendidikan formal penduduk.</p>
            </div>

            {/* Custom Horizontal Progress Bar Chart */}
            <div className="space-y-3.5">
              {educationLevels.map((lvl) => {
                const percentLength = (lvl.count / 1450) * 100;
                return (
                  <div key={lvl.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-sans">{lvl.label}</span>
                      <span className="text-zinc-500 font-mono">{lvl.count} Jw ({lvl.pct})</span>
                    </div>
                    {/* Track progress bar */}
                    <div className="h-2 w-full bg-black rounded-none overflow-hidden border border-white/5">
                      <div 
                        style={{ width: `${percentLength}%` }}
                        className="h-full bg-[#CCFF00] rounded-none transition-all duration-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* Rincian Data Penduduk per Dusun - Territory table */}
      <div className="bg-[#121212] rounded-none border border-white/10 overflow-hidden p-6 sm:p-8 space-y-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-serif font-bold text-white">Rincian Data Penduduk per Wilayah Dusun</h3>
            <p className="text-xs text-zinc-400 font-light">Tabel demografis persebaran total warga dan kepala keluarga di 4 rukun dusun.</p>
          </div>
          <span className="self-start text-[10px] font-mono bg-black border border-white/10 text-[#CCFF00] px-3 py-1 rounded-none uppercase tracking-wider font-semibold">
            TERVERIFIKASI April 2026
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/40 text-[10px] uppercase font-mono tracking-widest text-zinc-400">
                <th className="py-4 px-4 font-semibold">Nama Wilayah Dusun</th>
                <th className="py-4 px-4 font-semibold text-right">Laki-Laki</th>
                <th className="py-4 px-4 font-semibold text-right">Perempuan</th>
                <th className="py-4 px-4 font-semibold text-right">Total KK</th>
                <th className="py-4 px-4 font-semibold text-right">Total Jiwa</th>
                <th className="py-4 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-zinc-300 font-light">
              {dusunData.map((dusun) => (
                <tr key={dusun.name} className="hover:bg-black/30 transition-colors">
                  <td className="py-4 px-4 font-semibold text-white flex items-center space-x-2 font-serif">
                    <span className="w-1.5 h-1.5 bg-[#CCFF00] shrink-0" />
                    <span>{dusun.name}</span>
                  </td>
                  <td className="py-4 px-4 text-right font-mono">{dusun.male} Jw</td>
                  <td className="py-4 px-4 text-right font-mono">{dusun.female} Jw</td>
                  <td className="py-4 px-4 text-right font-mono">{dusun.kk} KK</td>
                  <td className="py-4 px-4 text-right font-mono font-bold text-white">{dusun.total} Jw</td>
                  <td className="py-4 px-4 text-right">
                    <button className="text-[10px] font-bold text-[#CCFF00] hover:text-white flex items-center space-x-0.5 justify-end w-full cursor-pointer font-mono uppercase tracking-wider">
                      <span>Rincian</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {/* Table Footer: Grand Totals */}
              <tr className="bg-black/60 font-semibold text-white border-t border-white/10">
                <td className="py-4 px-4 font-mono font-bold">TOTAL DESA</td>
                <td className="py-4 px-4 text-right font-mono">{totalMale} Jw</td>
                <td className="py-4 px-4 text-right font-mono">{totalFemale} Jw</td>
                <td className="py-4 px-4 text-right font-mono">{totalKK} KK</td>
                <td className="py-4 px-4 text-right font-mono font-bold text-[#CCFF00]">{totalPopulation} Jiwa</td>
                <td className="py-4 px-4"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
