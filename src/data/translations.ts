import type { Language } from '../components/LanguageSwitcher';
import type { PrincipalId } from './companyProfile';

export interface LocalizedEquipmentCopy {
  name?: string;
  applicationCategory: string;
  mediaSuitability: string;
  operatingEnvironment: string;
  summary: string;
  specifications: { label: string; value: string }[];
  highlights: string[];
}

export const EQUIPMENT_TRANSLATIONS_ID: Record<string, LocalizedEquipmentCopy> = {
  'gt-petal': {
    name: 'Marine Breakaway Coupling — Tipe Petal',
    applicationCategory: 'Breakaway Kelautan',
    mediaSuitability: 'Minyak Mentah & Produk Berat',
    operatingEnvironment: 'SPM Lepas Pantai, CBM, F(P)SO-ke-Tanker',
    summary:
      'Kopling pengaman anti-polusi kelautan dengan katup petal bersegmen yang dirancang khusus untuk transfer minyak mentah berviskositas tinggi dan hidrokarbon berat.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Menyediakan titik pemutusan otomatis yang aman pada rangkaian selang transfer lepas pantai untuk menutup aliran hidrokarbon berat dan mencegah tumpahan minyak saat insiden tanker hanyut atau lonjakan tekanan ekstrem.',
      },
      {
        label: 'Aplikasi',
        value:
          'Dirancang untuk rangkaian selang minyak mentah terapung dan bawah laut, single-point mooring (SPM), terminal FPSO/FSO/FSU, tambatan CBM/MBM, selang katenari, serta selang fleksibel bertekanan tinggi bawah laut.',
      },
      {
        label: 'Rentang Ukuran',
        value: 'Tersedia dalam ukuran lubang nominal mulai dari 3" hingga 24" sesuai kebutuhan rangkaian selang transfer lepas pantai.',
      },
      {
        label: 'Opsi Penutupan & Shut-off',
        value:
          'Memberikan Double Shut-Off (isolasi serentak sisi hulu dan hilir) melalui katup petal bersegmen tugas berat dalam konfigurasi Instantaneous atau Controlled Closure untuk mencegah lonjakan tekanan hidrolik.',
      },
      {
        label: 'Tipe Aktivasi',
        value:
          'Tersedia sebagai Standard (aktif pada beban tarik aksial berlebih atau lonjakan tekanan aliran internal) atau Stabilised (aktif hanya pada beban tarik linear terkalibrasi).',
      },
    ],
    highlights: [
      'Keandalan Tak Tertandingi & Rekam Jejak Teruji: Setiap Gall Thomson Petal Type MBC yang aktif saat insiden tanker hanyut atau lonjakan tekanan selalu menutup sesuai rancangan tanpa kegagalan.',
      'Penutupan 100% Bebas Kebocoran: Pelat petal bersegmen menutup rapat pada layanan minyak mentah kental dan bitumen tanpa kebocoran residu.',
      'Aliran Full-Bore Minyak Mentah Berat & Pigging: Katup petal menarik diri keluar dari jalur aliran sehingga tahan kerak lilin dan penurunan tekanan sekaligus mendukung pigging pipa.',
      'Otomatis & Bertenaga Sendiri: Tidak memerlukan campur tangan operator maupun daya eksternal; penutupan digerakkan oleh energi kinetik fluida serta pegas torsi dan kompresi.',
      'Bebas Perawatan & Umur Pakai Panjang: Beroperasi tanpa komponen bergerak saat layanan normal, menghadirkan interval bebas perawatan 3 hingga 5 tahun dan umur desain hingga 20 tahun.',
      'Dapat Digunakan Kembali: Setelah aktivasi, kopling dapat diperiksa, dipasang ulang dengan breakstud pengganti, dan dikembalikan ke layanan aktif.',
      'Tahan Korosi & Beban Ekstrem: Bodi tempa kelas lepas pantai dan rakitan breakstud paduan titanium mutu tinggi tahan terhadap gelombang laut, momen lentur, dan siklus pemompaan.',
      'Ringkas, Ringan & Mudah Dipasang: Terpasang langsung di antara sambungan flensa selang standar tanpa pelampung tambahan atau teknisi instalasi khusus.',
    ],
  },
  'gt-flip-flap': {
    name: 'Marine Breakaway Coupling — Tipe Flip Flap',
    applicationCategory: 'Breakaway Kelautan',
    mediaSuitability: 'Produk Kilang & Kondensat',
    operatingEnvironment: 'SPM Lepas Pantai, CBM, F(P)SO-ke-Tanker',
    summary:
      'Kopling breakaway anti-polusi kelautan dengan katup flip-flap untuk isolasi cepat berpenurunan tekanan rendah pada bahan bakar kilang dan kondensat.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Menyediakan titik pemutusan otomatis yang aman pada rangkaian selang transfer lepas pantai untuk menutup aliran produk dan mencegah tumpahan minyak saat insiden tanker hanyut atau lonjakan tekanan ekstrem.',
      },
      {
        label: 'Aplikasi',
        value:
          'Cocok untuk rangkaian selang terapung/bawah laut, single-point mooring, terminal FPSO/FSO/FSU, transfer BBM dan gas cair (LPG), selang katenari, serta selang fleksibel bertekanan tinggi bawah laut.',
      },
      {
        label: 'Rentang Ukuran',
        value: 'Tersedia dalam ukuran lubang nominal mulai dari 3" hingga 24".',
      },
      {
        label: 'Opsi Penutupan & Shut-off',
        value:
          'Menyediakan Double Shut-Off (penutupan di sisi hulu maupun hilir) dengan opsi Instantaneous atau Controlled Closure (penutupan anti-kejutan tekanan jalur).',
      },
      {
        label: 'Tipe Aktivasi',
        value:
          'Tersedia sebagai Standard (aktif pada beban tarik linear atau lonjakan tekanan aliran) atau Stabilised (aktif hanya pada beban tarik linear).',
      },
    ],
    highlights: [
      'Keandalan Tak Tertandingi & Rekam Jejak Teruji: Setiap unit yang terpasang pada insiden putus tambat tanker atau lonjakan tekanan telah bekerja sesuai rancangan tanpa kegagalan.',
      'Penutupan 100% Bebas Kebocoran: Menjamin keselamatan penuh saat mentransfer muatan berbahaya seperti BBM kilang, gas cair, dan bahan kimia berbahaya.',
      'Kehilangan Tekanan Minimum: Menggunakan susunan katup Flip-Flap khusus yang mempertahankan jalur aliran terbuka maksimal guna meminimalkan hambatan.',
      'Otomatis & Bertenaga Sendiri: Tidak membutuhkan intervensi manusia maupun sumber daya eksternal; penutupan digerakkan oleh energi kinetik fluida dan pegas torsi serta kompresi.',
      'Bebas Perawatan & Umur Pakai Panjang: Beroperasi tanpa komponen bergerak saat layanan normal, memungkinkan periode bebas perawatan 3 hingga 5 tahun dan umur desain hingga 20 tahun.',
      'Dapat Digunakan Kembali: Setelah aktivasi, kopling dapat dengan mudah dipulihkan dan dikembalikan ke layanan aktif.',
      'Tahan Korosi & Beban Ekstrem: Dibuat dari tempa kelas lepas pantai dan rakitan breakstud paduan titanium bermutu tinggi untuk menahan gerak gelombang, lenturan, dan beban pompa siklik.',
      'Ringkas, Ringan & Mudah Dipasang: Terpasang langsung di antara sambungan selang standar tanpa membutuhkan pelampung tambahan atau teknisi instalasi khusus di lokasi.',
    ],
  },
  'gt-camlock': {
    name: 'Camlock Coupling',
    applicationCategory: 'Breakaway Kelautan',
    mediaSuitability: 'Semua Fluida',
    operatingEnvironment: 'Koneksi Manifold & Terminal Pesisir',
    summary:
      'Kopling flensa kelautan Quick Connect/Disconnect (QCDC) untuk penyambungan selang ke manifold hingga 50× lebih cepat dalam varian STD, R, PLUS, HD, dan CAP.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Menghadirkan koneksi flensa mekanis Quick Connect/Disconnect (QCDC) yang cepat dan aman hingga 50× lebih cepat dari pembautan konvensional (~5 detik per cam), menghilangkan gasket lepas dan risiko cedera jepit tangan.',
      },
      {
        label: 'Aplikasi',
        value:
          'Terbukti di SPM, CBM, FSO/FPSO, Lengan Muat, Selang Dermaga, Manifold Kapal Tanker, Truk, Ship-to-Ship, dan Pengujian Tekanan di terminal laut, pelabuhan, kilang, serta pabrik kimia, termasuk operasi kriogenik, bawah air, dan hidrolik.',
      },
      {
        label: 'Varian & Tipe Pemasangan',
        value:
          'Tersedia dalam Camlock STD, Camlock R (pelepas tombol tekan ratchet), Camlock PLUS (kunci pegas-dan-bola positif setiap 6°), Camlock HD (pelindung 40 mm, pelat pemandu, penopang, lug angkat), dan Camlock CAP (penutup buta) dengan fitting Short Spool Piece (termasuk Weld Neck), Studded, Slip-On, dan Weld Neck.',
      },
      {
        label: 'Ukuran & Standar',
        value:
          'Ukuran standar 2" hingga 24" (ASME Class 150) dan 2" hingga 20" (Class 300); Short Spool 6" hingga 24" (Class 150) dan 6" hingga 20" (Class 300). Kompatibel dengan ASME Class 150/300/600, DIN PN 10/16/25/40, JIS, flensa ganda, dan reducer dengan inspeksi BV, Lloyds, ABS, atau DNV.',
      },
      {
        label: 'Material & Finishing (WCC 1092A)',
        value:
          'Flensa tempa ASTM A105 / BS EN 10025 S355-J2+N, pipa ASTM A106, blok baja cor ASTM A27-N2, cam BS EN 10025 A2, komponen ratchet AISI 316 / 410S21, O-ring muka permanen Buna-N, pelapisan Electroless Nickel 0,05 mm pada bidang kontak, Fender Bar baja padat 30 mm (40 mm pada HD), serta cat kelautan Red Oxide + Black Bitumastic.',
      },
    ],
    highlights: [
      'Penyambungan Hingga 50× Lebih Cepat: Penguncian cam heliks searah jarum jam hanya membutuhkan ~5 detik per cam dengan batang pengunci bawaan atau kunci standar, mempercepat sandar kapal.',
      'Mustahil Longgar Saat Bertekanan: Penguncian baji heliks dengan kontak bidang penuh (bukan titik) mengunci kuat pada flensa pasangan selama pemompaan aktif.',
      'Kunci Anti-Getaran Positif (Camlock R & PLUS): Camlock R dilengkapi dinding pelindung tombol tekan dan double O-ring tanpa sekrup luar; Camlock PLUS mengunci setiap 6° terhadap getaran ekstrem.',
      'Proteksi Benturan Tugas Berat (Camlock HD): Dilengkapi Cam Guard baja padat 40 mm dengan penyangga, pelat pemandu koneksi, dan lug angkat pada Short Spool Piece.',
      'Seal O-Ring Muka Permanen: Menggantikan gasket lembaran manual guna mencegah cedera jepit tangan, dengan opsi Camlock CAP untuk penutupan uji tekanan atau penyimpanan.',
      'Keandalan Terbukti Lebih dari 25 Tahun: Dibuat sesuai Spesifikasi WCC 1092A dengan bidang kontak berlapis Electroless Nickel untuk lingkungan laut yang korosif.',
    ],
  },
  'klaw-industrial': {
    name: 'Industrial Breakaway Couplings',
    applicationCategory: 'Industri & Dry Break',
    mediaSuitability: 'Bahan Bakar Cair, Kimia & Fluida Industri',
    operatingEnvironment: 'Truk Tangki, Gantry Rel & Rak Pengisian Pabrik',
    summary:
      'Kopling breakaway industri pasif Flowbreak dengan penutupan ganda 100% seketika untuk mencegah tumpahan saat truk tangki melaju, gerbong bergeser, atau beban titik tetap berlebih.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Melindungi lengan muat, selang (dengan minimal satu sisi tetap/kaku), dan dudukan fasilitas saat truk tangki melaju tak terduga, pergeseran gerbong rel, beban tarik ship-to-shore, atau lonjakan tekanan melebihi batas Breakstud terkalibrasi melalui penutupan ganda 100% seketika.',
      },
      {
        label: 'Aplikasi',
        value:
          'Digunakan luas pada rak pengisian truk tangki, gantry rel kereta, koneksi selang ship-to-shore, terminal laut (seri High Performance), dan manifold pabrik kimia.',
      },
      {
        label: 'Rentang Ukuran & High Performance',
        value:
          'Seri Flowbreak Standar 1" hingga 12"; seri High Performance Flowbreak 4" hingga 10" (DN100–DN250) khusus untuk terminal kapal—meningkatkan kapasitas 10" dari ~600 m³/jam menjadi 1.000 m³/jam dan memangkas waktu transfer hingga 50%.',
      },
      {
        label: 'Koneksi & Material',
        value:
          'Koneksi ujung Ulir (Threaded), Flensa (Flanged), atau Las (Weld End) dalam pilihan Baja Karbon, Baja Tahan Karat, Duplex, Super Duplex, Hastelloy, Alloy 20, atau Aluminium.',
      },
      {
        label: 'Media Umum',
        value:
          'Cocok untuk 99% seluruh cairan dan gas, meliputi LPG, bahan kimia, etanol, propana, asam klorida, klorin, diesel, minyak bakar, amonia, asam sulfat, dan bahan bakar jet.',
      },
    ],
    highlights: [
      'Penutupan Ganda Seketika 100%: Cakram katup Flip-Flap KLAW ganda bergerak cepat dalam busur terkontrol ke dudukannya sebelum terpisah untuk menutup jalur hulu dan hilir hampir tanpa tumpahan.',
      'Tanpa Risiko Putus Parsial: Kalibrasi presisi Breakstud memastikan pemisahan menyeluruh saat beban berlebih tercapai agar katup tidak pernah tersangkut setengah terbuka.',
      'Kehilangan Tekanan Minimum & 50% Lebih Cepat: Seri High Performance Flowbreak (4"–10") menekan penurunan tekanan dan memangkas waktu bongkar muat di terminal hingga 50%.',
      'Fasilitas Reset Mudah Trelleborg: Sumbat reset terintegrasi memudahkan servis di lokasi dan penggantian breakstud tanpa melepas kopling dari jalur perpipaan.',
      'Pembumian ATEX & Sakelar Proksimitas: Kabel kontinuitas ATEX terpasang standar bila diperlukan, dengan opsi Proximity Switch untuk sinyal alarm saat aktivasi.',
      'Beban Putus Terkalibrasi Kustom: Rating Breakstud dikalibrasi pabrik sesuai batas tarik selang/lengan muat serta tekanan operasi spesifik lokasi.',
    ],
  },
  'klaw-erc': {
    name: 'Emergency Release Couplings',
    applicationCategory: 'Industri & Dry Break',
    mediaSuitability: 'LNG, LPG, Kriogenik & BBM Laut',
    operatingEnvironment: 'Ship-to-Ship (STS) & Lengan Muat Gas Laut',
    summary:
      'Emergency Release Coupling (ERC) dengan mekanisme Collar Release dan katup Flip-Flap Penutupan Ganda 100% tanpa membebani tegangan tarik pada selang maupun lengan muat.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Menghadirkan pemutusan darurat terkontrol dengan katup Flip-Flap KLAW Penutupan Ganda 100% untuk jalur transfer suhu ambien maupun kriogenik (KLAW LNG), terlepas tanpa memberikan beban tarik pada selang, lengan muat, kopling, ataupun flensa.',
      },
      {
        label: 'Aplikasi',
        value:
          'Jembatan sambungan terbukti untuk lengan muat laut terartikulasi, lengan muat truk, rangkaian selang, Ship-to-Ship (STS), Ship-to-Shore, dermaga kapal, dan terminal laut.',
      },
      {
        label: 'Rentang Ukuran & Tekanan Kerja',
        value:
          '1" (DN25) hingga 12" (DN300) dengan rating per ukuran: 1"–3" (40 BAR), 4" (30 BAR), 5" (27 BAR), 6" (23 BAR), 8" (17 BAR), 10" (14 BAR), dan 12" (10 BAR).',
      },
      {
        label: 'Sistem Kontrol Pelepasan',
        value:
          'Tersedia Cable Release (kabel lebih pendek dari selang), Hydraulic Release (HPU pusat mengoperasikan 1 hingga 10 ERC dengan opsi otomatis atau Manual Override Hand Pump), Dual Release (Kabel + Hidrolik), dan Spring Retained ERC (4" ke bawah, tanpa komponen geser).',
      },
      {
        label: 'Koneksi, Material & Media',
        value:
          'Flensa, Ulir Jantan/Betina (Tapered/Parallel), atau Ujung Siap Las berbahan Baja Tahan Karat, Baja Karbon, Aluminium, atau Electroless Nickel (dengan opsi Hose Saddle & Camlock); melayani LPG, LNG, BBM, kimia, petrokimia, gas industri, hidrokarbon, dan minyak mentah.',
      },
    ],
    highlights: [
      'Collar Release Bebas Beban Tarik: Seal bodi menahan fluida hingga katup Flip-Flap tertutup penuh sebelum kerah terlepas, sehingga nol gaya tarik membebani selang, lengan muat, atau flensa.',
      'Penutupan Ganda Seketika 100%: Katup Flip-Flap ganda mengisolasi kedua sisi seketika saat pelepasan darurat guna mencegah tumpahan dan pelepasan uap berbahaya.',
      'Tahan Getaran & Lonjakan Tekanan: Dirancang mengabaikan getaran pompa siklik dan lonjakan tekanan agar tidak terjadi aktivasi dini atau putus parsial.',
      'Kontrol Multi-ERC HPU & Tanpa Part Geser: Satu HPU pusat mengendalikan 1 hingga 10 ERC dengan pompa tangan darurat atau Dual Release; varian Spring Retained ≤4" meniadakan suku cadang geser.',
      'Terbukti Ambien & Kriogenik (KLAW LNG): Direkayasa dan teruji lapangan untuk layanan hidrokarbon suhu ambien maupun sistem transfer LNG kriogenik.',
      'Kehilangan Tekanan Minimum & Mudah Dipasang: Lubang internal presisi cocok langsung pada lengan muat dan pipa eksisting, dengan opsi Reset Facility dan cincin pelindung jatuh.',
    ],
  },
  'klaw-dry-break': {
    name: 'Dry Break Couplings',
    applicationCategory: 'Industri & Dry Break',
    mediaSuitability: 'Minyak Bumi, Kimia & Gas Cair',
    operatingEnvironment: 'Manifold Kilang & Transfer Terkendali Uap',
    summary:
      'Kopling Dry Disconnect KLAW QS berstandar NATO STANAG 3756 untuk sambung-lepas dorong-dan-putar bebas tumpahan pada ukuran pipa 1" hingga 6".',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Memberikan sambung dan lepas cepat yang bersih serta bebas tumpahan untuk fluida minyak bumi, bahan kimia, dan gas cair berbahaya melalui pasangan Hose Coupling dan Tank Adapter satu gerakan.',
      },
      {
        label: 'Aplikasi',
        value:
          'Terbukti pada Ship-to-Ship (STS), Ship-to-Shore, Ship-to-Rig, pengisian bahan bakar laut, pemuatan truk tangki dan gerbong rel, terminal, IBC, serta pabrik farmasi dan petrokimia.',
      },
      {
        label: 'Ukuran & Kapasitas Aliran',
        value:
          '1" (DN25, Ø56mm, 200 L/menit / 12 m³/jam) hingga 6" (DN150, Ø238mm, 4.000 L/menit / 240 m³/jam), ditambah ukuran reducer antara (½", ¾", 1¼", 1½", 2½").',
      },
      {
        label: 'Tekanan Kerja & Koneksi',
        value:
          'Rating PN 10 – PN 25: ukuran 1"–4" hingga 16 bar (Aluminium) atau 25 bar (Baja Tahan Karat); ukuran 6" hingga 10 bar (Aluminium) atau 16 bar (Baja Tahan Karat), dengan ulir BSP/NPT atau flensa DIN/ANSI/TTMA.',
      },
      {
        label: 'Kompatibilitas, Material & Seal',
        value:
          'Sesuai NATO STANAG 3756 (sepenuhnya dapat dipertukarkan dengan TODO, Avery Hardoll, dan Mann-Tek); berbahan Aluminium atau Baja Tahan Karat dengan seal FKM (Viton®), NBR (Nitrile), EPDM, Chemraz®, Kalrez®, atau Isolast®.',
      },
    ],
    highlights: [
      'Dry Disconnect Minim Tumpahan: Katup poppet rata menyegel hampir tanpa produk tersisa saat dilepas, menjaga keselamatan operator dan lingkungan kerja.',
      'Interlock Satu Gerakan & Safety Lock Pin: Interlock mencegah katup terbuka sebelum terkunci aman; Safety Lock Pin (standar pada 2", 3", 4" dan reducer 1¼"/1½"; opsional pada 6") mencegah pelepasan tak disengaja.',
      'Interchangeabilitas NATO STANAG 3756: Dapat saling bertukar langsung dengan kopling dry disconnect TODO, Avery Hardoll, dan Mann-Tek di berbagai terminal.',
      'Pegangan Ergonomis & Swivel Terintegrasi: Pilihan Twin Square Grip atau Round Handle dengan swivel bawaan dan cincin pelindung mengurangi puntiran selang dan tenaga operator.',
      'Pengkodean Selektivitas (5 hingga 21 Posisi): Opsi pengkodean pin/slot mekanis mencegah pencampuran silang antara jenis bahan kimia atau bahan bakar yang tidak kompatibel.',
      'Tutup Pelindung Debu & Pilihan Elastomer: Tersedia opsi Dust Cap/Plug berbahan Komposit, Aluminium, Baja Tahan Karat, atau Karet serta kompatibilitas kimia luas.',
    ],
  },
  'titan-leak-clamp': {
    name: 'Leak Repair Clamps',
    applicationCategory: 'Pipa & Perbaikan Bawah Laut',
    mediaSuitability: 'Jalur Minyak Mentah, Gas & Injeksi Air Bawah Laut',
    operatingEnvironment: 'Pipa Bawah Laut, Riser & Zona Cipratan',
    summary:
      'Klem perbaikan kebocoran split-sleeve bawah laut dalam konfigurasi Full Structural dan Non-Structural untuk penahanan kebocoran cepat oleh penyelam maupun ROV.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Fitting split-sleeve yang dirancang untuk mengisolasi kebocoran pipa terlokalisasi di bawah laut maupun permukaan secara cepat tanpa pekerjaan panas atau penghentian operasi.',
      },
      {
        label: 'Aplikasi',
        value:
          'Cocok untuk pipa produksi bawah laut, jalur ekspor utama, riser lepas pantai, dan perpipaan zona cipratan melalui instalasi penyelam manual atau tanpa penyelam (Diverless/ROV).',
      },
      {
        label: 'Konfigurasi Struktural',
        value:
          'Tersedia dalam tipe Full Structural (dilengkapi mekanisme grip internal untuk memperkuat integritas struktur pipa) dan Non-Structural (tanpa grip, mengandalkan seal terenergi secara mekanis) serta opsi Diverless.',
      },
      {
        label: 'Instalasi & Proteksi Korosi',
        value:
          'Dilengkapi silinder hidrolik dan engsel terintegrasi untuk membantu membuka dan menutup klem saat pemasangan, disertai Proteksi Katodik terintegrasi.',
      },
      {
        label: 'Teknologi Penyegelan',
        value:
          'Arsitektur penyegelan terenergi secara mekanis menggunakan seal elastomer Standar Viton® untuk penahanan tekanan jangka panjang.',
      },
    ],
    highlights: [
      'Silinder Hidrolik & Selongsong Berengsel: Silinder hidrolik dan engsel bawaan membantu membuka dan menutup klem di sekitar pipa guna memangkas waktu penyelaman dan ROV.',
      'Opsi Full Structural atau Non-Structural: Pilih varian Full Structural dengan grip internal untuk memperkuat struktur pipa, atau Non-Structural untuk penahanan kebocoran murni.',
      'Kompatibel Penyelam & Diverless (ROV): Dapat dikonfigurasi untuk pemasangan langsung oleh penyelam atau operasi Diverless berbantuan ROV di laut dalam.',
      'Seal Viton® Terenergi Mekanis: Seal Standar Viton® terenergi secara mekanis memberikan isolasi andal tanpa penundaan pengeringan grout maupun hot work.',
      'Proteksi Katodik Terintegrasi: Perlindungan katodik bawaan menjaga ketahanan korosi jangka panjang pada bodi klem dan bagian pipa yang diperbaiki.',
    ],
  },
  'titan-swivel-flange': {
    name: 'Swivel Ring Flange',
    applicationCategory: 'Pipa & Perbaikan Bawah Laut',
    mediaSuitability: 'Pipa Hidrokarbon & Utilitas Bawah Laut',
    operatingEnvironment: 'Sambungan Spool Bawah Laut & Koneksi Riser',
    summary:
      'Swivel Ring Flange dua bagian berstandar ASME Section VIII dengan rotasi lubang baut 360° dan cincin penahan lepas-pasang untuk tie-in spool bawah laut yang mudah.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Mengatasi ketidaksejajaran lubang baut flensa melalui penyesuaian rotasi 360° terhadap spool pipa, memudahkan pemasangan baut saat tie-in bawah laut.',
      },
      {
        label: 'Aplikasi',
        value:
          'Digunakan pada spool jumper bawah laut, koneksi PLEM/PLET, dasar riser, dan instalasi tie-in anjungan lepas pantai.',
      },
      {
        label: 'Standar Desain & Bidang Seal',
        value:
          'Desain sesuai persyaratan ASME Section VIII dan tersedia dengan profil permukaan seal Ring Type Joint (RTJ) maupun Raised Face (RF).',
      },
      {
        label: 'Fitur Perawatan',
        value:
          'Dilengkapi Removable Retainer Ring yang memungkinkan pembersihan dan pemeriksaan alur gasket ring sebelum instalasi lepas pantai.',
      },
    ],
    highlights: [
      'Rotasi Lubang Baut 360°: Cincin baut berputar bebas 360° agar sejajar tepat dengan lubang flensa pasangan demi pemasangan baut yang cepat dan mudah.',
      'Removable Retainer Ring: Desain cincin penahan yang dapat dilepas memudahkan pembersihan serta inspeksi alur ring sebelum penyambungan.',
      'Sesuai ASME Section VIII: Dirancang dan diproduksi memenuhi persyaratan standar desain bejana tekan ASME Section VIII.',
      'Tersedia Bidang Seal RTJ & RF: Dapat dipesan dengan permukaan segel Ring Type Joint (RTJ) maupun Raised Face (RF) sesuai spesifikasi proyek.',
      'Menghilangkan Tegangan Puntir Spool: Mencegah kebutuhan memutar spool pipa kaku saat tie-in sehingga menghemat jam kerja kapal dan penyelam.',
    ],
  },
  'titan-misalignment-flange': {
    name: 'Misalignment Flange',
    applicationCategory: 'Pipa & Perbaikan Bawah Laut',
    mediaSuitability: 'Jalur Produksi & Ekspor Bawah Laut',
    operatingEnvironment: 'Tie-In Dasar Laut Tak Rata & Antarmuka PLEM',
    summary:
      'Misalignment Flange sferis bawah laut dengan penyesuaian sudut +10° (20° included), rotasi lubang baut 360°, serta seal logam-ke-logam yang dapat diuji ulang.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Memudahkan penyambungan bawah laut dan menghilangkan tegangan akibat memaksa spool pipa berputar atau menekuk pada antarmuka tie-in yang tidak sejajar.',
      },
      {
        label: 'Aplikasi',
        value:
          'Ideal untuk tie-in spool di dasar laut yang tidak rata, antarmuka PLEM/PLET, koneksi kaki riser, serta penggantian spool perbaikan bawah laut.',
      },
      {
        label: 'Rentang Sudut & Rotasi',
        value:
          'Memberikan penyesuaian sudut sebesar +10° (20° included) dipadukan dengan rotasi lubang baut 360° penuh untuk penyelarasan lubang dan pemasangan baut yang mudah.',
      },
      {
        label: 'Penyegelan & Pengujian',
        value:
          'Memiliki seal logam-ke-logam integral yang dapat diulang, dilengkapi Annulus Test Port dan fitur uji seal, serta tersedia dalam permukaan seal RTJ maupun RF.',
      },
    ],
    highlights: [
      'Penyesuaian Sudut +10° (20° Included): Mengompensasi deviasi sudut hingga +10° (20° included) di dasar laut tak rata tanpa membebani lasan maupun spool.',
      'Rotasi Lubang Baut 360°: Menggabungkan artikulasi sudut dengan putaran 360° agar baut mudah dimasukkan pada sambungan flensa pasangan.',
      'Seal Logam-ke-Logam Integral Terulang: Permukaan segel logam-ke-logam terintegrasi menjaga kekedapan tekanan secara konsisten meski digunakan berulang.',
      'Annulus Test Port & Fitur Uji Seal: Port uji anulus bawaan memungkinkan verifikasi integritas seal secara eksternal sebelum pipa beroperasi.',
      'Pilihan Bidang Seal RTJ & RF: Tersedia konfigurasi Ring Type Joint (RTJ) maupun Raised Face (RF) untuk mencocokkan peralatan bawah laut eksisting.',
    ],
  },
  'titan-mechanical-connector': {
    name: 'Mechanical Connector',
    applicationCategory: 'Pipa & Perbaikan Bawah Laut',
    mediaSuitability: 'Pipa Minyak, Gas & Multifase',
    operatingEnvironment: 'Penyambungan Pipa Bawah Laut & Penggantian Spool Darurat',
    summary:
      'Mechanical Connector non-las dengan Reversible Collet Grips dan Dual Barrier Viton® Seals untuk perbaikan pipa bawah laut, pengalihan rute, serta penonaktifan jalur.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Menghadirkan titik tie-in berflensa permanen dan kedap tekanan pada sistem pipa eksisting tanpa pengelasan hiperbarik untuk perbaikan, pengalihan rute (reroute), dan penonaktifan (abandonment).',
      },
      {
        label: 'Aplikasi',
        value:
          'Dirancang untuk perbaikan pipa bawah laut, pengalihan rute jalur, kepala tie-in abandonment, serta penggantian spool darurat dengan opsi Diverless (ROV).',
      },
      {
        label: 'Cengkeram & Penyesuaian Celah',
        value:
          'Menggunakan Reversible Collet Grips yang dipadukan dengan End Gap Adjustment bawaan untuk mengakomodasi toleransi pemotongan pipa di lapangan.',
      },
      {
        label: 'Penyegelan & Verifikasi Uji',
        value:
          'Dual Barrier Viton® Seals dengan pengaktifan independen antara grip dan seal (Independent Setting of Grips and Seals) serta Annulus Seal Test Feature terintegrasi.',
      },
    ],
    highlights: [
      'Pengaturan Independen Grip & Seal: Memisahkan proses penguncian cengkeraman mekanis dari penekanan seal elastomer untuk instalasi yang terkendali dan presisi.',
      'Dual Barrier Viton® & Uji Seal Anulus: Dua penghalang seal Viton® independen dengan port Annulus Seal Test memverifikasi kekedapan tekanan sebelum pengoperasian ulang.',
      'Reversible Collet Grips: Mekanisme collet bolak-balik berkekuatan tinggi mengunci erat pada ujung pipa polos dengan opsi pemasangan Diverless ROV.',
      'End Gap Adjustment Bawaan: Mengompensasi celah panjang pemotongan di lokasi tanpa habitat pengelasan hiperbarik maupun pekerjaan panas.',
      'Siap untuk Repair, Reroute & Abandonment: Memasang antarmuka tie-in berflensa secara cepat pada pipa bawah laut maupun fasilitas lepas pantai.',
    ],
  },
  'titan-piggable-wye': {
    name: 'Piggable Wye',
    applicationCategory: 'Pipa & Perbaikan Bawah Laut',
    mediaSuitability: 'Jalur Ekspor Minyak Mentah, Gas & Multifase',
    operatingEnvironment: 'Percabangan Manifold Bawah Laut & Hub Tie-In',
    summary:
      'Kombiner aliran pipa berbentuk "Y" simetris atau asimetris bersudut masuk 15° (apit 30°) agar Pig Konvensional & Smart Pig melintas lancar dari cabang lateral ke jalur utama.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Fitting/kombiner aliran pipa berbentuk "Y" yang menggabungkan dua saluran masuk menjadi satu saluran keluar agar pipa lateral bawah laut dapat tersambung ke jalur transmisi utama tanpa menghambat pigging dan pembersihan.',
      },
      {
        label: 'Aplikasi',
        value:
          'Percabangan manifold bawah laut, tie-back lapangan lateral, serta hub pertemuan jalur transmisi utama yang membutuhkan lintasan pig berkelanjutan.',
      },
      {
        label: 'Geometri & Konfigurasi Ujung',
        value:
          'Setiap saluran masuk bersudut 15° dari garis sumbu (sudut apit 30° antar-saluran masuk); tersedia desain Symmetrical dan Asymmetrical dengan konfigurasi ujung WE × WE × WE atau RTJ × RTJ × RTJ.',
      },
      {
        label: 'Dukungan Pigging',
        value:
          'Mendukung Pig Konvensional & Smart Pig secara mulus dari kedua saluran masuk lateral menuju saluran keluar utama tanpa tersangkut.',
      },
    ],
    highlights: [
      'Sudut Masuk 15° (Sudut Apit 30°): Sudut pertemuan landai 15° dari sumbu utama mengarahkan pig pipa secara mulus dari cabang lateral menuju pipa ekspor utama.',
      'Mendukung Pig Konvensional & Smart Pig: Geometri transisi internal presisi menerima pig pembersih konvensional maupun alat inspeksi cerdas (smart pig) tanpa hambatan.',
      'Desain Symmetrical & Asymmetrical: Disesuaikan dalam tata letak simetris maupun asimetris guna menyeimbangkan aliran hidrolik atau perbedaan diameter cabang ke pipa utama.',
      'Konfigurasi Ujung WE × WE × WE atau RTJ × RTJ × RTJ: Tersedia dengan sambungan ujung las (WE) atau flensa Ring Type Joint (RTJ) untuk integrasi ke sistem las maupun baut.',
      'Tie-Back Lateral Lebih Praktis: Menghilangkan kebutuhan peluncur/penerima pig bawah laut khusus pada jalur cabang dengan menjaga kemampuan pembersihan jalur utama.',
    ],
  },
  'titan-integritee-tap': {
    name: 'IntegriTee™ Tap Fitting',
    applicationCategory: 'Pipa & Perbaikan Bawah Laut',
    mediaSuitability: 'Pipa Minyak, Gas & Multifase Bawah Laut',
    operatingEnvironment: 'Hot Tap Air Dangkal (Bantuan Penyelam)',
    summary:
      'Fitting hot tap mekanis split untuk pipa bawah laut perairan dangkal yang memungkinkan penyambungan tanpa penghentian aliran atau pengelasan hiperbarik sekaligus menambah penguatan struktural permanen.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Memungkinkan penyambungan cabang hot tap bawah laut secara langsung pada pipa aktif bertekanan tanpa penghentian aliran, penurunan tekanan, atau pengelasan bawah air.',
      },
      {
        label: 'Aplikasi',
        value:
          'Dirancang untuk tie-back pipa perairan dangkal, penambahan cabang riser, koneksi bypass, dan intervensi jalur darurat.',
      },
      {
        label: 'Mode Intervensi',
        value:
          'Instalasi perairan dangkal Bantuan Penyelam menggunakan pembautan mekanis langsung dan perkakas kunci mur hidrolik.',
      },
      {
        label: 'Rentang Ukuran & Rating Tekanan',
        value:
          'Cocok untuk pipa utama 2" hingga 60" berperingkat hingga 10.000 psi MAOP, dengan flensa tap cabang ANSI B16.5/B16.47, MSS SP-44, atau API 6A/17D.',
      },
      {
        label: 'Sistem Segel & Basis Desain',
        value:
          'Segel elastomer Viton inboard dengan baut penggerak collet dan seal terpisah; patuh NACE MR0175 sesuai ASME VIII Div 1/2 dan DNVGL-RP-F113.',
      },
    ],
    highlights: [
      'Tie-In Aktif Tanpa Shutdown atau Pengelasan: Menghilangkan kerugian kehilangan produksi, pengurasan pipa, dan biaya operasi las hiperbarik.',
      'Penyetelan Cengkeram & Segel Terpisah: Baut penggerak collet dan seal independen mencegah tegangan berlebih dinding pipa serta ekstrusi elastomer.',
      'Sepenuhnya Dapat Dibuka Sebelum Pemotongan: Dapat dilepas bautnya dan diangkat kembali kapan saja sebelum mata bor hot tap menembus pipa utama.',
      'Batas Tekanan Ringkas & Bobot Terkendali: Penyegelan inboard memperkecil area rongga bertekanan sehingga fitting tetap ringkas ditangani penyelam.',
      'Penguatan Struktural Penuh (Uji 1,5× MAOP): Memulihkan kekuatan longitudinal dan melingkar secara permanen di sekitar bukaan cabang.',
    ],
  },
  'titan-diverless-integritee': {
    name: 'Diverless IntegriTee™ Tap',
    applicationCategory: 'Pipa & Perbaikan Bawah Laut',
    mediaSuitability: 'Flowline & Pipa Ekspor Laut Dalam',
    operatingEnvironment: 'Hot Tap ROV Laut Dalam (hingga 10.000 fsw)',
    summary:
      'Fitting hot tap mekanis split yang dipasang ROV untuk flowline dan pipa laut dalam hingga kedalaman 10.000 fsw tanpa penghentian operasi, memberikan penyegelan permanen dan penguatan struktural.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Memungkinkan penyambungan hot tap pipa laut dalam tanpa awak secara langsung pada flowline dan jalur ekspor bertekanan tanpa menghentikan produksi.',
      },
      {
        label: 'Aplikasi',
        value:
          'Dirancang untuk flowline laut ultra-dalam, tie-back PLEM/manifold, penambahan gas-lift, dan remediasi bawah laut jauh di bawah batas penyelaman.',
      },
      {
        label: 'Mode Intervensi',
        value:
          'Pemasangan ROV Tanpa Penyelam hingga kedalaman 10.000 fsw menggunakan alat torsi ROV API 17H dan panel aktuasi hot-stab hidrolik.',
      },
      {
        label: 'Rentang Ukuran & Rating Tekanan',
        value:
          'Ukuran flowline laut dalam kustom (mis. 6" × 2") hingga 10.000 psi MAOP; terbukti di lapangan pada 8.900 psi di kedalaman air 5.100 kaki.',
      },
      {
        label: 'Sistem Segel & Desain Struktural',
        value:
          'Segel elastomer Viton inboard yang dipadukan dengan penguatan collet struktural mekanis permanen sepanjang sisa umur desain pipa induk.',
      },
    ],
    highlights: [
      'Hot Tap Terbukti Terdalam di Dunia (5.100 kaki / 8.900 psi): Instalasi bertekanan tinggi ukuran 6" × 2" membuktikan keandalan laut dalam.',
      'Instalasi ROV Tanpa Penyelam Sejati (hingga 10.000 fsw): Penjepitan, pengujian, penyegelan, dan penguncian dilakukan penuh lewat antarmuka torsi dan hidrolik ROV.',
      'Tie-In Laut Dalam Aktif Tanpa Shutdown: Menghindari risiko fatal penyumbatan hidrat laut dalam dan kerugian akibat penghentian aliran.',
      'Penguatan Struktural Seumur Hidup Pipa: Rumah split terkuat memindahkan seluruh beban aksial, termal, dan tekanan melintasi cabang.',
      'Kesiapan NACE & Paduan Laut Dalam: Direkayasa untuk layanan gas asam dan kondisi tekanan hidrostatis lingkungan ekstrem.',
    ],
  },
  'secc-hot-stab': {
    name: 'Hot Stab',
    applicationCategory: 'ROV Hot Stab',
    mediaSuitability: 'Fluida Hidrolik Bawah Laut, MEG, Metanol & Minyak',
    operatingEnvironment: 'Panel Intervensi ROV Bawah Laut & Xmas Tree',
    summary:
      'Probe dan soket hot-stab bawah laut yang dioperasikan ROV dengan integritas tinggi untuk injeksi fluida tanpa tumpahan dan aktuasi hidrolik di bawah air.',
    specifications: [
      {
        label: 'Tujuan',
        value:
          'Menyediakan transfer fluida ROV dan intervensi hidrolik yang seimbang tekanan dan bebas tumpahan antara umbilical bawah air dan pohon kontrol produksi bawah laut.',
      },
      {
        label: 'Aplikasi',
        value:
          'Digunakan pada panel intervensi ROV, Christmas tree bawah laut, injeksi kimia MEG/metanol, stimulasi asam sumur, aktuasi BOP/katup hidrolik, serta pemompaan semen P&A.',
      },
      {
        label: 'Ukuran & Amplop Operasi',
        value:
          'Tersedia dalam lubang nominal 1/2" hingga 4" berperingkat hingga 15.000 psi tekanan kerja, kedalaman air 10.000 kaki, dan suhu layanan -18°C hingga +121°C.',
      },
      {
        label: 'Teknologi Seimbang Tekanan & Antarmuka',
        value:
          'Geometri lubang seimbang menetralkan gaya dorong aksial hidrostatis; tersedia desain port tunggal/ganda dan HIGHFLOW lurus dengan pegangan Fishtail, T-Bar, atau Grab serta pengunci J-type.',
      },
      {
        label: 'Material & Kepatuhan',
        value:
          'Dimesin presisi dari Super Duplex, Inconel, dan Baja Tahan Karat 316/Nitronic dengan seal HNBR, Viton, atau FFKM; patuh API 6A, API 17D, dan API 17H / ISO 13628-8.',
      },
    ],
    highlights: [
      'Nol Gaya Tendang Aksial Hidrostatis: Desain seimbang tekanan meniadakan gaya lontar probe sehingga ROV stabil menahan posisi tanpa beban pada kait.',
      'Sambung & Lepas Pada Tekanan Penuh: Mengizinkan penancapan dan pencabutan langsung pada tekanan kerja penuh dengan gaya manipulator minimal.',
      'Aliran Maksimal / Penurunan Tekanan Nyaris Nol: Konfigurasi lurus HIGHFLOW menghadirkan laju aliran injeksi dan stimulasi berkapasitas sangat tinggi.',
      'Desain Ringkas & Ringan: Mengurangi beban perkakas ROV, memudahkan akses panel padat, dan menghemat waktu kapal intervensi.',
      'Tahan Beban Samping Umbilical Berat: Ujung pemandu dan bodi yang diperkeras mampu menahan tarikan umbilical dan beban samping berat.',
      'Kompatibilitas Luas Kimia & Semen Bawah Laut: Seal poppet bebas tumpahan menahan air laut saat mengalirkan fluida hidrolik, MEG, asam, dan semen P&A.',
    ],
  },
};

export const UI_COPY = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      equipment: 'Product',
      principals: 'Principals',
      experience: 'Experience',
      contactSales: 'Contact Sales',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      themeLabel: 'Interface Theme',
      languageLabel: 'Language',
      mega: {
        exploreTitle: 'Explore PT Bumi Arta Cemerlang',
        background: 'Corporate Background',
        visionMission: 'Vision & Mission Statement',
        hq: 'BSD City Head Office',
        industriesTitle: 'Industries & Customers',
        docsTitle: 'Documents & Heritage',
        docsSummary: 'Incorporated June 2022 · Carrying forward 15+ years experience in marine & subsea transfer.',
        profilePdf: 'Company Profile 2026 (PDF)',
        coreCapTitle: 'Core Capabilities',
        opScopeTitle: 'Operational Scope',
        opScopes: [
          'Breakaway load & surge sizing advisory',
          'Hydrostatic testing & seal refurbishment',
          'Jetty, SPM & STS commissioning supervision',
          'Subsea clamp & flange intervention support',
        ],
        engDeskTitle: 'Engineering Desk',
        reqConsult: 'Request Technical Consultation',
        schedRefurb: 'Schedule Refurbishment Review',
        shopPrincipalTitle: 'Browse by Principal',
        allEquipment: 'All Products',
        openDossierTitle: 'Open Product Dossier',
        byFluidTitle: 'By Fluid & Application',
        fluidCrude: 'Crude Oil & Heavy Products',
        fluidLpg: 'Refined Products & LPG',
        fluidSubsea: 'Subsea Pipeline Repair',
        fluidQcdc: 'ROV Subsea Hot Stab',
        authOemsTitle: 'Authorized OEM Manufacturers',
        officialSitesTitle: 'Official Manufacturer Websites',
        officialSiteSuffix: 'Official Site',
        expScopeTitle: 'Verified Project History',
        expSpanTitle: 'Operational Footprint',
        expSpanBody:
          'Documented supply, refurbishment, and field support engagements across Indonesian refineries, fuel terminals, aviation depots, and offshore fields.',
        expViewAll: 'Explore All Client Records',
        expPertamina: 'Pertamina Group',
        expUpstream: 'Upstream & Petrochemical Clients',
      },
    },
    hero: {
      kicker: 'Marine & Subsea Fluid Transfer Specialist · Indonesia',
      headline: 'Engineered safety for marine, subsea, and fluid transfer.',
      subtitle:
        'Supplying certified Marine & Industrial Breakaway Couplings, Subsea Pipe Connectors, and Subsea Hot Stab couplings for Ship-to-Shore and offshore hydrocarbon operations—backed by technical advisory, refurbishments, and installation supervision.',
      ctaExplore: 'Explore Equipment',
      ctaPdf: 'Company Profile 2026 (PDF)',
      sectors: ['Refineries', 'Oil Companies', 'Fuel Terminals', 'Ship-to-Ship & Offshore Terminals'],
    },
    about: {
      kicker: 'Corporate Background',
      heading: 'Proven technology for marine and subsea application.',
      backgroundParagraphs: [
        'PT Bumi Arta Cemerlang was incorporated in June 2022 as a dedicated company carrying forward more than 15 years of experience in providing marine and subsea engineering products and services.',
        'Our core business spans marine and industrial breakaway couplings, subsea pipeline connectors, and ship-to-shore oil and liquefied gas transfer equipment.',
        'We provide technical advice, product supply, refurbishments, and installation supervision to our customers, including refineries, oil companies, and fuel terminals.',
      ],
      incorporatedLabel: 'Incorporated',
      incorporatedValue: 'June 2022',
      heritageLabel: 'Industry Heritage',
      heritageValue: '15+ years',
      hqLabel: 'Headquarters',
      visionTitle: 'Our Vision',
      visionText:
        'To be one of the most trusted providers of timely, highly efficient, and top-quality products and services.',
      missionTitle: 'Our Mission',
      missionText:
        'To deliver safety equipment for Fuel and Off-Shore Terminals in order to support clean and safe environment for better future.',
    },
    services: {
      heading: 'Our Services',
      items: [
        {
          number: '01',
          title: 'Product Supply',
          description:
            'Supply of certified breakaway couplings, subsea pipeline connectors, and ROV hot stab connectors.',
          deliverables: [
            'Marine & industrial breakaway couplings',
            'Subsea connectors, hot tap clamps & specialty flanges',
            'Full material traceability & factory test certificates',
            'Hot stab for subsea intervention',
          ],
        },
        {
          number: '02',
          title: 'Technical Advice',
          description: 'Engineering consultation tailored to hose system.',
          deliverables: [
            'Fluid compatibility & valve mechanism selection',
            'Breakaway load & surge-protection engineering',
            'Terminal jetty & SPM hose-string review',
          ],
        },
        {
          number: '03',
          title: 'Refurbishments',
          description:
            'External body recondition, seals, break-studs and springs renewal, pressure testing, and factory acceptance test.',
          deliverables: [
            'Post-activation reset & stud replacement',
            'Elastomer seal & internal valve overhaul',
            'Hydrostatic testing & recertification documentation',
          ],
        },
        {
          number: '04',
          title: 'Installation Supervision',
          description:
            'On-site technical supervision during hose-string assembly, offshore tie-ins, loading arm integration, and terminal commissioning.',
          deliverables: [
            'Pre-installation torque & alignment verification',
            'Jetty, SBM, and STS transfer commissioning support',
            'Operator safety briefing & maintenance handover',
          ],
        },
      ],
    },
    gallery: {
      kicker: 'Product Portfolio',
      heading: 'Marine breakaway couplings, subsea pipeline hardware, and ROV hot stabs.',
      showingPrefix: 'Showing',
      showingMiddle: 'of',
      showingSuffix: 'products',
      allLabel: 'All Equipment',
      searchPlaceholder: 'Search equipment or fluid...',
      searchAria: 'Search equipment by name, principal, or fluid',
      clearSearch: 'Clear search query',
      emptyTitle: 'No matching equipment found',
      emptyBody: 'Try clearing your search term or switching back to all principal manufacturers.',
      resetFilters: 'Reset Filters',
      cardCta: 'Technical Dossier',
    },
    modal: {
      closeAria: 'Close technical dossier',
      overviewHeading: 'Engineering Overview',
      operatingEnv: 'Operating Environment:',
      techProfileHeading: 'Product Highlights',
      advantagesHeading: 'Key Advantages & Benefits',
      manufacturerSite: 'Manufacturer Website',
      requestQuote: 'Request Technical Quote',
    },
    principals: {
      kicker: 'Authorized Technology Principals',
      heading: 'Global OEM partnerships backing Indonesian energy infrastructure.',
      viewEquipment: (name: string) => `View ${name} Equipment`,
      officialSite: 'Official Site',
      items: {
        'gall-thomson': {
          tagline: 'Proven technology',
          specialty: 'Anti-Pollution Marine Breakaway & Camlock Couplings',
          description:
            'Global benchmark in Anti-Pollution and Safety Marine Breakaway Couplings engineered to minimize product spill and protect offshore loading hoses during extreme tensile overload or pressure surge.',
        },
        klaw: {
          tagline: 'Trelleborg Fluid Handling Solutions',
          specialty: 'Industrial Breakaway, Emergency Release & Dry Break Couplings',
          description:
            'Precision-engineered emergency release and industrial breakaway couplings safeguarding road/rail loading gantries, cryogenic LNG/LPG transfer arms, and hazardous chemical transfer operations.',
        },
        titan: {
          tagline: 'Subsea Pipeline Hardware',
          specialty: 'Leak Repair Clamps, Specialty Flanges, Connectors & Piggable Wyes',
          description:
            'Rapid-deployment subsea pipeline intervention hardware designed for structural leak containment, angular tie-in alignment, diverless mechanical joining, and piggable pipeline branching.',
        },
        secc: {
          tagline: 'Live Pressure Intervention',
          specialty: 'Subsea ROV Hot Stab Probes & Receptacles',
          description:
            'High-integrity pressure-balanced subsea hot stab probes and receptacles engineered for non-spill ROV fluid injection and underwater hydraulic actuation.',
        },
      } satisfies Record<PrincipalId, { tagline: string; specialty: string; description: string }>,
    },
    contact: {
      kicker: 'Sales & Technical Desk',
      heading: 'Discuss specifications, supply, or refurbishment.',
      subtitle:
        'Reach our engineering sales team by email for breakaway load sizing, fluid transfer equipment sourcing, refurbishment schedules, or terminal installation supervision.',
      headOffice: 'Head Office',
      directEmail: 'Direct Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied',
      sendEmail: 'Send Email',
      brochure: 'Corporate Brochure',
      downloadPdf: 'Download BAC Profile 2026 (PDF)',
    },
    experience: {
      kicker: 'Track Record & Client Experience',
      heading: 'Proven work across Indonesian refineries, terminals, and offshore fields.',
      subtitle:
        'A documented history of supply, refurbishment, and field support across Pertamina entities, upstream oil & gas operators, and petrochemical facilities.',
      filters: {
        all: 'All Clients',
        pertamina: 'Pertamina Group',
        upstream: 'Upstream & Petrochemical',
      },
      groups: {
        pertamina: 'Refining, Fuel & Upstream',
        'upstream-petrochem': 'Upstream & Petrochemical',
      },
      siteCountLabel: (count: number) => (count === 1 ? '1 site' : `${count} sites`),
      recentLabel: 'Recent',
      showMoreSites: (remaining: number) => `Show ${remaining} more locations`,
      showLessSites: 'Show fewer locations',
    },
    footer: {
      rights: 'All rights reserved.',
      tagline: 'Marine Breakaway Couplings · Subsea Pipe Connectors · ROV Hot Stab',
    },
    splash: {
      tagline: 'Marine, Subsea & Fluid Transfer Engineering',
      skipHint: 'Click or press Esc to skip',
    },
  },
  id: {
    nav: {
      about: 'Tentang',
      services: 'Layanan',
      equipment: 'Produk',
      principals: 'Prinsipal',
      experience: 'Pengalaman',
      contactSales: 'Hubungi Sales',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      themeLabel: 'Tema Tampilan',
      languageLabel: 'Bahasa',
      mega: {
        exploreTitle: 'Profil PT Bumi Arta Cemerlang',
        background: 'Latar Belakang Perusahaan',
        visionMission: 'Visi & Pernyataan Misi',
        hq: 'Kantor Pusat BSD City',
        industriesTitle: 'Industri & Pelanggan',
        docsTitle: 'Dokumen & Pengalaman',
        docsSummary:
          'Berdiri Juni 2022 · Melanjutkan lebih dari 15 tahun pengalaman aplikasi kelautan & bawah laut.',
        profilePdf: 'Profil Perusahaan 2026 (PDF)',
        coreCapTitle: 'Kapabilitas Utama',
        opScopeTitle: 'Lingkup Operasional',
        opScopes: [
          'Konsultasi beban tarik breakaway & surge',
          'Uji hidrostatis & rekondisi seal kopling',
          'Supervisi instalasi dermaga, SPM & STS',
          'Dukungan klem & flensa intervensi bawah laut',
        ],
        engDeskTitle: 'Meja Teknik',
        reqConsult: 'Konsultasi Spesifikasi Teknis',
        schedRefurb: 'Jadwalkan Inspeksi Rekondisi',
        shopPrincipalTitle: 'Telusuri Berdasarkan Prinsipal',
        allEquipment: 'Semua Produk',
        openDossierTitle: 'Buka Detail Produk',
        byFluidTitle: 'Berdasarkan Fluida & Aplikasi',
        fluidCrude: 'Minyak Mentah & Produk Berat',
        fluidLpg: 'Produk Kilang & LPG',
        fluidSubsea: 'Perbaikan Pipa Bawah Laut',
        fluidQcdc: 'Hot Stab Bawah Laut ROV',
        authOemsTitle: 'Prinsipal Teknologi Resmi',
        officialSitesTitle: 'Situs Resmi Manufaktur',
        officialSiteSuffix: 'Situs Resmi',
        expScopeTitle: 'Rekam Jejak Terdokumentasi',
        expSpanTitle: 'Cakupan Lokasi Kerja',
        expSpanBody:
          'Pengalaman kerja sama pengadaan, rekondisi, dan dukungan lapangan di kilang minyak, terminal BBM, DPPU, serta lapangan lepas pantai Indonesia.',
        expViewAll: 'Lihat Seluruh Pengalaman Klien',
        expPertamina: 'Pertamina Group',
        expUpstream: 'Operator Hulu Migas & Petrokimia',
      },
    },
    hero: {
      kicker: 'Spesialis Transfer Fluida Kelautan & Bawah Laut · Indonesia',
      headline: 'Rekayasa keselamatan untuk kelautan, bawah laut, dan transfer fluida.',
      subtitle:
        'Menyediakan Marine & Industrial Breakaway Couplings, Subsea Pipe Connectors, serta kopling Hot Stab bawah laut bersertifikat untuk operasi hidrokarbon Ship-to-Shore dan lepas pantai—didukung konsultasi teknis, rekondisi, dan supervisi instalasi.',
      ctaExplore: 'Jelajahi Peralatan',
      ctaPdf: 'Profil Perusahaan 2026 (PDF)',
      sectors: ['Kilang Minyak', 'Perusahaan Migas', 'Terminal BBM', 'Terminal Lepas Pantai & STS'],
    },
    about: {
      kicker: 'Latar Belakang Perusahaan',
      heading: 'Teknologi teruji untuk aplikasi kelautan dan bawah laut.',
      backgroundParagraphs: [
        'PT Bumi Arta Cemerlang didirikan pada Juni 2022 sebagai perusahaan yang melanjutkan lebih dari 15 tahun pengalaman dalam menyediakan produk dan layanan rekayasa kelautan serta bawah laut.',
        'Bisnis inti kami mencakup marine dan industrial breakaway couplings, subsea pipeline connectors, serta peralatan transfer minyak dan gas cair ship-to-shore.',
        'Kami menyediakan konsultasi teknis, pasokan produk, rekondisi, dan supervisi instalasi bagi pelanggan kami, termasuk kilang minyak, perusahaan migas, dan terminal BBM.',
      ],
      incorporatedLabel: 'Didirikan',
      incorporatedValue: 'Juni 2022',
      heritageLabel: 'Rekam Jejak',
      heritageValue: '15+ tahun',
      hqLabel: 'Kantor Pusat',
      visionTitle: 'Visi Kami',
      visionText:
        'Menjadi salah satu penyedia paling tepercaya dalam menghadirkan produk dan layanan yang tepat waktu, sangat efisien, serta berkualitas terbaik.',
      missionTitle: 'Misi Kami',
      missionText:
        'Menghadirkan peralatan keselamatan untuk Terminal BBM dan Terminal Lepas Pantai guna mendukung lingkungan yang bersih dan aman bagi masa depan yang lebih baik.',
    },
    services: {
      heading: 'Layanan Kami',
      items: [
        {
          number: '01',
          title: 'Pasokan Produk',
          description:
            'Pasokan breakaway couplings bersertifikat, konektor pipa bawah laut, dan konektor hot stab ROV.',
          deliverables: [
            'Marine & industrial breakaway couplings',
            'Konektor bawah laut, klem hot tap & flensa khusus',
            'Ketertelusuran material & sertifikat uji pabrik lengkap',
            'Hot stab untuk intervensi bawah laut',
          ],
        },
        {
          number: '02',
          title: 'Konsultasi Teknis',
          description: 'Konsultasi rekayasa yang disesuaikan untuk sistem selang.',
          deliverables: [
            'Pemilihan kompatibilitas fluida & mekanisme katup',
            'Perhitungan beban breakaway & proteksi lonjakan tekanan',
            'Evaluasi rangkaian selang dermaga & SPM terminal',
          ],
        },
        {
          number: '03',
          title: 'Rekondisi & Perbaikan',
          description:
            'Rekondisi bodi eksternal, pembaruan seal, break-stud dan pegas, pengujian tekanan, serta factory acceptance test.',
          deliverables: [
            'Reset pasca-aktivasi & penggantian stud pemutus',
            'Overhaul seal elastomer & katup internal',
            'Uji hidrostatis & dokumentasi sertifikasi ulang',
          ],
        },
        {
          number: '04',
          title: 'Supervisi Instalasi',
          description:
            'Pengawasan teknis langsung di lokasi selama perakitan rangkaian selang, penyambungan pipa lepas pantai, integrasi loading arm, dan komisioning terminal.',
          deliverables: [
            'Verifikasi torsi & kelurusan pra-instalasi',
            'Dukungan komisioning transfer dermaga, SBM, dan STS',
            'Pengarahan keselamatan operator & serah terima perawatan',
          ],
        },
      ],
    },
    gallery: {
      kicker: 'Portofolio Produk',
      heading: 'Marine breakaway couplings, perangkat pipa bawah laut, dan hot stab ROV.',
      showingPrefix: 'Menampilkan',
      showingMiddle: 'dari',
      showingSuffix: 'produk',
      allLabel: 'Semua Peralatan',
      searchPlaceholder: 'Cari alat atau jenis fluida...',
      searchAria: 'Cari peralatan berdasarkan nama, prinsipal, atau fluida',
      clearSearch: 'Hapus pencarian',
      emptyTitle: 'Peralatan tidak ditemukan',
      emptyBody: 'Coba hapus kata kunci pencarian atau tampilkan kembali seluruh prinsipal manufaktur.',
      resetFilters: 'Reset Filter',
      cardCta: 'Detail Teknis',
    },
    modal: {
      closeAria: 'Tutup detail teknis',
      overviewHeading: 'Ringkasan Rekayasa',
      operatingEnv: 'Lingkungan Operasi:',
      techProfileHeading: 'Sorotan Produk',
      advantagesHeading: 'Keunggulan & Manfaat Utama',
      manufacturerSite: 'Situs Resmi Manufaktur',
      requestQuote: 'Minta Penawaran Teknis',
    },
    principals: {
      kicker: 'Prinsipal Teknologi Resmi',
      heading: 'Kemitraan OEM global untuk mendukung infrastruktur energi Indonesia.',
      viewEquipment: (name: string) => `Lihat Peralatan ${name}`,
      officialSite: 'Situs Resmi',
      items: {
        'gall-thomson': {
          tagline: 'Proven technology',
          specialty: 'Marine Breakaway Coupling Anti-Polusi & Camlock',
          description:
            'Standar global Marine Breakaway Coupling anti-polusi dan keselamatan yang dirancang untuk meminimalkan tumpahan produk dan melindungi selang muat lepas pantai dari beban tarik ekstrem.',
        },
        klaw: {
          tagline: 'Trelleborg Fluid Handling Solutions',
          specialty: 'Industrial Breakaway, Emergency Release & Dry Break Couplings',
          description:
            'Kopling pelepasan darurat dan breakaway industri presisi tinggi untuk melindungi gantry truk/rel, lengan muat LNG/LPG kriogenik, serta operasi transfer bahan kimia berbahaya.',
        },
        titan: {
          tagline: 'Perangkat Pipa Bawah Laut',
          specialty: 'Leak Repair Clamps, Specialty Flanges, Connectors & Piggable Wyes',
          description:
            'Perangkat intervensi pipa bawah laut siap pasang untuk penahanan kebocoran struktural, penyelarasan sudut tie-in, penyambungan mekanis tanpa penyelam, dan percabangan piggable.',
        },
        secc: {
          tagline: 'Intervensi Tekanan Aktif',
          specialty: 'Probe & Soket Hot Stab Bawah Laut ROV',
          description:
            'Probe dan soket hot-stab bawah laut berpenyeimbang tekanan berintegritas tinggi untuk injeksi fluida tanpa tumpahan oleh ROV dan aktuasi hidrolik bawah air.',
        },
      } satisfies Record<PrincipalId, { tagline: string; specialty: string; description: string }>,
    },
    contact: {
      kicker: 'Meja Penjualan & Teknis',
      heading: 'Diskusikan spesifikasi, pengadaan, atau rekondisi.',
      subtitle:
        'Hubungi tim penjualan teknik kami melalui email untuk penentuan beban breakaway, pengadaan peralatan transfer fluida, jadwal rekondisi, maupun supervisi instalasi terminal.',
      headOffice: 'Kantor Pusat',
      directEmail: 'Email Langsung',
      copyEmail: 'Salin Email',
      copiedEmail: 'Tersalin',
      sendEmail: 'Kirim Email',
      brochure: 'Brosur Perusahaan',
      downloadPdf: 'Unduh Profil BAC 2026 (PDF)',
    },
    experience: {
      kicker: 'Rekam Jejak & Pengalaman Klien',
      heading: 'Pengalaman teruji di kilang minyak, terminal BBM, dan lapangan lepas pantai Indonesia.',
      subtitle:
        'Catatan kerja sama pengadaan, rekondisi, dan dukungan lapangan bersama entitas Pertamina, operator hulu migas, serta fasilitas petrokimia nasional.',
      filters: {
        all: 'Semua Klien',
        pertamina: 'Pertamina Group',
        upstream: 'Hulu Migas & Petrokimia',
      },
      groups: {
        pertamina: 'Kilang, BBM & Hulu Migas',
        'upstream-petrochem': 'Hulu Migas & Petrokimia',
      },
      siteCountLabel: (count: number) => `${count} lokasi`,
      recentLabel: 'Terkini',
      showMoreSites: (remaining: number) => `Tampilkan ${remaining} lokasi lainnya`,
      showLessSites: 'Tampilkan lebih ringkas',
    },
    footer: {
      rights: 'Hak cipta dilindungi.',
      tagline: 'Marine Breakaway Couplings · Konektor Pipa Bawah Laut · Hot Stab ROV',
    },
    splash: {
      tagline: 'Rekayasa Keselamatan Kelautan & Bawah Laut',
      skipHint: 'Klik atau tekan Esc untuk melewati',
    },
  },
} as const;

export function getEquipmentCopy(item: {
  id: string;
  name: string;
  applicationCategory: string;
  mediaSuitability: string;
  operatingEnvironment: string;
  summary: string;
  specifications: { label: string; value: string }[];
  highlights: string[];
}, language: Language) {
  if (language === 'en') {
    return {
      name: item.name,
      applicationCategory: item.applicationCategory,
      mediaSuitability: item.mediaSuitability,
      operatingEnvironment: item.operatingEnvironment,
      summary: item.summary,
      specifications: item.specifications,
      highlights: item.highlights,
    };
  }
  const translated = EQUIPMENT_TRANSLATIONS_ID[item.id];
  if (!translated) {
    return {
      name: item.name,
      applicationCategory: item.applicationCategory,
      mediaSuitability: item.mediaSuitability,
      operatingEnvironment: item.operatingEnvironment,
      summary: item.summary,
      specifications: item.specifications,
      highlights: item.highlights,
    };
  }
  return {
    name: translated.name ?? item.name,
    applicationCategory: translated.applicationCategory,
    mediaSuitability: translated.mediaSuitability,
    operatingEnvironment: translated.operatingEnvironment,
    summary: translated.summary,
    specifications: translated.specifications,
    highlights: translated.highlights,
  };
}
