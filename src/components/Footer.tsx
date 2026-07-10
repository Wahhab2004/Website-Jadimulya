import React from 'react';
import { Landmark, Mail, Phone, MapPin, Heart } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  setIsAdmin: (admin: boolean) => void;
}

export default function Footer({ setCurrentTab, setIsAdmin }: FooterProps) {
  const quickLinks = [
    { id: 'beranda', label: 'Beranda Utama' },
    { id: 'sejarah', label: 'Sejarah & Budaya' },
    { id: 'struktur', label: 'Struktur Pemerintahan' },
    { id: 'potensi', label: 'Potensi & UMKM' },
    { id: 'statistik', label: 'Statistik Demografi' },
    { id: 'layanan', label: 'Layanan Mandiri Warga' },
  ];

  return (
    <footer className="bg-[#080808] text-zinc-400 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* About Column */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center space-x-2.5 text-white">
            <div className="bg-[#CCFF00] p-2 rounded-none text-black">
              <Landmark className="h-5 w-5" />
            </div>
            <span className="text-lg font-serif font-bold tracking-wide">Desa Jadimulya</span>
          </div>
          <p className="text-xs leading-relaxed text-zinc-400 font-light">
            Membangun masa depan dari akar tradisi agraris yang kuat, melestarikan nilai luhur kerajinan dan budaya demi kesejahteraan masyarakat desa.
          </p>
          <div className="flex space-x-3 text-[10px] font-mono text-[#CCFF00]">
            <span className="px-2 py-1 bg-zinc-900 border border-white/10">ISO 9001:2015</span>
            <span className="px-2 py-1 bg-zinc-900 border border-white/10">Smart Village</span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-100 uppercase tracking-widest mb-4 font-mono text-[#CCFF00]">Peta Navigasi</h4>
          <ul className="space-y-2.5 text-xs font-mono uppercase tracking-wider">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => {
                    setCurrentTab(link.id);
                    setIsAdmin(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#CCFF00] transition-colors cursor-pointer text-left font-medium"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info Column */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-100 uppercase tracking-widest mb-4 font-mono text-[#CCFF00]">Kontak Pemerintah</h4>
          <ul className="space-y-3.5 text-xs font-light">
            <li className="flex items-start space-x-2.5">
              <MapPin className="h-5 w-5 text-[#CCFF00] shrink-0 mt-0.5" />
              <span className="text-zinc-300">
                Jl. Alun-Alun Utara No. 12, Dusun Krajan, Desa Jadimulya, Kec. Sukamaju, Jawa Tengah
              </span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Phone className="h-4 w-4 text-[#CCFF00] shrink-0" />
              <span className="text-zinc-300">+62 811-2345-6789</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <Mail className="h-4 w-4 text-[#CCFF00] shrink-0" />
              <span className="text-zinc-300">pemdes@jadimulya.desa.id</span>
            </li>
          </ul>
        </div>

        {/* Operational Column */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-100 uppercase tracking-widest mb-4 font-mono text-[#CCFF00]">Jam Pelayanan</h4>
          <p className="text-xs font-light text-zinc-400 mb-2 font-mono">
            SENIN - KAMIS: <span className="text-zinc-200">08:00 - 15:30 WIB</span>
          </p>
          <p className="text-xs font-light text-zinc-400 mb-4 font-mono">
            JUMAT: <span className="text-zinc-200">08:00 - 11:30 WIB</span>
          </p>
          <div className="bg-[#121212] p-4 border border-white/10 rounded-none space-y-1">
            <p className="text-[9px] text-zinc-500 font-mono tracking-wider">DARURAT SIAGA BENCANA</p>
            <p className="text-xs font-mono font-bold text-[#CCFF00]">112 (Bebas Pulsa)</p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
        <p>© {new Date().getFullYear()} Pemerintah Desa Jadimulya. Hak Cipta Dilindungi.</p>
        <p className="flex items-center">
          Dikelola oleh Tim IT & Informasi Publik Desa &nbsp; <Heart className="h-3 w-3 text-[#CCFF00] animate-pulse fill-[#CCFF00]" />
        </p>
      </div>
    </footer>
  );
}
