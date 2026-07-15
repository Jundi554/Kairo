import { 
  Bagasi, 
  CargoOrder, 
  Apartemen, 
  RoommatePosting, 
  Tutor, 
  JobPosting, 
  MarketplaceItem, 
  StudentEvent, 
  KampusInfo, 
  NomorPenting, 
  ForumQuestion, 
  WalletTransaction,
  UserProfile
} from './types';

export const initialUserProfile: UserProfile = {
  id: 'user-1',
  name: 'Jundi S.H.',
  email: 'jundi554siap@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
  whatsappNumber: '+628123456789',
  bio: 'Mahasiswa Al-Azhar Kairo | Suka membantu sesama perantau dengan jasa titipan amanah.',
  joinDate: 'Januari 2024',
  location: 'Nasr City, Kairo',
  role: 'admin',
  stats: {
    totalBagasi: 5,
    totalCargo: 12,
    rating: 4.9
  }
};

export const initialBagasiList: Bagasi[] = [
  {
    id: 'bagasi-1',
    senderName: 'Ustadz Rizky Ananda',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    departureDate: '2026-07-20',
    origin: 'Jakarta (CGK)',
    destination: 'Cairo (CAI)',
    pricePerKg: 95000,
    currency: 'IDR',
    capacityKg: 30,
    remainingKg: 18,
    whatsappNumber: '+201012345678',
    rating: 4.9,
    reviewsCount: 15,
    description: 'Bismillah, saya pulang dari liburan tahunan di Jakarta. Penerbangan langsung dengan EgyptAir. Titipan barang aman dan bukan barang terlarang (narkoba, cairan berlebih, dll). Buku, makanan kering, dan dokumen sangat dipersilakan.',
    dropOffLocation: 'Jakarta Hub (Bandara Mas)',
    pickUpLocation: 'Nasr City Hub (Hay Asher)',
    eta: '25 Juli 2026',
    reviews: [
      { reviewerName: 'Hasan Basri', rating: 5, comment: 'Sangat amanah, dokumen sampai dengan selamat dan cepat!', date: '2026-06-15' },
      { reviewerName: 'Aisyah Putri', rating: 5, comment: 'Buku-buku tebal titipan saya sampai tanpa cacat. Terima kasih Ustadz!', date: '2026-05-20' }
    ]
  },
  {
    id: 'bagasi-2',
    senderName: 'Fahmi Abdurrahman',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    departureDate: '2026-07-28',
    origin: 'Surabaya (SUB)',
    destination: 'Cairo (CAI)',
    pricePerKg: 100000,
    currency: 'IDR',
    capacityKg: 25,
    remainingKg: 12,
    whatsappNumber: '+201287654321',
    rating: 4.8,
    reviewsCount: 8,
    description: 'Bismillah, balik ke Kairo menggunakan maskapai Emirates. Titipan bagasi sisa sedikit. Prioritas makanan khas Indonesia seperti bumbu pecel, mi instan, sambal kering kering teri.',
    dropOffLocation: 'Surabaya Hub',
    pickUpLocation: 'Nasr City Hub (Hay Asher)',
    eta: '2 Agustus 2026',
    reviews: [
      { reviewerName: 'Zainuddin', rating: 5, comment: 'Respons cepat di WA, koper rapi.', date: '2026-04-10' }
    ]
  },
  {
    id: 'bagasi-3',
    senderName: 'Nadia Az-Zahra',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    departureDate: '2026-08-05',
    origin: 'Cairo (CAI)',
    destination: 'Jakarta (CGK)',
    pricePerKg: 120,
    currency: 'EGP',
    capacityKg: 40,
    remainingKg: 35,
    whatsappNumber: '+201145678901',
    rating: 5.0,
    reviewsCount: 4,
    description: 'Saya pulang ke Jakarta musim panas ini. Bagasi kosong lumayan banyak karena koper bawaan sedikit. Bisa dititipkan kurma, air zam-zam (bila diperbolehkan maskapai), minyak zaitun, atau souvenir khas Mesir.',
    dropOffLocation: 'Nasr City Hub (Hay Asher)',
    pickUpLocation: 'Jakarta Hub (Bandara Mas)',
    eta: '10 Agustus 2026',
    reviews: [
      { reviewerName: 'Rahmat', rating: 5, comment: 'Beli kurma titip lewat mbak Nadia, lancar jaya sampai keluarga di Jakarta.', date: '2026-05-02' }
    ]
  },
  {
    id: 'bagasi-4',
    senderName: 'Muhammad Ali',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    departureDate: '2026-07-15',
    origin: 'Solo (SOC)',
    destination: 'Cairo (CAI)',
    pricePerKg: 90000,
    currency: 'IDR',
    capacityKg: 30,
    remainingKg: 5,
    whatsappNumber: '+201099887766',
    rating: 4.5,
    reviewsCount: 19,
    description: 'Bismillah, koper pulang dari Solo. Menitipkan barang-barang ringan, buku keagamaan, dan pakaian mahasiswa.',
    reviews: [],
    status: 'Tertunda',
    verified: false
  },
  {
    id: 'bagasi-5',
    senderName: 'Syarifah Aminah',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    departureDate: '2026-07-25',
    origin: 'Jakarta (CGK)',
    destination: 'Cairo (CAI)',
    pricePerKg: 95000,
    currency: 'IDR',
    capacityKg: 20,
    remainingKg: 20,
    whatsappNumber: '+201122334455',
    rating: 0,
    reviewsCount: 0,
    description: 'Pulang pertama kali ke Kairo. Masih banyak sisa bagasi kosong.',
    reviews: [],
    status: 'Tertunda',
    verified: false
  }
];

export const initialCargoOrders: CargoOrder[] = [
  {
    id: 'cargo-1',
    senderName: 'Jundi S.H.',
    whatsappNumber: '+201099887766',
    recipientName: 'Budi Santoso',
    recipientAddress: 'Hay Asher, Nasr City, Kairo',
    recipientWhatsappNumber: '+201112223333',
    domesticLogistics: 'JNE',
    category: 'Makanan',
    weightKg: 5,
    origin: 'Solo, Jawa Tengah',
    destination: 'Hay Asher, Nasr City',
    trackingNumber: 'KC-CARGO-77621',
    status: 'Dalam Perjalanan',
    estimatedArrival: '2026-07-18',
    history: [
      { date: '2026-07-05 09:00', status: 'Diproses', note: 'Order diterima oleh Kairo Connect Cargo' },
      { date: '2026-07-06 14:30', status: 'Di Gudang Jakarta', note: 'Barang telah tiba di Gudang Pusat Jakarta dan dikemas untuk cargo udara' },
      { date: '2026-07-08 21:00', status: 'Dalam Perjalanan', note: 'Paket diterbangkan dengan rute CGK -> CAI (Transit Abu Dhabi)' }
    ]
  },
  {
    id: 'cargo-2',
    senderName: 'Laila Syarifah',
    whatsappNumber: '+201122334455',
    recipientName: 'Siti Aminah',
    recipientAddress: 'Darasah, Kairo',
    recipientWhatsappNumber: '+201223334444',
    domesticLogistics: 'JNE',
    category: 'Dokumen',
    weightKg: 0.5,
    origin: 'Sleman, Yogyakarta',
    destination: 'Darasah, Kairo',
    trackingNumber: 'KC-DOC-98121',
    status: 'Tiba di Kairo',
    estimatedArrival: '2026-07-10',
    history: [
      { date: '2026-07-02 10:00', status: 'Diproses', note: 'Dokumen pendaftaran Al-Azhar diserahkan' },
      { date: '2026-07-03 16:00', status: 'Di Gudang Jakarta', note: 'Dokumen lolos verifikasi pabean ekspor' },
      { date: '2026-07-05 11:00', status: 'Dalam Perjalanan', note: 'Penerbangan kurir udara cepat' },
      { date: '2026-07-08 15:20', status: 'Tiba di Kairo', note: 'Paket tiba di Bandara Internasional Kairo, siap didistribusikan ke Sekretariat PPI' }
    ]
  }
];

export const initialApartements: Apartemen[] = [
  {
    id: 'apt-1',
    title: 'Apartemen Luas Dekat Masjid Salam (Nasr City)',
    region: 'Dekat Nasr City',
    price: 4500,
    roomsCount: 3,
    hasAC: true,
    hasWiFi: true,
    isFurnished: true,
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500',
    googleMapsUrl: 'https://maps.google.com/?q=Nasr+City+Cairo',
    contactNumber: '+201022446688',
    description: 'Disewakan apartemen mahasiswa sangat strategis, bersih, dan aman. Dekat dengan swalayan Metro dan Masjid As-Salam. Kamar mandi ada air hangat (boiler), AC menyala dingin di kamar utama, dapur lengkap dengan kompor gas dan kulkas.',
    ownerName: 'Amr Hosny (Bawab)'
  },
  {
    id: 'apt-2',
    title: 'Flat Syariah Putra di Hay Asher dekat Metro',
    region: 'Hay Asher',
    price: 3200,
    roomsCount: 2,
    hasAC: false,
    hasWiFi: true,
    isFurnished: true,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500',
    googleMapsUrl: 'https://maps.google.com/?q=Hay+Asher+Nasr+City',
    contactNumber: '+201155667788',
    description: 'Flat bersih, cocok untuk mahasiswa Al-Azhar baru. Sisa 1 kamar kosong untuk ditempati maksimal 2 orang. Lokasi dekat halte bus Hay Asher, gampang ke kampus Al-Azhar Darasah naik makro bus.',
    ownerName: 'Ustadz Farhan'
  },
  {
    id: 'apt-3',
    title: 'Apartemen Putri Mewah Dekat Kampus Al Azhar (Darasah)',
    region: 'Dekat Al Azhar',
    price: 6000,
    roomsCount: 3,
    hasAC: true,
    hasWiFi: true,
    isFurnished: true,
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500',
    googleMapsUrl: 'https://maps.google.com/?q=Darasah+Cairo',
    contactNumber: '+201234998877',
    description: 'Flat khusus mahasiswi (Putri). Sangat aman, ada satpam gedung 24 jam. Jalan kaki hanya 10 menit ke Kuliyyah Banat Al-Azhar. Dilengkapi AC di setiap kamar, mesin cuci otomatis, dan WiFi berkecepatan tinggi.',
    ownerName: 'Madame Farida'
  },
  {
    id: 'apt-4',
    title: 'Studio Murah Dekat Stasiun Metro Abbasiya',
    region: 'Dekat Metro',
    price: 2500,
    roomsCount: 1,
    hasAC: false,
    hasWiFi: false,
    isFurnished: true,
    imageUrl: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500',
    googleMapsUrl: 'https://maps.google.com/?q=Abbasiya+Metro+Cairo',
    contactNumber: '+201099881122',
    description: 'Studio mini (1 kamar, 1 dapur kecil, 1 kamar mandi). Sangat cocok untuk mahasiswa jomblo yang butuh fokus belajar tafsir/nahwu tanpa gangguan. Dekat sekali ke stasiun metro Abbasiya, memudahkan bepergian.',
    ownerName: 'Moustafa Al-Masri'
  }
];

export const initialRoommates: RoommatePosting[] = [
  {
    id: 'roommate-1',
    title: 'Butuh 1 Roommate Putra Flat Hay Asher',
    location: 'Hay Asher, Dekat Masjid Bilal',
    price: 1200,
    requiredCount: 1,
    currentCount: 2,
    gender: 'Putra',
    description: 'Bismillah, kami bertiga kekurangan 1 orang lagi untuk bayar sewa flat bulanan total 4800 EGP (dibagi rata jadi 1200 EGP per orang). Diutamakan yang rajin ibadah, tertib kebersihan, tidak merokok, dan sedang kuliah tingkat 1 atau 2 di Al-Azhar.',
    contactNumber: '+201054321678',
    createdAt: '2026-07-05',
    posterName: 'Zaki Mubarok'
  },
  {
    id: 'roommate-2',
    title: 'Dicari Roommate Putri Flat Darasah Strategis',
    location: 'Darasah, Belakang Kampus Banat',
    price: 2000,
    requiredCount: 2,
    currentCount: 1,
    gender: 'Putri',
    description: 'Flat putri luas, bersih banget. Baru disewa bulan ini. Ada kamar kosong lumayan besar, muat untuk 2 orang mahasiswi baru (maba) atau mahasiswi senior. Kamar mandi bersih, kulkas baru, WiFi lancar jaya.',
    contactNumber: '+201198765432',
    createdAt: '2026-07-08',
    posterName: 'Fatimah Az-Zahra'
  },
  {
    id: 'roommate-3',
    title: 'Cari 1 Teman Sekamar Putra Dekat Sektor 6',
    location: 'Sektor 6, Madinat Nasr',
    price: 1500,
    requiredCount: 1,
    currentCount: 3,
    gender: 'Putra',
    description: 'Butuh tambahan 1 personil untuk menempati kamar tengah. Suka kebersihan dan tidak berisik di malam hari karena kami sedang mempersiapkan ujian termin. Fasilitas kompor, kulkas, kasur busa sudah tersedia tinggal masuk.',
    contactNumber: '+201200998877',
    createdAt: '2026-07-01',
    posterName: 'Lukman Hakim'
  }
];

export const initialTutors: Tutor[] = [
  {
    id: 'tutor-1',
    name: 'Ustadz Ahmad Mudarris, Lc.',
    subject: 'Bahasa Arab',
    rating: 4.9,
    reviewsCount: 32,
    pricePerHour: 100,
    currency: 'EGP',
    avatarUrl: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150',
    bio: 'Alumnus Fakultas Bahasa Arab Universitas Al-Azhar Kairo dengan predikat Mumtaz. Berpengalaman mengajar turis, pelajar baru, dan persiapan ujian Matan Al-Jurumiyyah dan Mutammimah.',
    contactNumber: '+201011223344',
    schedule: ['Senin (16:00 - 18:00)', 'Rabu (16:00 - 18:00)', 'Sabtu (09:00 - 11:00)']
  },
  {
    id: 'tutor-2',
    name: 'Ustadzah Syarifah Hasanah, Lc.',
    subject: 'Nahwu',
    rating: 5.0,
    reviewsCount: 18,
    pricePerHour: 120,
    currency: 'EGP',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    bio: 'Spesialis Nahwu dan Sharaf tingkat dasar hingga lanjutan (Alfiyyah Ibnu Malik). Mengajar dengan metode visual yang mudah dipahami bagi mahasiswi Indonesia.',
    contactNumber: '+201155443322',
    schedule: ['Selasa (13:00 - 15:00)', 'Kamis (13:00 - 15:00)', 'Jumat (08:00 - 10:00)']
  },
  {
    id: 'tutor-3',
    name: 'Ustadz Husein Ja\'far, Lc.',
    subject: 'Sharaf',
    rating: 4.8,
    reviewsCount: 24,
    pricePerHour: 90,
    currency: 'EGP',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    bio: 'Lulusan Syariah Islamiyyah Al-Azhar. Senang mengajarkan kaidah Sharaf, bina\' fi\'il, tashrif lughawi & istilahi dengan cara mudah dihafal.',
    contactNumber: '+201299008877',
    schedule: ['Senin (19:30 - 21:00)', 'Kamis (19:30 - 21:00)']
  }
];

export const initialJobs: JobPosting[] = [
  {
    id: 'job-1',
    title: 'Translator Dokumen Hukum & Akademik',
    companyName: 'Biro Penerjemah Al-Amin Kairo',
    category: 'Translator',
    salary: '250 EGP / Halaman',
    location: 'Remote (Kerja dari Rumah)',
    description: 'Kami membutuhkan penerjemah mahasiswa Al-Azhar semester akhir yang memiliki kemampuan menerjemahkan dokumen resmi, ijazah, transkrip nilai, dan diktat kuliah dari Bahasa Arab ke Bahasa Indonesia atau sebaliknya secara presisi.',
    requirements: [
      'Mahasiswa Al-Azhar minimal tingkat 3',
      'Memiliki sertifikat kemahiran Bahasa Arab (TOAFL) atau predikat nilai bagus di materi lughah',
      'Disiplin waktu dan sanggup memenuhi tenggat waktu (deadline)'
    ],
    contactNumber: '+201044332211',
    postedAt: '2026-07-07'
  },
  {
    id: 'job-2',
    title: 'Tutor Privat Al-Qur\'an & Bahasa Arab Anak-Anak',
    companyName: 'Keluarga Diplomat Indonesia (KBRI Cairo)',
    category: 'Les Privat',
    salary: '1500 EGP / Bulan (8x Pertemuan)',
    location: 'Nasr City, Cairo',
    description: 'Mencari mahasiswi (Putri) Al-Azhar yang sabar untuk mengajar ngaji (tajwid & tahsin) serta percakapan dasar Bahasa Arab kepada anak-anak usia SD (7 dan 9 tahun). Pertemuan diadakan 2 kali seminggu secara langsung di rumah.',
    requirements: [
      'Mahasiswi aktif Al-Azhar (Putri)',
      'Memiliki hafalan Al-Qur\'an minimal 5 Juz dengan tajwid yang fasih',
      'Menyukai dunia anak-anak dan ramah'
    ],
    contactNumber: '+201188776655',
    postedAt: '2026-07-08'
  },
  {
    id: 'job-3',
    title: 'Admin Media Sosial & Marketplace Toko Indonesia',
    companyName: 'Warung Nusantara Cairo',
    category: 'Admin',
    salary: '3500 EGP / Bulan',
    location: 'Hay Asher (Nasr City)',
    description: 'Toko sembako Indonesia di Kairo sedang mencari admin paruh waktu untuk membalas chat pelanggan, mengunggah foto produk sembako (indomie, tempe, kecap, santan) di Instagram, dan mencatat pesanan pengiriman cargo mahasiswa.',
    requirements: [
      'Bisa mengoperasikan Canva dasar untuk postingan promosi',
      'Komunikatif, ramah, dan fast response di WhatsApp',
      'Pekerjaan fleksibel, 4 jam per hari'
    ],
    contactNumber: '+201200445566',
    postedAt: '2026-07-06'
  }
];

export const initialMarketplace: MarketplaceItem[] = [
  {
    id: 'item-1',
    title: 'Kulkas Sharp Mini 1 Pintu - Sangat Dingin',
    category: 'Kulkas',
    price: 3800,
    condition: 'Sangat Baik',
    imageUrl: 'https://images.unsplash.com/photo-1571175432247-fe03a571a506?w=500',
    sellerName: 'Bagus Setyawan',
    contactNumber: '+201099112233',
    description: 'Kulkas mini satu pintu merek Sharp, pemakaian pribadi selama 2 tahun kuliah. Sangat irit listrik, freon aman, es batu cepat beku. Dijual karena mau pindahan ke rumah yang sudah lengkap isinya.',
    createdAt: '2026-07-04'
  },
  {
    id: 'item-2',
    title: 'Rice Cooker Cosmos 1.8 Liter Cocok Untuk Flat',
    category: 'Rice Cooker',
    price: 650,
    condition: 'Baik',
    imageUrl: 'https://images.unsplash.com/photo-1544237515-ad8f38987a49?w=500',
    sellerName: 'Irfan Hakim',
    contactNumber: '+201144229988',
    description: 'Penanak nasi Cosmos legendaris. Bisa buat masak nasi, mengukus siomay, sampai rebus mi instan. Lapisan antilengket panci masih cukup baik. Bonus kabel listrik original dan cup penakar.',
    createdAt: '2026-07-06'
  },
  {
    id: 'item-3',
    title: 'Sepeda Gunung Phoenix Awet Murah',
    category: 'Sepeda',
    price: 1800,
    condition: 'Layak Pakai',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500',
    sellerName: 'Rian Hidayat',
    contactNumber: '+201277336655',
    description: 'Sepeda untuk transportasi harian dari Hay Asher ke kuliah Darasah. Rem depan belakang pakem, ban baru diganti bulan lalu. Lumayan buat menghemat ongkos makro bus harian.',
    createdAt: '2026-07-02'
  },
  {
    id: 'item-4',
    title: 'Buku Kitab Tafsir Jalalain Lengkap Syarah',
    category: 'Buku Kuliah',
    price: 320,
    condition: 'Baru',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    sellerName: 'Hamzah Az-Zubair',
    contactNumber: '+201100223399',
    description: 'Kitab Tafsir Jalalain cetakan Darul Hadits Kairo. Kondisi mulus tanpa coretan, kertas putih krem nyaman dibaca. Sangat dibutuhkan untuk mata kuliah Tafsir di Al-Azhar tingkat 1 dan 2.',
    createdAt: '2026-07-08'
  }
];

export const initialEvents: StudentEvent[] = [
  {
    id: 'event-1',
    title: 'Kajian Ilmiah Bulanan PPI: Tafsir Ayat-Ayat Ahkam',
    category: 'Kajian',
    date: '2026-07-15',
    time: '14:00 - 17:00 CLT',
    location: 'Aula Sekretariat PPI Mesir, Abbasiya',
    organizer: 'PPI Mesir - Divisi Dakwah',
    price: 0,
    registeredCount: 142,
    maxCapacity: 200,
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500',
    description: 'Hadirilah kajian kitab tafsir hukum Islam yang dibawakan oleh Dr. Syihabuddin, Lc., M.A. (Dosen tamu Al-Azhar). Acara ini terbuka untuk seluruh mahasiswa Indonesia di Kairo. Free snack dan softdrink.'
  },
  {
    id: 'event-2',
    title: 'Turnamen Futsal Musim Panas "Piala Nusantara 2026"',
    category: 'Turnamen Futsal',
    date: '2026-07-22',
    time: '08:00 - selesai',
    location: 'Nadi Futsal Nasr City',
    organizer: 'Keluarga Paguyuban Jawa Tengah (KPMJT)',
    price: 50,
    registeredCount: 16,
    maxCapacity: 32,
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500',
    description: 'Daftarkan tim futsal kekeluargaan kalian untuk memperebutkan piala bergilir Nusantara dan total hadiah jutaan EGP. Biaya pendaftaran per tim adalah 350 EGP (sekitar 50 EGP per pemain). Pertandingan sistem gugur.'
  },
  {
    id: 'event-3',
    title: 'Seminar Beasiswa & Strategi Kelulusan Mumtaz',
    category: 'Seminar',
    date: '2026-07-19',
    time: '10:00 - 13:00 CLT',
    location: 'Gedung Sakhah Islamiyah, Al-Azhar',
    organizer: 'Wihdah (Persatuan Mahasiswi Indonesia)',
    price: 15,
    registeredCount: 85,
    maxCapacity: 120,
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=500',
    description: 'Seminar motivasi dan strategi akademik bagi mahasiswi Al-Azhar. Menghadirkan narasumber peraih beasiswa berprestasi dan lulusan cumlaude. Dapatkan kiat menulis jawaban ujian Al-Azhar agar dosen kagum!'
  }
];

export const initialKampusInfo: KampusInfo[] = [
  {
    id: 'info-1',
    title: 'Kalender Akademik Al-Azhar 2026: Libur Musim Panas Resmi',
    category: 'Libur',
    date: '2026-07-01',
    content: 'Pimpinan Universitas Al-Azhar mengumumkan libur musim panas resmi mahasiswa (Injazat as-Shaif) dimulai dari tanggal 10 Juli 2026 hingga pertengahan September 2026. Seluruh aktivitas perkuliahan ditiadakan, namun kantor administrasi pendaftaran tetap buka terbatas.',
    important: true
  },
  {
    id: 'info-2',
    title: 'Jadwal Pendaftaran & Pembayaran Iuran Administrasi Kuliah Banat',
    category: 'Pembayaran',
    date: '2026-07-05',
    content: 'Bagi seluruh mahasiswi (Putri) Fakultas Dirasat Islamiyah wal Arabiyyah (Banat) diharapkan segera melunasi iuran kuliah tahunan sebesar 650 EGP bagi pemegang visa non-beasiswa sebelum 30 Juli 2026 untuk menghindari denda keterlambatan.',
    important: false
  },
  {
    id: 'info-3',
    title: 'Pengumuman Pelaksanaan Ujian Susulan (Termin Tsani)',
    category: 'Ujian',
    date: '2026-07-08',
    content: 'Bagi mahasiswa yang berhalangan hadir pada ujian utama karena sakit atau alasan syar\'i yang disetujui, ujian susulan (Tasfiyah) akan diselenggarakan mulai tanggal 1 Agustus 2026 bertempat di gedung kuliah masing-masing fakultas. Harap serahkan surat keterangan ke dekanat paling lambat 15 Juli.',
    important: true
  }
];

export const initialNomorPenting: NomorPenting[] = [
  {
    id: 'nomor-1',
    name: 'KBRI Cairo (Kedutaan Besar RI di Kairo)',
    category: 'KBRI',
    phone: '+20227947221',
    location: 'Garden City, Cairo',
    mapsUrl: 'https://maps.google.com/?q=Embassy+of+Indonesia+Cairo',
    description: 'Layanan Paspor, Surat Keterangan Lahir/Nikah, dan Perlindungan WNI di Mesir.'
  },
  {
    id: 'nomor-2',
    name: 'Hotline Perlindungan WNI KBRI Cairo (Darurat 24 Jam)',
    category: 'Darurat',
    phone: '+201022222222',
    location: 'Garden City, Cairo',
    mapsUrl: 'https://maps.google.com/?q=Embassy+of+Indonesia+Cairo',
    description: 'Gunakan HANYA untuk kondisi darurat kriminal, bencana, atau penahanan aparat keimigrasian.'
  },
  {
    id: 'nomor-3',
    name: 'Sekretariat PPI Mesir (Pusat Pengaduan Mahasiswa)',
    category: 'PPI',
    phone: '+201091234567',
    location: 'Rabaah, Nasr City, Cairo',
    mapsUrl: 'https://maps.google.com/?q=Nasr+City+Cairo',
    description: 'Layanan informasi mahasiswa, pendataan mahasiswa baru, dan bantuan sosial darurat.'
  },
  {
    id: 'nomor-4',
    name: 'Rumah Sakit As-Salam International Hospital',
    category: 'Rumah Sakit',
    phone: '+20225240250',
    location: 'Maadi, Cairo',
    mapsUrl: 'https://maps.google.com/?q=As-Salam+International+Hospital+Cairo',
    description: 'Rumah sakit rujukan berstandar internasional dengan layanan medis lengkap 24 jam.'
  },
  {
    id: 'nomor-5',
    name: 'Ambulans Kairo (Emergency Ambulance)',
    category: 'Darurat',
    phone: '123',
    description: 'Nomor telepon darurat ambulans nasional Mesir (bebas pulsa dari kartu mana saja).'
  },
  {
    id: 'nomor-6',
    name: 'Polisi Turis & Layanan Darurat Keamanan Mesir',
    category: 'Darurat',
    phone: '122',
    description: 'Panggilan darurat kepolisian nasional untuk bantuan keselamatan.'
  }
];

export const initialForumQuestions: ForumQuestion[] = [
  {
    id: 'forum-1',
    title: 'Di mana tempat print fotokopi murah berkualitas dekat Hay Asher?',
    content: 'Permisi rekan-rekan sekalian, saya mau cetak skripsi (bahas) dan menjilidnya sebanyak 5 rangkap. Kalau bisa yang kertasnya tebal krem dan harganya bersahabat buat dompet mahasiswa. Mohon rekomendasinya beserta patokan lokasinya ya. Syukron jazilan!',
    authorName: 'Ilham Ramadhan',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    category: 'Akademik',
    createdAt: '2026-07-06 10:20',
    tags: ['print', 'fotokopi', 'skripsi', 'hay-asher'],
    views: 185,
    replies: [
      {
        id: 'reply-1_1',
        authorName: 'Umar Faruq',
        authorAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150',
        content: 'Coba ke percetakan "Maktabah Al-Iman" di dekat bundaran Hay Asher, mas. Di sana terkenal murah untuk cetak dokumen mahasiswa. Sampaikan saja kalau maba atau mahasiswa Al-Azhar, biasanya dikasih diskon per lembar.',
        createdAt: '2026-07-06 11:15',
        isVerified: true
      },
      {
        id: 'reply-1_2',
        authorName: 'Siti Aminah',
        authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
        content: 'Benar, Maktabah Al-Iman murah. Di seberangnya juga ada Maktabah ash-Shawi, kertas mereka lumayan lengkap yang jenis cream atau HVS putih tebal.',
        createdAt: '2026-07-06 13:40'
      }
    ]
  },
  {
    id: 'forum-2',
    title: 'Adakah yang mudik ke Jakarta akhir Juli? Mau titip dokumen penting',
    content: 'Assalamualaikum semuanya. Saya mau titip selembar surat kelulusan (bayan najaah) asli ke Jakarta untuk diantar ke orang tua saya di Bekasi. Suratnya tipis dan tidak berat. Nanti saya kasih uang jajan kopi atau bayar jasa bagasi proporsional. Terima kasih!',
    authorName: 'Naufal Ghazi',
    authorAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150',
    category: 'Bagasi',
    createdAt: '2026-07-08 14:00',
    tags: ['titipan', 'jakarta', 'bagasi', 'dokumen'],
    views: 92,
    replies: [
      {
        id: 'reply-2_1',
        authorName: 'Ustadz Rizky Ananda',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        content: 'Waalaikumussalam. Hubungi WA saya mas (+201012345678), kebetulan saya terbang 20 Juli ke Jakarta. Silakan dititipkan, tidak usah bayar penuh tidak apa-apa kalau cuma satu lembar dokumen.',
        createdAt: '2026-07-08 15:30',
        isVerified: true
      }
    ]
  }
];

export const initialWalletTransactions: WalletTransaction[] = [
  {
    id: 'tx-1',
    title: 'Iuran Sewa Apartemen Bulan Juli (Zaki, Lukman, Hasan)',
    amount: 4800,
    currency: 'EGP',
    type: 'Pengeluaran',
    category: 'Sewa Apartemen',
    date: '2026-07-01',
    recordedBy: 'Zaki Mubarok',
    notes: 'Sudah ditransfer lunas ke Bawab Amr'
  },
  {
    id: 'tx-2',
    title: 'Bayar Jasa Bagasi Ustadz Rizky (Kirim Kurma)',
    amount: 475000,
    currency: 'IDR',
    type: 'Pengeluaran',
    category: 'Bagasi',
    date: '2026-07-05',
    recordedBy: 'Lukman Hakim',
    notes: 'Kirim 5kg kurma ajwa untuk bapak di Sukabumi'
  },
  {
    id: 'tx-3',
    title: 'Sisa Pembagian Uang Kas Paguyuban PPI',
    amount: 1500,
    currency: 'EGP',
    type: 'Pemasukan',
    category: 'Iuran Acara',
    date: '2026-07-07',
    recordedBy: ' PPI Bendahara',
    notes: 'Pengembalian kas turnamen futsal'
  }
];
