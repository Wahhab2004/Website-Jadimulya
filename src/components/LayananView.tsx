import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Search, CheckCircle, Clock, AlertTriangle, HelpCircle, MessageSquare, Plus, ChevronRight } from 'lucide-react';
import { LetterApplication, Complaint } from '../types';

interface LayananViewProps {
  letters: LetterApplication[];
  onAddLetter: (newLetter: LetterApplication) => void;
  complaints: Complaint[];
  onAddComplaint: (newComplaint: Complaint) => void;
}

export default function LayananView({ letters, onAddLetter, complaints, onAddComplaint }: LayananViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'surat' | 'status' | 'aduan'>('surat');
  
  // Search parameters for tracking
  const [searchNik, setSearchNik] = useState('');
  const [trackedLetters, setTrackedLetters] = useState<LetterApplication[] | null>(null);
  const [trackedComplaints, setTrackedComplaints] = useState<Complaint[] | null>(null);

  // Success indicators
  const [letterSubmitted, setLetterSubmitted] = useState(false);
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);

  // Form states
  const [letterForm, setLetterForm] = useState({
    name: '',
    nik: '',
    letterType: 'Surat Keterangan Usaha (SKU)',
    purpose: '',
  });

  const [complaintForm, setComplaintForm] = useState({
    name: '',
    nik: '',
    dusun: 'Dusun Krajan',
    category: 'Infrastruktur',
    content: '',
  });

  // Handle letter form inputs
  const handleLetterFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setLetterForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLetterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (letterForm.nik.length !== 16) {
      alert('Nomor Induk Kependudukan (NIK) harus tepat 16 digit angka!');
      return;
    }

    const newLetter: LetterApplication = {
      id: `LET-${Math.floor(Math.random() * 9000) + 1000}`,
      applicantName: letterForm.name,
      applicantNik: letterForm.nik,
      letterType: letterForm.letterType,
      purpose: letterForm.purpose,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };

    onAddLetter(newLetter);
    setLetterSubmitted(true);
    setTimeout(() => {
      setLetterSubmitted(false);
      setLetterForm({ name: '', nik: '', letterType: 'Surat Keterangan Usaha (SKU)', purpose: '' });
      // Switch to tracking view automatically
      setSearchNik(newLetter.applicantNik);
      handleTrack(newLetter.applicantNik);
      setActiveSubTab('status');
    }, 2000);
  };

  // Handle complaint form inputs
  const handleComplaintFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setComplaintForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (complaintForm.nik.length !== 16) {
      alert('Nomor Induk Kependudukan (NIK) harus tepat 16 digit angka!');
      return;
    }

    const newComplaint: Complaint = {
      id: `ADU-${Math.floor(Math.random() * 9000) + 1000}`,
      name: complaintForm.name,
      nik: complaintForm.nik,
      dusun: complaintForm.dusun,
      category: complaintForm.category,
      content: complaintForm.content,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };

    onAddComplaint(newComplaint);
    setComplaintSubmitted(true);
    setTimeout(() => {
      setComplaintSubmitted(false);
      setComplaintForm({ name: '', nik: '', dusun: 'Dusun Krajan', category: 'Infrastruktur', content: '' });
      // Switch to tracking view automatically
      setSearchNik(newComplaint.nik);
      handleTrack(newComplaint.nik);
      setActiveSubTab('status');
    }, 2000);
  };

  // Tracking engine
  const handleTrack = (customNik?: string) => {
    const nikToSearch = customNik || searchNik;
    if (nikToSearch.length !== 16) {
      alert('NIK pelacak harus tepat 16 digit angka!');
      return;
    }
    
    const matchedLetters = letters.filter((l) => l.applicantNik === nikToSearch);
    const matchedComplaints = complaints.filter((c) => c.nik === nikToSearch);
    
    setTrackedLetters(matchedLetters);
    setTrackedComplaints(matchedComplaints);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
      
      {/* Title & Introduction */}
      <div className="space-y-3 mb-10 text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">Pelayanan Publik Mandiri</p>
        <h1 className="text-3xl font-serif font-bold text-white tracking-tight">Layanan Administrasi Mandiri Warga</h1>
        <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed">
          Ajukan permohonan surat keterangan kependudukan atau salurkan aduan fasilitas publik tanpa perlu mengantre lama di balaidesa.
        </p>
        <div className="w-12 h-0.5 bg-[#CCFF00] mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Instructions and Mode Switcher */}
        <div className="lg:col-span-4 bg-[#121212] border border-white/10 p-6 rounded-none space-y-6 text-white">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold font-serif text-white">Pilih Jenis Pelayanan</h3>
            <p className="text-xs text-zinc-500 font-light">Navigasi fitur administrasi digital warga.</p>
          </div>

          {/* Mode Tabs Buttons list */}
          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-wider">
            <button
              onClick={() => setActiveSubTab('surat')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-none text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                activeSubTab === 'surat'
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <FileText className="w-4.5 h-4.5" />
                <span>Pengajuan Surat Mandiri</span>
              </div>
              <Plus className="w-4 h-4 shrink-0" />
            </button>

            <button
              onClick={() => {
                setActiveSubTab('status');
                if (searchNik) handleTrack(searchNik);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-none text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                activeSubTab === 'status'
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Search className="w-4.5 h-4.5" />
                <span>Lacak Status & Histori</span>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              onClick={() => setActiveSubTab('aduan')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-none text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                activeSubTab === 'aduan'
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <MessageSquare className="w-4.5 h-4.5" />
                <span>Pengaduan Warga (Lapor)</span>
              </div>
              <Plus className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Instructions Box */}
          <div className="p-4 bg-black border border-white/10 rounded-none space-y-3.5 text-xs text-zinc-400 leading-relaxed font-light">
            <h4 className="font-bold flex items-center space-x-1.5 uppercase tracking-widest text-[10px] text-[#CCFF00] font-mono">
              <HelpCircle className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span>Petunjuk Pelayanan</span>
            </h4>
            <ol className="list-decimal pl-4 space-y-1.5">
              <li>Siapkan nomor NIK KTP/KK yang terdaftar di Desa Jadimulya.</li>
              <li>Isikan data nama dan peruntukan surat secara lengkap & jelas.</li>
              <li>Setelah berhasil mengirimkan data, klik menu <span className="font-semibold text-white">Lacak Status</span>.</li>
              <li>Masukkan NIK Anda untuk memantau status persetujuan dari jajaran pamong balaidesa.</li>
            </ol>
          </div>
        </div>

        {/* Right Side: Tab Containers */}
        <div className="lg:col-span-8 bg-[#121212] border border-white/10 p-6 sm:p-8 rounded-none min-h-[420px] text-white">
          
          {/* TAB 1: SUBMIT LETTER */}
          {activeSubTab === 'surat' && (
            <div className="space-y-6">
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-lg font-serif font-bold text-white">Formulir Permohonan Surat Keterangan</h3>
                <p className="text-xs text-zinc-400 font-light">Pilihlah klasifikasi surat sesuai peruntukan administrasi Anda.</p>
              </div>

              {letterSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-none border border-[#CCFF00] bg-[#CCFF00]/10 text-[#CCFF00] flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-white">Data Permohonan Terkirim!</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                    Berkas pengajuan surat Anda telah masuk antrean admin balaidesa. Anda akan dialihkan secara otomatis ke menu pelacak status.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLetterSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Nama Lengkap Pemohon</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={letterForm.name}
                        onChange={handleLetterFormChange}
                        placeholder="Sesuai KTP (Contoh: Ahmad Hidayat)"
                        className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">NIK KTP (16 Digit)</label>
                      <input
                        required
                        type="text"
                        maxLength={16}
                        pattern="\d{16}"
                        name="nik"
                        value={letterForm.nik}
                        onChange={handleLetterFormChange}
                        placeholder="Contoh: 3302151204850001"
                        className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Klasifikasi Surat Pengantar</label>
                    <select
                      name="letterType"
                      value={letterForm.letterType}
                      onChange={handleLetterFormChange}
                      className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white bg-no-repeat transition-all"
                    >
                      <option value="Surat Keterangan Usaha (SKU)" className="bg-zinc-900">Surat Keterangan Usaha (SKU) - Untuk Kredit BUMDes/Bank</option>
                      <option value="Surat Keterangan Domisili (SKD)" className="bg-zinc-900">Surat Keterangan Domisili (SKD) - Pengantar Domisili Kerja</option>
                      <option value="Surat Keterangan Tidak Mampu (SKTM)" className="bg-zinc-900">Surat Keterangan Tidak Mampu (SKTM) - Subsidi Sekolah/KIP</option>
                      <option value="Surat Pengantar Kartu Keluarga" className="bg-zinc-900">Surat Pengantar Kartu Keluarga (SPKK) - Urus KK Baru</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Tujuan / Keperluan Surat</label>
                    <textarea
                      required
                      rows={4}
                      name="purpose"
                      value={letterForm.purpose}
                      onChange={handleLetterFormChange}
                      placeholder="Jelaskan secara detail, contoh: Sebagai kelengkapan pengajuan pembiayaan modal kerja warung sembako ke BUMDes Makmur."
                      className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#CCFF00] hover:bg-[#b5e600] text-black text-xs font-mono uppercase font-bold tracking-wider py-3.5 rounded-none shadow-lg shadow-[#CCFF00]/10 transition-colors cursor-pointer"
                  >
                    Kirim Permohonan Surat
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: TRACK STATUS */}
          {activeSubTab === 'status' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-lg font-serif font-bold text-white">Lacak Berkas & Laporan Anda</h3>
                <p className="text-xs text-zinc-400 font-light">Masukkan nomor induk kependudukan untuk memantau status pengerjaan.</p>
              </div>

              {/* Input Tracking Row */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  maxLength={16}
                  value={searchNik}
                  onChange={(e) => setSearchNik(e.target.value)}
                  placeholder="Masukkan 16 Digit NIK Anda"
                  className="grow px-4 py-3 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                />
                <button
                  id="lacak-btn"
                  onClick={() => handleTrack()}
                  className="bg-[#CCFF00] hover:bg-[#b5e600] text-black font-bold text-xs px-6 py-3 rounded-none transition-colors cursor-pointer shrink-0 font-mono uppercase tracking-wider"
                >
                  Cari Berkas
                </button>
              </div>

              {/* Results display */}
              <div className="space-y-6">
                {trackedLetters === null ? (
                  <div className="text-center py-12 bg-black/40 border border-dashed border-white/10 rounded-none">
                    <p className="text-xs text-zinc-500 font-mono">Menunggu NIK Anda untuk melakukan pencarian di basis data.</p>
                  </div>
                ) : (
                  <div className="space-y-6 animate-fadeIn">
                    {/* Letters segment */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">Hasil Permohonan Surat ({trackedLetters.length})</h4>
                      {trackedLetters.length === 0 ? (
                        <p className="text-xs text-zinc-500 italic font-light">Tidak ada data permohonan surat aktif untuk NIK ini.</p>
                      ) : (
                        <div className="grid grid-cols-1 gap-4">
                          {trackedLetters.map((l) => (
                            <div key={l.id} className="border border-white/10 p-4 rounded-none flex items-start justify-between bg-black/60">
                              <div className="space-y-1.5">
                                <div className="flex items-center space-x-2">
                                  <span className="font-mono text-[9px] font-bold text-[#CCFF00] bg-black border border-white/10 px-2 py-0.5 rounded-none">
                                    {l.id}
                                  </span>
                                  <h5 className="text-xs font-bold text-white font-serif">{l.letterType}</h5>
                                </div>
                                <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                                  <span className="font-medium text-zinc-300">Tujuan:</span> {l.purpose}
                                </p>
                                <p className="text-[10px] text-zinc-500 font-mono">Diajukan: {l.createdAt}</p>
                              </div>

                              <div className="shrink-0">
                                {l.status === 'Pending' && (
                                  <span className="inline-flex items-center space-x-1 text-[9px] font-bold font-mono uppercase tracking-wider text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-none">
                                    <Clock className="w-3 h-3 animate-spin" />
                                    <span>Diproses</span>
                                  </span>
                                )}
                                {l.status === 'Disetujui' && (
                                  <div className="space-y-1 text-right">
                                    <span className="inline-flex items-center space-x-1 text-[9px] font-bold font-mono uppercase tracking-wider text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 px-2.5 py-1 rounded-none">
                                      <CheckCircle className="w-3 h-3" />
                                      <span>Disetujui</span>
                                    </span>
                                    <p className="text-[9px] text-[#CCFF00] font-medium font-mono uppercase tracking-wider">Bisa Diambil</p>
                                  </div>
                                )}
                                {l.status === 'Ditolak' && (
                                  <div className="space-y-1 text-right">
                                    <span className="inline-flex items-center space-x-1 text-[9px] font-bold font-mono uppercase tracking-wider text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-none">
                                      <AlertTriangle className="w-3 h-3" />
                                      <span>Ditolak</span>
                                    </span>
                                    <p className="text-[9px] text-rose-500 font-medium max-w-[100px] truncate font-mono">{l.notes}</p>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Complaints segment */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">Histori Laporan Pengaduan ({trackedComplaints.length})</h4>
                      {trackedComplaints.length === 0 ? (
                        <p className="text-xs text-zinc-500 italic font-light">Tidak ada aduan aktif terdaftar untuk NIK ini.</p>
                      ) : (
                        <div className="grid grid-cols-1 gap-4">
                          {trackedComplaints.map((c) => (
                            <div key={c.id} className="border border-white/10 p-4 rounded-none flex items-start justify-between bg-black/60">
                              <div className="space-y-1.5">
                                <div className="flex items-center space-x-2">
                                  <span className="font-mono text-[9px] font-bold text-amber-500 bg-black border border-white/10 px-2 py-0.5 rounded-none">
                                    {c.id}
                                  </span>
                                  <span className="text-[9px] font-semibold text-zinc-400 font-mono uppercase tracking-wider">{c.category}</span>
                                </div>
                                <p className="text-xs text-zinc-350 font-light">{c.content}</p>
                                <p className="text-[10px] text-zinc-500 font-mono">Dilaporkan: {c.createdAt}</p>
                              </div>

                              <div className="shrink-0">
                                {c.status === 'Pending' && (
                                  <span className="inline-flex items-center space-x-1 text-[9px] font-bold font-mono uppercase tracking-wider text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-none">
                                    <Clock className="w-3 h-3 animate-pulse" />
                                    <span>Menunggu</span>
                                  </span>
                                )}
                                {c.status === 'Diproses' && (
                                  <span className="inline-flex items-center space-x-1 text-[9px] font-bold font-mono uppercase tracking-wider text-blue-500 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-none">
                                    <Clock className="w-3 h-3" />
                                    <span>Peninjauan</span>
                                  </span>
                                )}
                                {c.status === 'Selesai' && (
                                  <span className="inline-flex items-center space-x-1 text-[9px] font-bold font-mono uppercase tracking-wider text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 px-2.5 py-1 rounded-none">
                                    <CheckCircle className="w-3 h-3" />
                                    <span>Selesai</span>
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: REPORT COMPLAINT */}
          {activeSubTab === 'aduan' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-lg font-serif font-bold text-white">Suara Warga / Pengaduan & Aspirasi</h3>
                <p className="text-xs text-zinc-400 font-light">Laporkan kendala fasilitas, infrastruktur, atau pelayanan dusun secara akurat.</p>
              </div>

              {complaintSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-none border border-[#CCFF00] bg-[#CCFF00]/10 text-[#CCFF00] flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-white">Aduan Berhasil Dilaporkan!</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                    Aduan Anda sudah kami teruskan ke pamong dusun terkait untuk peninjauan lapangan. Anda akan dialihkan ke menu pelacak status.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleComplaintSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Nama Pelapor</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={complaintForm.name}
                        onChange={handleComplaintFormChange}
                        placeholder="Contoh: Bambang Susanto"
                        className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">NIK Pelapor (16 digit)</label>
                      <input
                        required
                        type="text"
                        maxLength={16}
                        pattern="\d{16}"
                        name="nik"
                        value={complaintForm.nik}
                        onChange={handleComplaintFormChange}
                        placeholder="Masukkan 16 digit NIK Anda"
                        className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Wilayah Domisili</label>
                      <select
                        name="dusun"
                        value={complaintForm.dusun}
                        onChange={handleComplaintFormChange}
                        className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white bg-no-repeat transition-all"
                      >
                        <option value="Dusun Krajan" className="bg-zinc-900">Dusun Krajan</option>
                        <option value="Dusun Mekarsari" className="bg-zinc-900">Dusun Mekarsari</option>
                        <option value="Dusun Sukamaju" className="bg-zinc-900">Dusun Sukamaju</option>
                        <option value="Dusun Tanjung" className="bg-zinc-900">Dusun Tanjung</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Kategori Laporan</label>
                      <select
                        name="category"
                        value={complaintForm.category}
                        onChange={handleComplaintFormChange}
                        className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white bg-no-repeat transition-all"
                      >
                        <option value="Infrastruktur" className="bg-zinc-900">Infrastruktur (Jalan Rusak, Irigasi, Jembatan)</option>
                        <option value="Pelayanan Publik" className="bg-zinc-900">Pelayanan Publik (Balaidesa, Pengurusan KK)</option>
                        <option value="Lingkungan" className="bg-zinc-900">Lingkungan (Sampah, Kebakaran Hutan)</option>
                        <option value="Keamanan" className="bg-zinc-900">Keamanan (Ronda, Pencurian, Kamtibmas)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Isi Laporan / Aspirasi</label>
                    <textarea
                      required
                      rows={4}
                      name="content"
                      value={complaintForm.content}
                      onChange={handleComplaintFormChange}
                      placeholder="Jelaskan secara kronologis kejadian atau kerusakan fasilitas. Contoh: Lampu jalan penerangan utama di Dusun Krajan RT04 mati sejak 4 hari lalu, rawan tindak keamanan..."
                      className="w-full px-4 py-2.5 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#CCFF00] hover:bg-[#b5e600] text-black text-xs font-mono uppercase font-bold tracking-wider py-3.5 rounded-none shadow-lg shadow-[#CCFF00]/10 transition-colors cursor-pointer"
                  >
                    Kirim Laporan Pengaduan
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
