/**
 * CATATAN PENTING:
 * File ini BUKAN LAGI sumber data utama sejak seluruh data dipindahkan ke Database MySQL.
 * Digunakan HANYA sebagai emergency offline fallback jika server backend tidak dapat diakses.
 */

import rajaAmpat from "../assets/images/destinations/raja-ampat.jpg";
import bromo from "../assets/images/destinations/bromo.jpg";
import bali from "../assets/images/destinations/bali.jpg";
import labuanBajo from "../assets/images/destinations/labuan-bajo.jpg";
import danauToba from "../assets/images/destinations/danau-toba.jpg";
import borobudur from "../assets/images/destinations/borobudur.jpg";

export const categories = [
  "Semua",
  "Pantai",
  "Gunung",
  "Danau",
  "Pulau",
  "Sejarah"
];

export const destinations = [
  {
    id: 1,
    title: "Raja Ampat",
    location: "Papua Barat Daya",
    rating: 4.9,
    category: "Pantai",
    image: rajaAmpat,
    description: "Surga bawah laut Indonesia dengan keanekaragaman hayati laut terbaik di dunia.",
    overview: "Raja Ampat adalah gugusan kepulauan yang memiliki lebih dari 1.500 pulau kecil, betung, dan gosong karang yang mengelilingi empat pulau utama. Wilayah ini menampung 75% spesies karang keras dunia.",
    bestTime: "Oktober – April",
    budget: "Rp 8.000.000 - Rp 25.000.000",
    activities: [
      "Diving & Snorkeling di Misool",
      "Trekking Puncak Wayag & Piaynemo",
      "Birdwatching Burung Cenderawasih",
      "Jelajah Goa Keramat & Danau Ubur-ubur"
    ],
    culinary: [
      "Papeda & Ikan Kuah Kuning",
      "Udang Selingkuh",
      "Kue Lontar"
    ],
    transport: "Penerbangan ke Sorong (SOQ) ➔ Kapal Cepat ke Waisai ➔ Speedboat Lokal.",
    highlights: [
      "75% Jenis Karang Dunia",
      "Wayag Icon Pinnacle",
      "Air Laut Bening 5 Tingkat Warna"
    ]
  },
  {
    id: 2,
    title: "Gunung Bromo",
    location: "Jawa Timur",
    rating: 4.8,
    category: "Gunung",
    image: bromo,
    description: "Gunung berapi aktif dengan panorama matahari terbit yang menjadi ikon wisata Indonesia.",
    overview: "Gunung Bromo berada di dalam kawasan Taman Nasional Bromo Tengger Semeru. Terkenal dengan lautan pasir berbisik seluas 10 km² dan fenomena Golden Sunrise yang magis.",
    bestTime: "Mei – September (Musim Kemarau)",
    budget: "Rp 1.500.000 - Rp 4.000.000",
    activities: [
      "Sunrise Watching di Penanjakan 1",
      "Trekking Kawah Bromo Active Rim",
      "Jeep Tour Pasir Berbisik & Bukit Teletubbies",
      "Upacara Kasada Masyarakat Tengger"
    ],
    culinary: [
      "Nasi Goreng Rawon Bromo",
      "Bakso Malang Karapitan",
      "Wedang Ronde Tengger"
    ],
    transport: "Kereta / Penerbangan ke Surabaya/Malang ➔ Transport Darat Probolinggo/Pasuruan ➔ Jeep 4x4.",
    highlights: [
      "Golden Sunrise Penanjakan",
      "Lautan Pasir Berbisik",
      "Kawah Aktif Mempesona"
    ]
  },
  {
    id: 3,
    title: "Pulau Bali",
    location: "Bali",
    rating: 4.9,
    category: "Pulau",
    image: bali,
    description: "Pulau Dewata yang terkenal dengan budaya, pantai, dan keindahan alamnya.",
    overview: "Bali memadukan panorama pantai kelas dunia, sawah bertingkat Ubud yang asri, serta kekayaan ritus spiritual budaya Hindu yang tetap lestari dari generasi ke generasi.",
    bestTime: "April – Oktober",
    budget: "Rp 3.000.000 - Rp 15.000.000",
    activities: [
      "Sunset di Pura Uluwatu & Pertunjukan Kecak",
      "Surfing di Canggu & Uluwatu",
      "Trekking Sawah Tegallalang Ubud",
      "Diving di Nusa Penida & Manta Point"
    ],
    culinary: [
      "Ayam Betutu Gilimanuk",
      "Sate Lilit Ikan",
      "Nasi Campur Bali & Sambal Matah"
    ],
    transport: "Penerbangan langsung ke Bandara Internasional I Gusti Ngurah Rai (DPS).",
    highlights: [
      "Warisan Budaya Tri Hita Karana",
      "Spot Surf World Class",
      "Kehidupan Malam & Resort Mewah"
    ]
  },
  {
    id: 4,
    title: "Labuan Bajo",
    location: "Nusa Tenggara Timur",
    rating: 4.9,
    category: "Pantai",
    image: labuanBajo,
    description: "Gerbang menuju Taman Nasional Komodo dengan panorama laut yang memukau.",
    overview: "Labuan Bajo adalah pelabuhan pintu masuk utama menuju habitat asli kadal terbesar di bumi, Komodo. Menawarkan pengalaman menginap di kapal Phinisi (Liveaboard) mengelilingi gugusan pulau eksotis.",
    bestTime: "April – Desember",
    budget: "Rp 5.000.000 - Rp 18.000.000",
    activities: [
      "Trekking Bukit Pulau Padar",
      "Melihat Komodo di Pulau Rinca/Komodo",
      "Berenang di Pink Beach",
      "Snorkeling bersama Pari Manta di Manta Point"
    ],
    culinary: [
      "Ikan Kuah Asam Bajo",
      "Kerapu Bakar Sambal Dabu-dabu",
      "Kopi Flores Bajawa"
    ],
    transport: "Penerbangan ke Bandara Komodo (LBJ) ➔ Sewa Kapal Phinisi / Speedboat.",
    highlights: [
      "Habitat Komodo Asli",
      "Pasir Merah Muda (Pink Beach)",
      "Pengalaman Sailing Phinisi"
    ]
  },
  {
    id: 5,
    title: "Danau Toba",
    location: "Sumatera Utara",
    rating: 4.8,
    category: "Danau",
    image: danauToba,
    description: "Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.",
    overview: "Terbentuk dari letusan supervulkanik dahsyat 74.000 tahun lalu, Danau Toba memiliki panjang 100 km dan lebar 30 km. Di tengahnya berdiri Pulau Samosir yang menjadi pusat budaya Batak.",
    bestTime: "Mei – September",
    budget: "Rp 2.500.000 - Rp 7.000.000",
    activities: [
      "Keliling Pulau Samosir dengan Sepeda / Motor",
      "Mengunjungi Desa Adat Tomok & Batu Parsidangan",
      "Panorama Bukit Holbung (Bukit Teletubbies)",
      "Menikmati Air Terjun Sipiso-piso"
    ],
    culinary: [
      "Arsik Ikan Mas",
      "Mie Gomak Kuah Santan",
      "Kopi Lintong & Sidikalang"
    ],
    transport: "Penerbangan ke Bandara Silangit (DTB) / Kualanamu (KNO) Medan ➔ Bus / Travel ke Parapat.",
    highlights: [
      "Danau Supervolcano Terbesar World",
      "Kebudayaan Batak yang Otentik",
      "Lansekap Perbukitan Hijau"
    ]
  },
  {
    id: 6,
    title: "Candi Borobudur",
    location: "Jawa Tengah",
    rating: 4.9,
    category: "Sejarah",
    image: borobudur,
    description: "Candi Buddha terbesar di dunia dan salah satu Warisan Dunia UNESCO.",
    overview: "Didirikan pada abad ke-8 oleh Dinasti Syailendra, Borobudur dihiasi oleh 2.672 panel relief dan 504 patung Buddha. Monumen ini merupakan mahakarya arsitektur relief batu kuno.",
    bestTime: "Sepanjang Tahun (Pagi Hari)",
    budget: "Rp 1.000.000 - Rp 3.500.000",
    activities: [
      "Nikmati Sunrise di Punthuk Setumbu",
      "Naik ke Struktur Candi Borobudur dengan Pemandu",
      "Keliling Desa Wisata Wanurejo dengan VW Safari",
      "Membatik & Kerajinan Gerabah Karangrejo"
    ],
    culinary: [
      "Mangut Beong Borobudur",
      "Kupat Tahu Magelang",
      "Es Semanggi"
    ],
    transport: "Penerbangan / Kereta ke Yogyakarta (YIA / Lempuyangan / Tugu) ➔ Transportasi Darat 1 Jam.",
    highlights: [
      "Warisan Dunia UNESCO",
      "Candi Buddha Terbesar di Dunia",
      "Mahakarya Relief Batu Abad ke-8"
    ]
  }
];