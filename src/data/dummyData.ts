export interface Income {
  id: string;
  date: string;
  donorName: string;
  amount: number;
  method: string;
  description: string;
  proofUrl: string;
  proofType: 'image' | 'pdf';
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  item: string;
  amount: number;
  personInCharge: string;
  description: string;
  receiptUrl: string;
  receiptType: 'image' | 'pdf';
  photos?: string[];
  videoUrl?: string;
}

export const incomeData: Income[] = [
  {
    id: 'INC001',
    date: '2025-01-28',
    donorName: 'Ahmad Fauzi',
    amount: 500000,
    method: 'Transfer Bank',
    description: 'Donasi untuk pembangunan mushola',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC002',
    date: '2025-01-25',
    donorName: 'Anonim',
    amount: 1000000,
    method: 'Transfer Bank',
    description: 'Infaq bulanan',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC003',
    date: '2025-01-22',
    donorName: 'Siti Nurhaliza',
    amount: 250000,
    method: 'E-Wallet',
    description: 'Donasi untuk anak yatim',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC004',
    date: '2025-01-20',
    donorName: 'Budi Santoso',
    amount: 750000,
    method: 'Transfer Bank',
    description: 'Zakat mal',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC005',
    date: '2025-01-18',
    donorName: 'Anonim',
    amount: 200000,
    method: 'Tunai',
    description: 'Sedekah jumat',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC006',
    date: '2025-01-15',
    donorName: 'Dewi Lestari',
    amount: 1500000,
    method: 'Transfer Bank',
    description: 'Donasi pembangunan perpustakaan',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC007',
    date: '2025-01-12',
    donorName: 'Hendra Wijaya',
    amount: 300000,
    method: 'E-Wallet',
    description: 'Infaq mingguan',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC008',
    date: '2025-01-10',
    donorName: 'Anonim',
    amount: 5000000,
    method: 'Transfer Bank',
    description: 'Wakaf tanah',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC009',
    date: '2025-01-08',
    donorName: 'Ratna Sari',
    amount: 150000,
    method: 'Tunai',
    description: 'Sedekah subuh',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  },
  {
    id: 'INC010',
    date: '2025-01-05',
    donorName: 'PT Berkah Jaya',
    amount: 10000000,
    method: 'Transfer Bank',
    description: 'CSR perusahaan untuk pendidikan',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    proofType: 'image'
  }
];

export const expenseData: Expense[] = [
  {
    id: 'EXP001',
    date: '2025-01-29',
    category: 'Pembangunan',
    item: 'Pembelian semen dan pasir',
    amount: 2500000,
    personInCharge: 'Pak Joko',
    description: 'Material untuk renovasi mushola',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image',
    photos: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600',
      'https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=600'
    ],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  {
    id: 'EXP002',
    date: '2025-01-27',
    category: 'Pendidikan',
    item: 'Buku dan alat tulis',
    amount: 750000,
    personInCharge: 'Bu Ani',
    description: 'Perlengkapan sekolah untuk 10 anak',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image',
    photos: [
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600'
    ]
  },
  {
    id: 'EXP003',
    date: '2025-01-24',
    category: 'Sosial',
    item: 'Paket sembako',
    amount: 3000000,
    personInCharge: 'Pak Ahmad',
    description: 'Bantuan sembako untuk 30 keluarga',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image',
    photos: [
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600',
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600'
    ],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  {
    id: 'EXP004',
    date: '2025-01-21',
    category: 'Kesehatan',
    item: 'Obat-obatan klinik',
    amount: 1200000,
    personInCharge: 'Dr. Rina',
    description: 'Stok obat untuk klinik gratis',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image'
  },
  {
    id: 'EXP005',
    date: '2025-01-19',
    category: 'Operasional',
    item: 'Listrik dan air',
    amount: 450000,
    personInCharge: 'Bu Sari',
    description: 'Tagihan bulanan gedung',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image'
  },
  {
    id: 'EXP006',
    date: '2025-01-16',
    category: 'Pembangunan',
    item: 'Upah tukang',
    amount: 1800000,
    personInCharge: 'Pak Joko',
    description: 'Pembayaran tukang minggu ke-3',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image',
    photos: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600'
    ]
  },
  {
    id: 'EXP007',
    date: '2025-01-13',
    category: 'Pendidikan',
    item: 'Honor guru mengaji',
    amount: 2000000,
    personInCharge: 'Ustadz Hasan',
    description: 'Gaji 4 guru mengaji bulan Januari',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image'
  },
  {
    id: 'EXP008',
    date: '2025-01-11',
    category: 'Sosial',
    item: 'Santunan anak yatim',
    amount: 2500000,
    personInCharge: 'Bu Dewi',
    description: 'Santunan bulanan 25 anak yatim',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image',
    photos: [
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600'
    ],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  {
    id: 'EXP009',
    date: '2025-01-07',
    category: 'Operasional',
    item: 'Perawatan kendaraan',
    amount: 350000,
    personInCharge: 'Pak Budi',
    description: 'Service mobil operasional',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image'
  },
  {
    id: 'EXP010',
    date: '2025-01-03',
    category: 'Kesehatan',
    item: 'Pengobatan gratis',
    amount: 1500000,
    personInCharge: 'Dr. Rina',
    description: 'Biaya pengobatan 15 pasien',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',
    receiptType: 'image',
    photos: [
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600'
    ]
  }
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

export const getMonthYear = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric'
  });
};

export const months = [
  { value: 'all', label: 'Semua Bulan' },
  { value: '2025-01', label: 'Januari 2025' },
  { value: '2025-02', label: 'Februari 2025' },
  { value: '2024-12', label: 'Desember 2024' }
];
