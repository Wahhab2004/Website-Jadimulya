import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Star, Phone, CheckCircle, Mail, MessageSquare } from 'lucide-react';
import { PotentialItem } from '../types';

export default function PotensiView() {
  const [filter, setFilter] = useState<string>('Semua');
  const [showModal, setShowModal] = useState<boolean>(false);
  const [partnershipSubmitted, setPartnershipSubmitted] = useState<boolean>(false);
  const [partnerForm, setPartnerForm] = useState({
    name: '',
    institution: '',
    email: '',
    phone: '',
    interests: 'UMKM',
    message: '',
  });

  const potentials: PotentialItem[] = [
    {
      id: 'anyaman',
      title: 'Anyaman Bambu Kreatif',
      category: 'UMKM',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBF9BevsxRqafuGDV5goxl_FDS9o5xXmL-VpiLL4U0llNOUAZW23wcoLGBV_bK1HgTrDlgZYh-7rmiEJov3uVLz4Mrpy22EDmHinKjV0QRt3a38hhPBvmPYgi5qQuFiSSMr1ZHSJyHLNqY1rYg_KDzDY-EjvypvHMjluoHN5_n2QP2ELKXMvW6_vbfs9yYZlarIuB7cc57s_mZp4nuiEW6cAwFUyBOi0Bl03_-b_a-LAtGk4YQ8Smja',
      description: 'Hasil kerajinan tangan bernilai seni tinggi, memadukan tradisi turun-temurun dengan estetika modern seperti keranjang hampers, tudung saji, dan lampu hias interior.',
      features: ['100% Serat Bambu Alami', 'Dibuat Manual (Handmade)', 'Tembus Pasar Ekspor'],
    },
    {
      id: 'curug',
      title: 'Curug Jadimulya Permai',
      category: 'Wisata',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqyOZSET47R3yAiVL9aFbl0FRrfljFN3H27rosuL0wdtWLUGdFspdU4Pua0W-pNZRqzreQjAe7bTQCSLTplji40TC5xDWoZ4rXIzLinEbWB3TRG9TZhlHp0pTyqqNYAUTF8oO8MAKR1RD5PtD3HnMs5WIcBiAPHAZjeuLYO9buo1hpP5Z88zIyFR19j3lg9miZgHFQK3og-VHeUL0UPg5viyPg0DYYRgf6Eh2XhTFWc44dueQFLV2Z',
      description: 'Destinasi wisata air terjun bertingkat yang dikelilingi hutan hujan asri. Sangat ideal untuk tracking santai, terapi udara pegunungan, serta spot fotografi lanskap.',
      features: ['Ketinggian Total 25m', 'Fasilitas Camping Ground', 'Akses Jalan Beraspal'],
    },
    {
      id: 'kopi',
      title: 'Kopi Robusta Jadimulya',
      category: 'Pertanian',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4cuAurvY3bWka-p7P7O7JBAYlkTzGaJPtECTlsMQn5ripucxeRWfu7jVfeM9CBTL7deFu0lKojXswslSG3AARA2hBzuiUAHjZBklOZVHa5Eutx-XyJcGNGpJn0OVt7tLy4hHuniA7F_QinhqNECunu9xNo3f0GM4bvPjhVUNztYhsklJr51evAt-mzf-9H4dWcbvG7BNOW8XCVqenCLjZDvaq-DYyUSezhatF1DEchHVexQhml8wH',
      description: 'Dipanen dari ketinggian 800 MDPL, menghasilkan profil rasa yang kuat berpadu sentuhan cokelat karamel alami berkat proses roasting medium tradisional pedesaan.',
      features: ['Pupuk Organik Ramah Lingkungan', 'Sortasi Biji Ceri Merah', 'Kadar Kafein Tinggi'],
    },
    {
      id: 'batik',
      title: 'Batik Tulis Sekar Jagad',
      category: 'UMKM',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAVagZDaPTKAUmrxayc4ngm561jbqZZ9Mu5hqtGd-Z2AAXaSuBlPXN9LJWn4jEM7E_8tmE5l2-wnr8a15RW9JOmNnwyNUvuT6B5__I_Y23D7ht7KhMd1CPLEFQmMK7IwaV5KuH8PnFev3BEzMsZMpgFJc7algFz83LHmv0etCCBd66Nx4rBeiWO3J2rWx0JcVchB9CF2nu-CFQSJ9XqjAGCThIwb_sJe1mI0Wy9gwbw_fgjc-4lCjr',
      description: 'Seni goresan malam (wax) di atas kain sutera yang melambangkan keanekaragaman flora nusantara, menggunakan pewarnaan alami kulit kayu mahoni dan daun indigo.',
      features: ['Canting Tulis Manual', 'Pewarna Alami Non-Kimia', 'Desain Khas Lereng Slamet'],
    },
    {
      id: 'buah',
      title: 'Sentra Buah Tropis',
      category: 'Pertanian',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0Zz72jm0qFd0B-M8jcIOi6h4AVTHE5kptnq5ylnvhKufGQvSrX01tGAJBeV9foeF_g-ZSK0zNmZBXrQTQ9H1mXnLfxtHwgEIjVh4UJlMOy1s_CkWp325Nl2j4Pzy0TDHG875eyKzCEvMMqbhxalxONpsbVuMBTVekUB8SYsoJVnequkKbAaLjM7kFETHIAbJiaD407gL5kYHuvwMZ8sEjUUfGrv_zgAgKJJzZIE7AUKl32e5oBLUW',
      description: 'Lembah kebun hortikultura budidaya buah durian bawor, alpukat mentega, dan manggis madu yang dapat dinikmati pengunjung secara langsung dengan sensasi petik segar di dahan.',
      features: ['Sistem Irigasi Tetes', 'Bebas Pestisida Kimia', 'Sertifikasi Keamanan Pangan'],
    },
    {
      id: 'kuliner',
      title: 'Kampung Kuliner Tradisional',
      category: 'Wisata',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTMTs6xeXFkKXZW53nWdGlY3VyCAgKKfSDau0Tu69lHN2SVOTpKbidLC9vHuE6JKOXN4GS0MsJO_JEMKpdzCZJJ1-2zh8ybmJyv4llyVfvrPZH1uY0kwDKsYY8fyO-Q3qhE-k-y1cpQIqCwZY2IRGh_6J8wOcTdK0B9z17hLvT70cC8udebh6PzT1teVa2iVeW1O-Cs83apEoRNf27tXeh45TK_VdsZJ9sS8qQ4yTnILMEXDCltyls',
      description: 'Sentra makanan legendaris khas Jadimulya seperti Nasi Liwet Kendil, Gethuk Bakar Kemiri, dan wedang rempah penghangat tubuh yang disajikan di joglo-joglo tepi sawah.',
      features: ['Bahan Pangan Organik Lokal', 'Cara Masak Anglo Kayu Bakar', 'Harga Terjangkau Terstandar'],
    },
  ];

  const filteredPotentials = potentials.filter(
    (p) => filter === 'Semua' || p.category === filter
  );

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPartnerForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPartnershipSubmitted(true);
    setTimeout(() => {
      setPartnershipSubmitted(false);
      setShowModal(false);
      setPartnerForm({ name: '', institution: '', email: '', phone: '', interests: 'UMKM', message: '' });
    }, 2500);
  };

  return (
    <div className="space-y-16 pb-16 animate-fadeIn">
      
      {/* Banner / Hero Section */}
      <div className="relative h-[320px] sm:h-[380px] flex items-center justify-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbF2ftavQHPvUSXjftMmohUIqn7Jk4Y6vWfzXMoIJM8In-NiDbS0TRhj6hnqgGJoGECSA4_MssKOeoRDSfI3VBKY9Lq-D6VEzrZ3TQRzgDB4dp_498eQn6zpuOWJK65Qk28FSVxEC8rm_J2J42GBPmsZVfRsGsnH_jORH5GC0XASftf5RtAb8Dy0Q_iAQ-Qge0dVnG83vndgb8Kp9X7GgalyptP0NSp26iQc2ynpIbyyTW3NfEEbOa" 
            alt="Pertanian Desa Jadimulya" 
            className="w-full h-full object-cover filter brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 space-y-4 max-w-4xl mx-auto">
          <span className="bg-[#CCFF00]/10 border border-[#CCFF00]/30 px-3 py-1 rounded-none text-[10px] uppercase font-mono tracking-widest text-[#CCFF00] font-semibold">
            Unggulan Lokal & Potensi
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Potensi & Komoditas Desa Jadimulya
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-2xl mx-auto">
            Karya anyaman bambu bernilai ekspor, ekowisata alam permai, serta kualitas pertanian kopi robusta melambangkan kerja keras warga.
          </p>
        </div>
      </div>

      {/* Main Grid, Filters, and Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Navigation Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {['Semua', 'UMKM', 'Pertanian', 'Wisata'].map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase()}`}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-none text-xs font-mono uppercase tracking-wider font-semibold border transition-all duration-300 cursor-pointer ${
                (filter === cat)
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black shadow-lg shadow-[#CCFF00]/10'
                  : 'bg-[#121212] border-white/10 text-zinc-400 hover:border-[#CCFF00] hover:text-white'
              }`}
            >
              {cat === 'Semua' ? 'Semua Potensi' : cat}
            </button>
          ))}
        </div>

        {/* Potential List Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPotentials.map((item, index) => {
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-[#121212] rounded-none overflow-hidden border border-white/10 flex flex-col h-full group"
                >
                  {/* Card Media Header */}
                  <div className="h-56 relative overflow-hidden shrink-0 border-b border-white/10">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-4 left-4 text-[9px] uppercase font-mono tracking-widest font-bold px-2.5 py-1 bg-black border border-white/10 text-[#CCFF00] rounded-none shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  {/* Card Content body */}
                  <div className="p-6 flex flex-col justify-between grow space-y-6">
                    <div className="space-y-3.5">
                      <h3 className="text-lg font-serif font-bold text-white leading-snug group-hover:text-[#CCFF00] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed font-light">
                        {item.description}
                      </p>
                      
                      {/* Technical features tags list */}
                      <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                        {item.features.map((feat) => (
                          <span key={feat} className="inline-flex items-center text-[9px] font-medium text-zinc-400 bg-black/60 px-2.5 py-1 rounded-none border border-white/10 font-mono uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 bg-[#CCFF00] mr-1.5 shrink-0" />
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setPartnerForm(prev => ({ ...prev, interests: item.category }));
                        setShowModal(true);
                      }}
                      className="w-full bg-transparent hover:bg-[#CCFF00]/10 text-zinc-300 hover:text-[#CCFF00] font-mono uppercase tracking-wider font-bold text-xs py-3 rounded-none border border-white/20 hover:border-[#CCFF00]/40 transition-all cursor-pointer"
                    >
                      Buka Kerja Sama / Kemitraan
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

      {/* Ingin Menjadi Mitra Kami - Partnership Banner CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#121212] border border-white/10 rounded-none p-8 sm:p-12 text-white relative overflow-hidden"
        >
          {/* Decorative background radial light */}
          <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-[#CCFF00]/5 blur-3xl -z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-block bg-black border border-white/10 text-[#CCFF00] text-[10px] uppercase font-mono tracking-widest px-3 py-1 rounded-none font-semibold">
                PELUANG MITRA BUMDES
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">Ingin Menjadi Mitra Kerja Kami?</h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-3xl">
                Badan Usaha Milik Desa (BUMDes) "Jadimulya Makmur" membuka pintu kerja sama untuk investor, distributor retail, kurator wisata kuliner, maupun agen travel guna mendistribusikan anyaman, kopi robusta, dan mengemas paket wisata terpadu secara profesional.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 w-full shrink-0">
              <button
                id="mitra-btn"
                onClick={() => setShowModal(true)}
                className="w-full bg-[#CCFF00] hover:bg-[#b5e600] text-black font-mono uppercase tracking-wider font-bold py-3.5 px-6 rounded-none transition-all duration-300 shadow-lg shadow-[#CCFF00]/10 hover:scale-[1.02] cursor-pointer"
              >
                Ajukan Proposal Kemitraan
              </button>
              <a
                href="https://wa.me/6281123456789"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-black hover:bg-zinc-900 text-zinc-200 text-xs font-mono uppercase tracking-wider py-3.5 px-6 rounded-none border border-white/10 hover:border-[#CCFF00] transition-all text-center flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 text-[#CCFF00]" />
                <span>Hubungi via WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Modal Form for Partnership */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fadeIn">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-[#121212] border border-white/10 rounded-none p-6 sm:p-8 w-full max-w-lg relative overflow-hidden"
          >
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setShowModal(false)}
                className="text-zinc-400 hover:text-white text-xl font-light focus:outline-none bg-black border border-white/10 h-8 w-8 rounded-none flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {partnershipSubmitted ? (
              <div className="py-12 text-center space-y-4 text-white">
                <div className="w-16 h-16 rounded-none border border-[#CCFF00] bg-[#CCFF00]/10 text-[#CCFF00] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white">Proposal Kemitraan Terkirim!</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                  Terima kasih atas antusiasme Anda. Pihak manajemen BUMDes Jadimulya Makmur akan mempelajari proposal Anda dan menghubungi via Email / WA dalam 2x24 jam kerja.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5 text-zinc-100">
                <div className="space-y-1.5 text-center sm:text-left">
                  <h3 className="text-xl font-serif font-bold text-white flex items-center justify-center sm:justify-start space-x-2">
                    <Award className="w-5 h-5 text-[#CCFF00]" />
                    <span>Ajukan Kemitraan</span>
                  </h3>
                  <p className="text-xs text-zinc-400 font-light">
                    Silakan isi profil singkat Anda untuk memulai kolaborasi pengembangan dengan BUMDes.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Nama Lengkap</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={partnerForm.name}
                        onChange={handleFormChange}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full px-3.5 py-2 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Perusahaan / Instansi</label>
                      <input
                        required
                        type="text"
                        name="institution"
                        value={partnerForm.institution}
                        onChange={handleFormChange}
                        placeholder="Contoh: PT Kuliner Nusantara"
                        className="w-full px-3.5 py-2 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Email Kerja</label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={partnerForm.email}
                        onChange={handleFormChange}
                        placeholder="budi@perusahaan.com"
                        className="w-full px-3.5 py-2 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Nomor Telp / WhatsApp</label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={partnerForm.phone}
                        onChange={handleFormChange}
                        placeholder="08123456789"
                        className="w-full px-3.5 py-2 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Fokus Minat Sektor Potensi</label>
                    <select
                      name="interests"
                      value={partnerForm.interests}
                      onChange={handleFormChange}
                      className="w-full px-3.5 py-2 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white bg-no-repeat transition-all"
                    >
                      <option value="UMKM" className="bg-zinc-900">UMKM (Kerajinan Anyaman & Batik)</option>
                      <option value="Pertanian" className="bg-zinc-900">Pertanian (Komoditas Kopi & Buah)</option>
                      <option value="Wisata" className="bg-zinc-900">Wisata (Curug & Homestay Kuliner)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Pesan Singkat Rencana Kerja Sama</label>
                    <textarea
                      required
                      rows={3}
                      name="message"
                      value={partnerForm.message}
                      onChange={handleFormChange}
                      placeholder="Jelaskan secara singkat ide distribusi, pemesanan kargo, atau investasi paket wisata Anda..."
                      className="w-full px-3.5 py-2 text-xs bg-black border border-white/10 rounded-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] outline-none text-white transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex space-x-3 font-mono text-xs uppercase tracking-wider font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="w-1/2 border border-white/10 text-zinc-400 py-3 rounded-none hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-[#CCFF00] hover:bg-[#b5e600] text-black py-3 rounded-none transition-colors shadow-md shadow-[#CCFF00]/10 cursor-pointer font-bold"
                  >
                    Kirim Proposal
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}

    </div>
  );
}
