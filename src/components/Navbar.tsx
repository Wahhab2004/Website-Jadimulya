import React from 'react';
import { Landmark, Menu, X, LayoutDashboard, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
}

export default function Navbar({ currentTab, setCurrentTab, isAdmin, setIsAdmin }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const publicTabs = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'sejarah', label: 'Sejarah' },
    { id: 'struktur', label: 'Struktur' },
    { id: 'potensi', label: 'Potensi' },
    { id: 'statistik', label: 'Statistik' },
    { id: 'layanan', label: 'Layanan Mandiri' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#0C0C0C]/90 text-white border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo and Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { setCurrentTab('beranda'); setIsAdmin(false); }}>
            <div className="bg-[#CCFF00] p-2.5 rounded-none text-black shadow-lg shadow-[#CCFF00]/10">
              <Landmark className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase font-mono text-[#CCFF00] font-bold">PORTAL RESMI</p>
              <h1 className="text-lg font-serif font-bold tracking-wide text-white">Desa Jadimulya</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          {!isAdmin ? (
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {publicTabs.map((tab) => (
                <button
                  key={tab.id}
                  id={`nav-${tab.id}`}
                  onClick={() => {
                    setCurrentTab(tab.id);
                    setIsAdmin(false);
                  }}
                  className={`px-4 py-2 rounded-none text-xs font-mono uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer border ${
                    currentTab === tab.id
                      ? 'bg-[#CCFF00] text-black border-[#CCFF00]'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-900 border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="hidden md:flex items-center text-[#CCFF00] font-mono text-xs px-3 py-1.5 bg-[#CCFF00]/5 border border-[#CCFF00]/20 rounded-none uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 mr-1.5 animate-pulse text-[#CCFF00]" />
              SISTEM PANEL ADMIN AKTIF
            </div>
          )}

          {/* Action Button: Admin Access */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              id="admin-toggle-btn"
              onClick={() => {
                const targetState = !isAdmin;
                setIsAdmin(targetState);
                if (targetState) {
                  setCurrentTab('dashboard'); // Redirect to admin dashboard view
                } else {
                  setCurrentTab('beranda'); // Return to home
                }
              }}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-none text-xs font-mono uppercase tracking-wider font-semibold border transition-all duration-300 cursor-pointer ${
                isAdmin
                  ? 'bg-amber-500 border-amber-500 hover:bg-amber-600 text-black'
                  : 'bg-transparent border-white/20 hover:border-[#CCFF00] text-zinc-200 hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>{isAdmin ? 'Kembali Ke Web' : 'Panel Admin'}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-none text-zinc-300 hover:text-white hover:bg-zinc-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0C0C0C] border-t border-white/10 animate-fadeIn">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {!isAdmin ? (
              publicTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setCurrentTab(tab.id);
                    setIsAdmin(false);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2.5 rounded-none text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                    currentTab === tab.id
                      ? 'bg-[#CCFF00] text-black'
                      : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 font-mono text-xs text-[#CCFF00] bg-[#CCFF00]/5 rounded-none m-2 border border-[#CCFF00]/20 uppercase tracking-widest">
                ⚡ Mode Panel Admin Aktif
              </div>
            )}

            <div className="pt-4 pb-2 border-t border-white/10 px-2">
              <button
                onClick={() => {
                  const targetState = !isAdmin;
                  setIsAdmin(targetState);
                  setIsOpen(false);
                  if (targetState) {
                    setCurrentTab('dashboard');
                  } else {
                    setCurrentTab('beranda');
                  }
                }}
                className={`flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-none text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                  isAdmin
                    ? 'bg-amber-500 hover:bg-amber-650 text-black'
                    : 'bg-zinc-900 text-zinc-200 hover:bg-zinc-850'
                }`}
              >
                <LayoutDashboard className="h-5 w-5" />
                <span>{isAdmin ? 'Kembali Ke Web Publik' : 'Masuk Panel Admin'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
