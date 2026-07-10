import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, Landmark, FileText, AlertTriangle, Check, X, Shield, 
  TrendingUp, MapPin, CheckCircle, Info, Settings
} from 'lucide-react';
import { LetterApplication, Complaint } from '../types';

interface AdminViewProps {
  letters: LetterApplication[];
  onApproveLetter: (id: string) => void;
  onRejectLetter: (id: string, notes: string) => void;
  complaints: Complaint[];
  onResolveComplaint: (id: string, status: 'Diproses' | 'Selesai') => void;
}

export default function AdminView({ 
  letters, onApproveLetter, onRejectLetter, complaints, onResolveComplaint 
}: AdminViewProps) {
  const [activeSidebarTab, setActiveSidebarTab] = useState<'ringkasan' | 'surat' | 'aduan' | 'pengaturan'>('ringkasan');
  const [rejectionNotes, setRejectionNotes] = useState('');
  const [selectedLetterForReject, setSelectedLetterForReject] = useState<string | null>(null);

  // Growth chart SVG coords calculations helper
  const growthPoints = [
    { label: '2021', val: 120, x: 50, y: 150 },
    { label: '2022', val: 180, x: 130, y: 120 },
    { label: '2023', val: 240, x: 210, y: 90 },
    { label: '2024', val: 310, x: 290, y: 70 },
    { label: '2025', val: 395, x: 370, y: 40 },
    { label: '2026', val: 425, x: 450, y: 25 }
  ];

  const handleOpenRejectModal = (id: string) => {
    setSelectedLetterForReject(id);
    setRejectionNotes('');
  };

  const handleConfirmReject = () => {
    if (selectedLetterForReject) {
      onRejectLetter(selectedLetterForReject, rejectionNotes || 'Berkas kelengkapan NIK kurang jelas.');
      setSelectedLetterForReject(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      
      {/* Header Banner Admin Panel */}
      <div className="bg-[#121212] border border-white/10 text-white rounded-none p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-1.5 bg-[#CCFF00]/10 border border-[#CCFF00]/30 px-3 py-1 rounded-none text-[9px] uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">
            <Shield className="w-3.5 h-3.5" />
            <span>SISTEM ADMINISTRASI DESA</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">Balaidesa Backoffice Portal</h1>
          <p className="text-xs text-zinc-400 font-light">Panel pemantauan statistik kependudukan, pengurusan surat mandiri, dan penanganan aduan warga.</p>
        </div>
        <div className="shrink-0 flex items-center space-x-2 bg-black px-4 py-2 rounded-none border border-white/10 font-mono text-[10px] text-[#CCFF00]">
          <div className="w-2 h-2 rounded-none bg-[#CCFF00] animate-pulse shrink-0"></div>
          <span>SINKRONISASI AKTIF (200 OK)</span>
        </div>
      </div>

      {/* Grid of Panel Workspace with Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Workspace Sidebar (Col 3) */}
        <div className="lg:col-span-3 bg-[#121212] border border-white/10 p-5 rounded-none space-y-6 text-white">
          <div>
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest font-mono">WORKSPACE ADMIN</h4>
          </div>

          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-wider font-semibold">
            <button
              onClick={() => setActiveSidebarTab('ringkasan')}
              className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-none text-xs border transition-all duration-200 cursor-pointer ${
                activeSidebarTab === 'ringkasan'
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4 shrink-0" />
              <span>Ringkasan Statistik</span>
            </button>

            <button
              onClick={() => setActiveSidebarTab('surat')}
              className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-none text-xs border transition-all duration-200 cursor-pointer ${
                activeSidebarTab === 'surat'
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Layanan Mandiri ({letters.filter(l => l.status === 'Pending').length})</span>
            </button>

            <button
              onClick={() => setActiveSidebarTab('aduan')}
              className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-none text-xs border transition-all duration-200 cursor-pointer ${
                activeSidebarTab === 'aduan'
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Aduan Warga ({complaints.filter(c => c.status !== 'Selesai').length})</span>
            </button>

            <button
              onClick={() => setActiveSidebarTab('pengaturan')}
              className={`w-full flex items-center space-x-2.5 px-4 py-3 rounded-none text-xs border transition-all duration-200 cursor-pointer ${
                activeSidebarTab === 'pengaturan'
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>Pengaturan Sistem</span>
            </button>
          </div>

          <div className="pt-4 border-t border-white/5 flex items-center space-x-2.5 text-[10px] font-mono text-zinc-500 uppercase tracking-wider leading-relaxed">
            <Info className="w-4 h-4 text-[#CCFF00] shrink-0" />
            <p>Otoritas: <span className="font-semibold text-white">ADMIN UTAMA</span></p>
          </div>
        </div>

        {/* Workspace Display Area (Col 9) */}
        <div className="lg:col-span-9 space-y-8">
          
          {/* TAB 1: SUMMARY / RINGKASAN */}
          {activeSidebarTab === 'ringkasan' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Core metrics bar from screenshots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#121212] border border-white/10 p-5 rounded-none space-y-1.5">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="text-[9px] font-mono uppercase tracking-wider font-semibold">Total Penduduk</span>
                    <Users className="w-4 h-4 text-[#CCFF00]" />
                  </div>
                  <p className="text-2xl font-bold text-white font-mono tracking-tight">12,482</p>
                  <p className="text-[10px] text-[#CCFF00] font-medium font-mono">↑ +1.2% th lalu</p>
                </div>

                <div className="bg-[#121212] border border-white/10 p-5 rounded-none space-y-1.5">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="text-[9px] font-mono uppercase tracking-wider font-semibold">Permohonan Surat</span>
                    <FileText className="w-4 h-4 text-[#CCFF00]" />
                  </div>
                  <p className="text-2xl font-bold text-white font-mono tracking-tight">{letters.length}</p>
                  <p className="text-[10px] text-zinc-500 font-light font-mono uppercase">Total pengajuan</p>
                </div>

                <div className="bg-[#121212] border border-white/10 p-5 rounded-none space-y-1.5">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="text-[9px] font-mono uppercase tracking-wider font-semibold">PAD Desa</span>
                    <Landmark className="w-4 h-4 text-[#CCFF00]" />
                  </div>
                  <p className="text-2xl font-bold text-white font-mono tracking-tight">Rp42.5jt</p>
                  <p className="text-[10px] text-[#CCFF00] font-medium font-mono">Bulan ini (BUMDes)</p>
                </div>

                <div className="bg-[#121212] border border-white/10 p-5 rounded-none space-y-1.5">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="text-[9px] font-mono uppercase tracking-wider font-semibold">Aduan Baru</span>
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                  </div>
                  <p className="text-2xl font-bold text-white font-mono tracking-tight">
                    {complaints.filter(c => c.status === 'Pending').length}
                  </p>
                  <p className="text-[10px] text-rose-500 font-medium font-mono uppercase">Butuh tindak lanjut</p>
                </div>
              </div>

              {/* Economic & Population Growth Line Chart (SVG) */}
              <div className="bg-[#121212] border border-white/10 p-6 sm:p-8 rounded-none space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="text-lg font-serif font-bold text-white">Pertumbuhan Penduduk & Perekonomian</h3>
                    <p className="text-xs text-zinc-400 font-light">Tren laju produk domestik desa & laju urbanisasi tahun 2021-2026.</p>
                  </div>
                  <TrendingUp className="w-5 h-5 text-[#CCFF00] shrink-0" />
                </div>

                {/* SVG Area Line Chart */}
                <div className="relative">
                  <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#CCFF00" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal reference grids */}
                    <line x1="50" y1="25" x2="450" y2="25" stroke="#333333" strokeDasharray="4" />
                    <line x1="50" y1="70" x2="450" y2="70" stroke="#333333" strokeDasharray="4" />
                    <line x1="50" y1="120" x2="450" y2="120" stroke="#333333" strokeDasharray="4" />
                    <line x1="50" y1="150" x2="450" y2="150" stroke="#333333" strokeDasharray="4" />

                    {/* Gradient Fill under Path */}
                    <path
                      d={`M ${growthPoints[0].x} 150 L ${growthPoints.map(p => `${p.x} ${p.y}`).join(' L ')} L ${growthPoints[growthPoints.length - 1].x} 150 Z`}
                      fill="url(#growthGradient)"
                    />

                    {/* Smooth Stroke Line */}
                    <path
                      d={growthPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')}
                      fill="transparent"
                      stroke="#CCFF00"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    {/* Value Nodes/Dots */}
                    {growthPoints.map((p) => (
                      <g key={p.label}>
                        <circle cx={p.x} cy={p.y} r="4" fill="#0c0c0c" stroke="#CCFF00" strokeWidth="2" />
                        {/* Label value overlay */}
                        <text x={p.x} y={p.y - 12} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff" fontFamily="var(--font-mono)">
                          Rp{p.val}M
                        </text>
                      </g>
                    ))}

                    {/* Axis Labels */}
                    {growthPoints.map((p) => (
                      <text key={`lbl-${p.label}`} x={p.x} y="175" textAnchor="middle" fontSize="10" fill="#71717a" fontFamily="var(--font-mono)">
                        {p.label}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>

              {/* Recent Activity List & Simple Territorial stats summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Card: Recent Activities Feed */}
                <div className="bg-[#121212] border border-white/10 p-6 rounded-none space-y-4 text-white">
                  <h3 className="text-[10px] font-bold text-white uppercase tracking-widest font-mono">Aktivitas Terbaru</h3>
                  
                  <div className="space-y-4 text-xs font-light text-zinc-300">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-none bg-[#CCFF00] mt-1.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-white">Warta Musrenbangdes 2024 Diterbitkan</p>
                        <p className="text-[10px] text-zinc-500 font-mono">12 Mei 2026</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-none bg-white mt-1.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-white">Permohonan SKU Masuk (Ahmad Hidayat)</p>
                        <p className="text-[10px] text-zinc-500 font-mono">08 Mei 2026</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-none bg-rose-500 mt-1.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-white">Aduan Jalan Berlubang Masuk (Bambang S.)</p>
                        <p className="text-[10px] text-zinc-500 font-mono">03 Mei 2026</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Card: Quick Notes for Pamong */}
                <div className="bg-black border border-white/10 p-6 rounded-none space-y-3 text-zinc-400">
                  <h3 className="text-[10px] font-bold text-white uppercase tracking-widest font-mono">Catatan Harian Pamong</h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    Setiap hari Jumat pukul 09:00 WIB diadakan rapat kordinasi evaluasi dokumen kependudukan. Mohon jajaran Kaur (Rian, Dewi, Agus) menyetujui sisa antrean permohonan surat warga sesegera mungkin di tab sebelah kiri.
                  </p>
                  <div className="pt-2">
                    <span className="text-[9px] font-mono uppercase tracking-wider bg-zinc-900 text-[#CCFF00] px-2.5 py-1 rounded-none border border-white/10">Batas Antrean SKU: 24 Jam</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: MANAGE LETTERS (Real Approval Engine) */}
          {activeSidebarTab === 'surat' && (
            <div className="space-y-6 animate-fadeIn text-white">
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-lg font-serif font-bold text-white">Validasi Layanan Surat Mandiri</h3>
                <p className="text-xs text-zinc-400 font-light">Daftar antrean pengajuan surat kependudukan oleh warga. Berikan persetujuan atau penolakan bermartabat.</p>
              </div>

              <div className="overflow-x-auto bg-[#121212] border border-white/10 rounded-none shadow-none">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-black text-[10px] uppercase font-mono tracking-widest text-zinc-400">
                      <th className="py-4 px-4 font-semibold">Pemohon</th>
                      <th className="py-4 px-4 font-semibold">Jenis Surat</th>
                      <th className="py-4 px-4 font-semibold">Keperluan / Tujuan</th>
                      <th className="py-4 px-4 font-semibold">Status</th>
                      <th className="py-4 px-4 font-semibold text-center">Aksi Pamong</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs text-zinc-300 font-light">
                    {letters.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-zinc-500 italic font-mono uppercase">Belum ada pengajuan surat masuk.</td>
                      </tr>
                    ) : (
                      letters.map((l) => (
                        <tr key={l.id} className="hover:bg-black/30 transition-colors">
                          <td className="py-4 px-4">
                            <p className="font-bold text-white font-serif">{l.applicantName}</p>
                            <p className="text-[10px] text-zinc-500 font-mono mt-0.5">NIK. {l.applicantNik}</p>
                          </td>
                          <td className="py-4 px-4">
                            <span className="bg-black border border-white/10 text-[#CCFF00] px-2.5 py-0.5 rounded-none font-mono text-[9px] uppercase tracking-wider font-semibold">
                              {l.letterType.split('(')[0]}
                            </span>
                          </td>
                          <td className="py-4 px-4 max-w-xs leading-relaxed">
                            {l.purpose}
                            <p className="text-[10px] text-zinc-500 mt-1 font-mono">Tgl: {l.createdAt}</p>
                          </td>
                          <td className="py-4 px-4">
                            {l.status === 'Pending' && (
                              <span className="text-[9px] text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-none font-semibold uppercase tracking-wider font-mono animate-pulse">Pending</span>
                            )}
                            {l.status === 'Disetujui' && (
                              <span className="text-[9px] text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 px-2.5 py-1 rounded-none font-semibold uppercase tracking-wider font-mono">Disetujui</span>
                            )}
                            {l.status === 'Ditolak' && (
                              <div className="space-y-0.5">
                                <span className="text-[9px] text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-none font-semibold uppercase tracking-wider font-mono">Ditolak</span>
                                <p className="text-[9px] text-rose-500 max-w-[80px] truncate font-mono">{l.notes}</p>
                              </div>
                            )}
                          </td>
                          <td className="py-4 px-4 text-center">
                            {l.status === 'Pending' ? (
                              <div className="flex items-center justify-center space-x-2">
                                <button
                                  onClick={() => onApproveLetter(l.id)}
                                  className="p-1.5 bg-black text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black border border-white/10 rounded-none transition-colors cursor-pointer"
                                  title="Setujui & Cetak"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleOpenRejectModal(l.id)}
                                  className="p-1.5 bg-black text-rose-500 hover:bg-rose-500 hover:text-white border border-white/10 rounded-none transition-colors cursor-pointer"
                                  title="Tolak Permohonan"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ) : (
                              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Terverifikasi</span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: MANAGE COMPLAINTS */}
          {activeSidebarTab === 'aduan' && (
            <div className="space-y-6 animate-fadeIn text-white">
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-lg font-serif font-bold text-white">Manajemen Pengaduan & Laporan Warga</h3>
                <p className="text-xs text-zinc-400 font-light">Daftar aspirasi dan aduan kerusakan fasilitas publik di dusun-dusun Desa Jadimulya.</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {complaints.length === 0 ? (
                  <div className="bg-black/40 border border-dashed border-white/10 p-12 text-center rounded-none text-zinc-500 italic font-mono uppercase">Belum ada aduan warga terdaftar.</div>
                ) : (
                  complaints.map((c) => (
                    <div key={c.id} className="bg-[#121212] border border-white/10 p-5 rounded-none shadow-none flex flex-col sm:flex-row items-start justify-between gap-4 text-white">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2.5">
                          <span className="font-mono text-[9px] font-bold text-[#CCFF00] bg-black border border-white/10 px-2 py-0.5 rounded-none">
                            {c.id}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">{c.category}</span>
                          <span className="inline-flex items-center text-[9px] font-mono text-zinc-300 bg-black px-2.5 py-0.5 rounded-none border border-white/10">
                            <MapPin className="w-3.5 h-3.5 mr-1 text-[#CCFF00]" />
                            {c.dusun}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed font-light">{c.content}</p>
                        <div className="flex items-center space-x-4 text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                          <p>Pelapor: <span className="text-white font-semibold">{c.name}</span> (NIK {c.nik})</p>
                          <span>•</span>
                          <p>Tgl: {c.createdAt}</p>
                        </div>
                      </div>

                      <div className="shrink-0 flex sm:flex-col items-end gap-2.5 w-full sm:w-auto border-t border-white/5 sm:border-t-0 pt-3 sm:pt-0">
                        {/* Status tag */}
                        {c.status === 'Pending' && (
                          <span className="text-[9px] font-bold font-mono uppercase tracking-wider text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-none">Antrean</span>
                        )}
                        {c.status === 'Diproses' && (
                          <span className="text-[9px] font-bold font-mono uppercase tracking-wider text-blue-500 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-none">Peninjauan</span>
                        )}
                        {c.status === 'Selesai' && (
                          <span className="text-[9px] font-bold font-mono uppercase tracking-wider text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 px-2.5 py-1 rounded-none">Selesai</span>
                        )}

                        {/* Status action buttons */}
                        <div className="flex items-center space-x-2.5 ml-auto sm:ml-0 font-mono text-[10px] uppercase tracking-wider font-bold">
                          {c.status === 'Pending' && (
                            <button
                              onClick={() => onResolveComplaint(c.id, 'Diproses')}
                              className="bg-black border border-white/25 text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black px-3 py-1.5 rounded-none cursor-pointer transition-all"
                            >
                              Tinjau Lokasi
                            </button>
                          )}
                          {c.status === 'Diproses' && (
                            <button
                              onClick={() => onResolveComplaint(c.id, 'Selesai')}
                              className="bg-[#CCFF00] text-black px-3 py-1.5 rounded-none cursor-pointer hover:bg-[#b5e600] transition-all"
                            >
                              Selesaikan Laporan
                            </button>
                          )}
                          {c.status === 'Selesai' && (
                            <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest italic">Ditangani</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: SYSTEM CONFIGS */}
          {activeSidebarTab === 'pengaturan' && (
            <div className="bg-[#121212] border border-white/10 p-6 rounded-none shadow-none space-y-6 animate-fadeIn text-white">
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-lg font-serif font-bold text-white">Pengaturan Portal Desa</h3>
                <p className="text-xs text-zinc-400 font-light">Atur konfigurasi server digital dan variabel notifikasi administrasi.</p>
              </div>

              <div className="space-y-4 text-xs font-light text-zinc-400 leading-relaxed">
                <div className="p-4 bg-black border border-white/10 rounded-none space-y-2.5">
                  <h4 className="font-bold text-[#CCFF00] uppercase text-[10px] font-mono tracking-widest">Notifikasi SMS / WA Gateway</h4>
                  <p>Status pengerjaan surat (Disetujui/Ditolak) disinkronisasikan otomatis dengan gateway komunikasi seluler warga melalui nomor WA yang dicantumkan.</p>
                </div>

                <div className="p-4 bg-black border border-white/10 rounded-none space-y-2.5">
                  <h4 className="font-bold text-[#CCFF00] uppercase text-[10px] font-mono tracking-widest">Integrasi Tanda Tangan Elektronik (TTE)</h4>
                  <p>Dokumen yang disetujui akan dibubuhi QR Code tanda tangan elektronik resmi Kepala Desa Jadimulya, tersertifikasi Balai Sertifikasi Elektronik (BSrE).</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Interactive Modal for rejection reasons */}
      {selectedLetterForReject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fadeIn text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#121212] border border-white/10 rounded-none p-6 w-full max-w-md shadow-2xl space-y-4"
          >
            <h3 className="text-sm font-semibold font-serif text-white">Alasan Penolakan Permohonan</h3>
            <textarea
              rows={3}
              value={rejectionNotes}
              onChange={(e) => setRejectionNotes(e.target.value)}
              placeholder="Contoh: Lampirkan pas foto SKU terbaru, berkas NIK Anda tidak terdaftar di Dusun Sukamaju."
              className="w-full px-3.5 py-2 text-xs bg-black border border-white/10 rounded-none text-white focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none transition-all resize-none"
            />
            <div className="flex space-x-2 font-mono text-xs uppercase tracking-wider font-bold">
              <button
                onClick={() => setSelectedLetterForReject(null)}
                className="w-1/2 py-2 border border-white/10 rounded-none text-zinc-400 hover:bg-zinc-900 transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmReject}
                className="w-1/2 py-2 bg-rose-600 text-white rounded-none hover:bg-rose-500 transition-all cursor-pointer"
              >
                Tolak Berkas
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
