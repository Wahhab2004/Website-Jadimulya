import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BerandaView from './components/BerandaView';
import SejarahView from './components/SejarahView';
import StrukturView from './components/StrukturView';
import PotensiView from './components/PotensiView';
import StatistikView from './components/StatistikView';
import LayananView from './components/LayananView';
import AdminView from './components/AdminView';
import { LetterApplication, Complaint } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('beranda');
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  // Shared state for letters - pre-populated with standard pending entries from screenshots
  const [letters, setLetters] = useState<LetterApplication[]>([
    {
      id: 'LET-7429',
      applicantName: 'Ahmad Hidayat',
      applicantNik: '3302151204850001',
      letterType: 'Surat Keterangan Usaha (SKU)',
      purpose: 'Pengajuan kredit lunak modal usaha warung kelontong kripik tempe.',
      status: 'Pending',
      createdAt: '08 Mei 2026',
    },
    {
      id: 'LET-3120',
      applicantName: 'Lina Marlina',
      applicantNik: '3302152408920002',
      letterType: 'Surat Keterangan Domisili (SKD)',
      purpose: 'Persyaratan melamar pekerjaan sebagai staf administrasi pabrik garmen.',
      status: 'Pending',
      createdAt: '07 Mei 2026',
    },
    {
      id: 'LET-8912',
      applicantName: 'Bambang Susanto',
      applicantNik: '3302150311750003',
      letterType: 'Surat Keterangan Tidak Mampu (SKTM)',
      purpose: 'Pendaftaran keringanan biaya UKT beasiswa KIP Kuliah semester ganjil.',
      status: 'Pending',
      createdAt: '05 Mei 2026',
    },
  ]);

  // Shared state for complaints - pre-populated with standard entries
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: 'ADU-4192',
      name: 'Bambang Susanto',
      nik: '3302150311750003',
      dusun: 'Dusun Krajan',
      category: 'Infrastruktur',
      content: 'Jalan utama di RT04 Dusun Krajan berlubang cukup parah setelah terkena hujan lebat, sangat membahayakan pengendara motor malam hari.',
      status: 'Pending',
      createdAt: '03 Mei 2026',
    },
    {
      id: 'ADU-7115',
      name: 'Ani Wijaya',
      nik: '3302152204900004',
      dusun: 'Dusun Sukamaju',
      category: 'Keamanan',
      content: 'Kegiatan ronda siskamling di Dusun Sukamaju RT02 kurang terjadwal, mohon jajaran kaur mengaktifkan kembali pembagian jadwalnya.',
      status: 'Diproses',
      createdAt: '01 Mei 2026',
    },
  ]);

  // Handlers for dynamic actions (Approval workflow)
  const handleAddLetter = (newLetter: LetterApplication) => {
    setLetters((prev) => [newLetter, ...prev]);
  };

  const handleApproveLetter = (id: string) => {
    setLetters((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: 'Disetujui' } : l))
    );
  };

  const handleRejectLetter = (id: string, notes: string) => {
    setLetters((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: 'Ditolak', notes } : l))
    );
  };

  const handleAddComplaint = (newComplaint: Complaint) => {
    setComplaints((prev) => [newComplaint, ...prev]);
  };

  const handleResolveComplaint = (id: string, status: 'Diproses' | 'Selesai') => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0C0C0C] text-zinc-100 antialiased font-sans">
      
      {/* Sticky top Navigation Header */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
      />

      {/* Main viewport area with animations */}
      <main className="grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab + (isAdmin ? '-admin' : '-public')}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {isAdmin ? (
              <AdminView
                letters={letters}
                onApproveLetter={handleApproveLetter}
                onRejectLetter={handleRejectLetter}
                complaints={complaints}
                onResolveComplaint={handleResolveComplaint}
              />
            ) : (
              <>
                {currentTab === 'beranda' && <BerandaView setCurrentTab={setCurrentTab} />}
                {currentTab === 'sejarah' && <SejarahView />}
                {currentTab === 'struktur' && <StrukturView />}
                {currentTab === 'potensi' && <PotensiView />}
                {currentTab === 'statistik' && <StatistikView />}
                {currentTab === 'layanan' && (
                  <LayananView
                    letters={letters}
                    onAddLetter={handleAddLetter}
                    complaints={complaints}
                    onAddComplaint={handleAddComplaint}
                  />
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Public Footer (Hidden inside Admin View to keep dashboard pristine and layout focused) */}
      {!isAdmin && (
        <Footer 
          setCurrentTab={setCurrentTab} 
          setIsAdmin={setIsAdmin} 
        />
      )}

    </div>
  );
}
