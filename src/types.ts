export interface LetterApplication {
  id: string;
  applicantName: string;
  applicantNik: string;
  letterType: string;
  purpose: string;
  status: 'Pending' | 'Disetujui' | 'Ditolak';
  createdAt: string;
  notes?: string;
}

export interface Complaint {
  id: string;
  name: string;
  nik: string;
  dusun: string;
  category: string;
  content: string;
  status: 'Pending' | 'Diproses' | 'Selesai';
  createdAt: string;
}

export interface News {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  summary: string;
}

export interface PotentialItem {
  id: string;
  title: string;
  category: 'UMKM' | 'Pertanian' | 'Wisata';
  image: string;
  description: string;
  features: string[];
}
