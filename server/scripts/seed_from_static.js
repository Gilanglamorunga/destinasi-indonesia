import mysql from 'mysql2/promise';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = parseInt(process.env.DB_PORT || '3306', 10);
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbName = process.env.DB_NAME || 'indonesia_explorer';

// Static Data definitions
const destinations = [
  {
    id: 1,
    name: "Raja Ampat",
    island: "Papua",
    category: "Pantai",
    image_url: "/assets/images/destinations/raja-ampat.jpg",
    description: "Surga bawah laut Indonesia dengan keanekaragaman hayati laut terbaik di dunia.",
    overview: "Raja Ampat adalah gugusan kepulauan yang memiliki lebih dari 1.500 pulau kecil, betung, dan gosong karang yang mengelilingi empat pulau utama. Wilayah ini menampung 75% spesies karang keras dunia.",
    best_time: "Oktober – April",
    budget: "Rp 8.000.000 - Rp 25.000.000",
    ticket_price: 500000.00,
    rating_avg: 4.9,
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
    name: "Gunung Bromo",
    island: "Jawa",
    category: "Gunung",
    image_url: "/assets/images/destinations/bromo.jpg",
    description: "Gunung berapi aktif dengan panorama matahari terbit yang menjadi ikon wisata Indonesia.",
    overview: "Gunung Bromo berada di dalam kawasan Taman Nasional Bromo Tengger Semeru. Terkenal dengan lautan pasir berbisik seluas 10 km² dan fenomena Golden Sunrise yang magis.",
    best_time: "Mei – September (Musim Kemarau)",
    budget: "Rp 1.500.000 - Rp 4.000.000",
    ticket_price: 35000.00,
    rating_avg: 4.8,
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
    name: "Pulau Bali",
    island: "Bali",
    category: "Pulau",
    image_url: "/assets/images/destinations/bali.jpg",
    description: "Pulau Dewata yang terkenal dengan budaya, pantai, dan keindahan alamnya.",
    overview: "Bali memadukan panorama pantai kelas dunia, sawah bertingkat Ubud yang asri, serta kekayaan ritus spiritual budaya Hindu yang tetap lestari dari generasi ke generasi.",
    best_time: "April – Oktober",
    budget: "Rp 3.000.000 - Rp 15.000.000",
    ticket_price: 50000.00,
    rating_avg: 4.9,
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
    name: "Labuan Bajo",
    island: "Nusa Tenggara",
    category: "Pantai",
    image_url: "/assets/images/destinations/labuan-bajo.jpg",
    description: "Gerbang menuju Taman Nasional Komodo dengan panorama laut yang memukau.",
    overview: "Labuan Bajo adalah pelabuhan pintu masuk utama menuju habitat asli kadal terbesar di bumi, Komodo. Menawarkan pengalaman menginap di kapal Phinisi (Liveaboard) mengelilingi gugusan pulau eksotis.",
    best_time: "April – Desember",
    budget: "Rp 5.000.000 - Rp 18.000.000",
    ticket_price: 150000.00,
    rating_avg: 4.9,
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
    name: "Danau Toba",
    island: "Sumatera",
    category: "Danau",
    image_url: "/assets/images/destinations/danau-toba.jpg",
    description: "Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.",
    overview: "Terbentuk dari letusan supervulkanik dahsyat 74.000 tahun lalu, Danau Toba memiliki panjang 100 km dan lebar 30 km. Di tengahnya berdiri Pulau Samosir yang menjadi pusat budaya Batak.",
    best_time: "Mei – September",
    budget: "Rp 2.500.000 - Rp 7.000.000",
    ticket_price: 20000.00,
    rating_avg: 4.8,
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
    name: "Candi Borobudur",
    island: "Jawa",
    category: "Sejarah",
    image_url: "/assets/images/destinations/borobudur.jpg",
    description: "Candi Buddha terbesar di dunia dan salah satu Warisan Dunia UNESCO.",
    overview: "Didirikan pada abad ke-8 oleh Dinasti Syailendra, Borobudur dihiasi oleh 2.672 panel relief dan 504 patung Buddha. Monumen ini merupakan mahakarya arsitektur relief batu kuno.",
    best_time: "Sepanjang Tahun (Pagi Hari)",
    budget: "Rp 1.000.000 - Rp 3.500.000",
    ticket_price: 50000.00,
    rating_avg: 4.9,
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

const culinaryList = [
  {
    name: "Rendang Minang",
    origin: "Sumatera Barat",
    image_url: "/assets/images/Kuliner Khas Nusantara/rendang minang.jpg",
    rating: "4.9 ⭐",
    prep_time: "4-6 Jam",
    description: "Rendang berasal dari Minangkabau sebagai teknik pengawetan daging alami untuk bekal perjalanan jauh para perantau Minang.",
    history: "Rendang berasal dari Minangkabau sebagai teknik pengawetan daging alami untuk bekal perjalanan jauh para perantau Minang melalui proses pengkaramelan rempah santan.",
    ingredients: [
      "1 kg daging sapi segar",
      "1 liter santan kental & 1 liter santan encer",
      "Rempah: Serai, daun jeruk, daun kunyit, asam kandis",
      "Bumbu halus: Cabai merah, bawang merah, bawang putih, jahe, lengkuas, ketumbar, kunyit"
    ],
    recipe: [
      "Rebus santan bersama bumbu halus dan rempah aromatik hingga mendidih dan mengeluarkan minyak.",
      "Masukkan potongan daging sapi, aduk rata dengan api sedang.",
      "Kecilkan api setelah santan mengental menjadi kalio kecokelatan.",
      "Aduk terus secara perlahan hingga warna berubah cokelat gelap kehitaman (rendang kering berminyak)."
    ]
  },
  {
    name: "Pempek Palembang",
    origin: "Sumatera Selatan",
    image_url: "/assets/images/Kuliner Khas Nusantara/pempek palembang.jpg",
    rating: "4.8 ⭐",
    prep_time: "1.5 Jam",
    description: "Pempek khas Palembang yang gurih berbahan dasar ikan tenggiri disajikan dengan kuah cuko manis asam pedas.",
    history: "Diciptakan oleh bangsawan Tionghoa Palembang abad ke-16 yang memadukan daging ikan Sungai Musi melimpah dengan tepung tapioka dan saus Cuko pedas manis asam.",
    ingredients: [
      "500g daging ikan tenggiri giling",
      "350g tepung tapioka / sagu",
      "Air es, garam, penyedap rasa",
      "Kuah Cuko: Gula aren hitam, asam jawa, cabai rawit, bawang putih, cuka"
    ],
    recipe: [
      "Campur daging ikan giling dengan air es dan garam hingga kenyal.",
      "Tambahkan tepung tapioka perlahan hingga adonan siap dibentuk Kapal Selam atau Lenjer.",
      "Rebus pempek dalam air mendidih hingga mengapung.",
      "Goreng hingga kecokelatan lalu sajikan hangat menyiram kuah Cuko kental pedas."
    ]
  },
  {
    name: "Gudeg Jogja",
    origin: "D.I. Yogyakarta",
    image_url: "/assets/images/Kuliner Khas Nusantara/gudeg jogja.jpg",
    rating: "4.7 ⭐",
    prep_time: "3-5 Jam",
    description: "Hidangan manis gurih khas istana Yogyakarta berbahan nangka muda (gori) yang dimasak berjam-jam bersama gula jawa.",
    history: "Hidangan manis gurih khas istana Yogyakarta berbahan nangka muda (gori) yang dimasak berjam-jam bersama gula jawa dan daun jati pengubah warna kecokelatan eksotis.",
    ingredients: [
      "1 kg nangka muda potong",
      "500 ml santan kental & air kelapa",
      "Gula jawa aren asli & daun jati",
      "Pelengkap: Ayam kampung, telur bacem, krecek pedas"
    ],
    recipe: [
      "Alasi dasar kuali dengan daun jati lalu susun bumbu halus dan nangka muda.",
      "Tuangkan air kelapa, santan, dan gula jawa.",
      "Masak dengan api sangat kecil selama minimal 4 jam hingga santan meresap sempurna.",
      "Sajikan bersama sambal goreng krecek dan opor ayam."
    ]
  },
  {
    name: "Papeda & Ikan Kuah Kuning",
    origin: "Maluku & Papua",
    image_url: "/assets/images/Kuliner Khas Nusantara/papeda &ikan kuah kuning.jpg",
    rating: "4.8 ⭐",
    prep_time: "45 Menit",
    description: "Makanan pokok masyarakat pesisir Timur Indonesia dari olahan tepung sagu murni kaya serat disajikan bersama sup ikan kuah kuning.",
    history: "Makanan pokok masyarakat pesisir Timur Indonesia dari olahan tepung sagu murni kaya serat yang disajikan bersama sup ikan kuah kuning beraroma kemangi segar.",
    ingredients: [
      "250g tepung sagu murni",
      "Air panas mendidih",
      "500g ikan tongkol / kuwe",
      "Bumbu kuah: Kunyit, serai, daun jeruk, kemangi, perasan jeruk nipis"
    ],
    recipe: [
      "Seduh tepung sagu cair dengan air mendidih sambil diaduk cepat hingga menjadi gel bening kenyal.",
      "Tumis bumbu halus kuah kuning, masukkan air dan potongan ikan segar.",
      "Tambahkan kemangi dan perasan jeruk nipis di akhir rebusan.",
      "Gulung Papeda menggunakan gata-gata kayu lalu siram kuah kuning hangat."
    ]
  },
  {
    name: "Coto Makassar",
    origin: "Sulawesi Selatan",
    image_url: "/assets/images/Kuliner Khas Nusantara/coto makasar.jpg",
    rating: "4.8 ⭐",
    prep_time: "2 Jam",
    description: "Soto daging khas Makassar berkaldu gurih air cucian beras dengan paduan 40 rempah tradisional.",
    history: "Soto daging khas Makassar yang telah ada sejak era Kerajaan Gowa abad ke-16 dengan kuah berkaldu air cucian beras dan 40 jenis rempah (Rempah Rapa).",
    ingredients: [
      "500g daging sapi & jeroan",
      "Air cucian beras putih (tajin)",
      "Kacang tanah sangrai giling halus",
      "Bumbu Rapa: Ketumbar, jinten, serai, lengkuas, kayu manis, pala"
    ],
    recipe: [
      "Rebus daging sapi dalam air tajin beras hingga empuk.",
      "Masukkan tumisan bumbu Rempah Rapa dan gilingan kacang tanah.",
      "Didihkan hingga kuah mengental dan kaya aroma gurih.",
      "Sajikan dalam mangkuk tanah liat bersama ketupat daun kelapa."
    ]
  },
  {
    name: "Sate Maranggi",
    origin: "Purwakarta, Jawa Barat",
    image_url: "/assets/images/Kuliner Khas Nusantara/sate maranggi.jpg",
    rating: "4.9 ⭐",
    prep_time: "1 Jam",
    description: "Sate khas Sunda kaya marinasi rempah ketumbar manis gurih yang dibakar tanpa bumbu kacang tambahan.",
    history: "Sate khas Sunda kaya marinasi rempah ketumbar manis gurih yang dibakar tanpa bumbu kacang tambahan dan disajikan bersama sambal tomat segar.",
    ingredients: [
      "500g daging sapi/kambing empuk",
      "Marinasi: Ketumbar, gula merah, asam jawa, bawang putih, kecap manis",
      "Sambal tomat: Tomat segar potong dadu, cabai rawit, perasan jeruk limau"
    ],
    recipe: [
      "Potong daging dadu lalu marinasi dengan bumbu halus ketumbar gula jawa selama 30 menit.",
      "Tusuk daging pada bilah bambu.",
      "Bakar di atas arang batok kelapa sambil diolesi sisa sisa marinasi.",
      "Sajikan dengan ketan bakar / nasi hangat dan racikan sambal tomat limau."
    ]
  }
];

const biodiversityList = [
  // Mamalia
  {
    name: "Harimau Sumatera",
    latin_name: "Panthera tigris sumatrae",
    type: "fauna",
    category_id: "mamalia",
    habitat: "Hutan Hujan Sumatera",
    conservation_status: "Kritis / Critically Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/harimau sumatra.jpg",
    description: "Subspesies harimau terakhir di Indonesia dengan loreng terapat dan selaput antar jari kaki untuk berenang.",
    fact: "Subspesies harimau terakhir di Indonesia dengan loreng terapat dan selaput antar jari kaki untuk berenang.",
    icon: "🐅"
  },
  {
    name: "Orangutan Kalimantan",
    latin_name: "Pongo pygmaeus",
    type: "fauna",
    category_id: "mamalia",
    habitat: "Hutan Tropis Kalimantan & Sumatera",
    conservation_status: "Kritis / Critically Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/orang utan kalimantan.jpg",
    description: "Mamalia arboreal terbesar di dunia yang memiliki kemiripan DNA hingga 97% dengan manusia.",
    fact: "Mamalia arboreal terbesar di dunia yang memiliki kemiripan DNA hingga 97% dengan manusia.",
    icon: "🦧"
  },
  {
    name: "Badak Jawa",
    latin_name: "Rhinoceros sondaicus",
    type: "fauna",
    category_id: "mamalia",
    habitat: "Taman Nasional Ujung Kulon, Banten",
    conservation_status: "Sangat Kritis / Near Extinction",
    image_url: "/assets/images/Biodiversitas Nusantara/badak jawa.jpg",
    description: "Salah satu mamalia terlangka di dunia dengan cula tunggal dan jumlah populasi tersisa kurang dari 80 ekor.",
    fact: "Salah satu mamalia terlangka di dunia dengan cula tunggal dan jumlah populasi tersisa kurang dari 80 ekor.",
    icon: "🦏"
  },
  {
    name: "Gajah Sumatera",
    latin_name: "Elephas maximus sumatranus",
    type: "fauna",
    category_id: "mamalia",
    habitat: "Hutan Dataran Rendah Sumatera",
    conservation_status: "Kritis / Critically Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/gajah sumatra.jpg",
    description: "Subspesies gajah asia terkecil dengan populasi terus menurun akibat deforestasi dan konflik manusia.",
    fact: "Subspesies gajah asia terkecil dengan populasi terus menurun akibat deforestasi dan konflik manusia.",
    icon: "🐘"
  },
  // Reptil
  {
    name: "Komodo",
    latin_name: "Varanus komodoensis",
    type: "fauna",
    category_id: "reptil",
    habitat: "Nusa Tenggara Timur (Taman Nasional Komodo)",
    conservation_status: "Rentan / Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/komodo.jpg",
    description: "Spesies kadal terbesar di bumi yang dapat tumbuh hingga panjang 3 meter dan berat melebihi 70 kg.",
    fact: "Spesies kadal terbesar di bumi yang dapat tumbuh hingga panjang 3 meter dan berat melebihi 70 kg.",
    icon: "🦎"
  },
  {
    name: "Buaya Muara",
    latin_name: "Crocodylus porosus",
    type: "fauna",
    category_id: "reptil",
    habitat: "Perairan Payau & Muara di Seluruh Nusantara",
    conservation_status: "Rentan / Vulnerable",
    image_url: "/assets/images/Biodiversitas Nusantara/buaya muara.jpg",
    description: "Reptil terbesar di dunia yang masih hidup, dapat mencapai panjang 7 meter dan ditemukan di perairan Indonesia.",
    fact: "Reptil terbesar di dunia yang masih hidup, dapat mencapai panjang 7 meter dan ditemukan di perairan Indonesia.",
    icon: "🐊"
  },
  {
    name: "Penyu Hijau",
    latin_name: "Chelonia mydas",
    type: "fauna",
    category_id: "reptil",
    habitat: "Perairan Tropis Indonesia (Bali, Wakatobi, Raja Ampat)",
    conservation_status: "Terancam / Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/penyu hijau.jpg",
    description: "Salah satu dari 6 spesies penyu di Indonesia yang bermigrasi ribuan kilometer untuk bertelur di pantai yang sama.",
    fact: "Salah satu dari 6 spesies penyu di Indonesia yang bermigrasi ribuan kilometer untuk bertelur di pantai yang sama.",
    icon: "🐢"
  },
  // Burung
  {
    name: "Cendrawasih / Bird of Paradise",
    latin_name: "Paradisaea apoda",
    type: "fauna",
    category_id: "burung",
    habitat: "Hutan Hujan Papua & Maluku",
    conservation_status: "Dilindungi",
    image_url: "/assets/images/Biodiversitas Nusantara/cendrawasih.jpg",
    description: "Dijuluki 'Burung Surga' karena keindahan bulu tarian jantan yang memukau saat ritual menarik pasangan.",
    fact: "Dijuluki 'Burung Surga' karena keindahan bulu tarian jantan yang memukau saat ritual menarik pasangan.",
    icon: "🦜"
  },
  {
    name: "Jalak Bali",
    latin_name: "Leucopsar rothschildi",
    type: "fauna",
    category_id: "burung",
    habitat: "Taman Nasional Bali Barat",
    conservation_status: "Kritis / Critically Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/jalak bali.jpg",
    description: "Burung endemik Bali dengan bulu putih bersih dan ciri khas gelambir biru di sekitar mata yang nyaris punah.",
    fact: "Burung endemik Bali dengan bulu putih bersih dan ciri khas gelambir biru di sekitar mata yang nyaris punah.",
    icon: "🐦"
  },
  {
    name: "Elang Jawa",
    latin_name: "Nisaetus bartelsi",
    type: "fauna",
    category_id: "burung",
    habitat: "Hutan Hujan Tropis Jawa",
    conservation_status: "Terancam / Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/elang jawa.jpg",
    description: "Maskot satwa langka Indonesia (Garuda) yang menjadi simbol negara dengan populasi kurang dari 300 pasang.",
    fact: "Maskot satwa langka Indonesia (Garuda) yang menjadi simbol negara dengan populasi kurang dari 300 pasang.",
    icon: "🦅"
  },
  // Laut
  {
    name: "Hiu Paus",
    latin_name: "Rhincodon typus",
    type: "fauna",
    category_id: "laut",
    habitat: "Perairan Hangat Indonesia (Teluk Cenderawasih, Botubarani)",
    conservation_status: "Terancam / Endangered",
    image_url: "/assets/images/Biodiversitas Nusantara/hiu paus.jpg",
    description: "Ikan terbesar di dunia dengan panjang hingga 18 meter namun hanya memakan plankton dan udang-udangan kecil.",
    fact: "Ikan terbesar di dunia dengan panjang hingga 18 meter namun hanya memakan plankton dan udang-udangan kecil.",
    icon: "🦈"
  },
  {
    name: "Dugong / Kambing Laut",
    latin_name: "Dugong dugon",
    type: "fauna",
    category_id: "laut",
    habitat: "Padang Lamun Indonesia Timur",
    conservation_status: "Rentan / Vulnerable",
    image_url: "/assets/images/Biodiversitas Nusantara/dugong.jpg",
    description: "Mamalia laut herbivora yang menjadi inspirasi legenda putri duyung dan kini populasinya semakin langka.",
    fact: "Mamalia laut herbivora yang menjadi inspirasi legenda putri duyung dan kini populasinya semakin langka.",
    icon: "🐋"
  },
  {
    name: "Manta Ray / Pari Manta",
    latin_name: "Manta birostris",
    type: "fauna",
    category_id: "laut",
    habitat: "Perairan Raja Ampat, Komodo, Nusa Penida",
    conservation_status: "Rentan / Vulnerable",
    image_url: "/assets/images/Biodiversitas Nusantara/manta pay.jpg",
    description: "Ikan pari terbesar dengan lebar hingga 7 meter yang dapat melompat sempurna ke udara dari permukaan laut.",
    fact: "Ikan pari terbesar dengan lebar hingga 7 meter yang dapat melompat sempurna ke udara dari permukaan laut.",
    icon: "🐟"
  }
];

const culturesList = [
  // culture.js
  { name: "Batik", type: "Batik", origin: "Yogyakarta", description: "Warisan budaya tak benda UNESCO yang menjadi identitas bangsa Indonesia.", image_url: "/assets/images/cultures/batik.jpg" },
  { name: "Wayang Kulit", type: "Seni Pertunjukan", origin: "Jawa Tengah", description: "Seni pertunjukan tradisional yang mengandung nilai moral dan filosofi.", image_url: "/assets/images/cultures/wayang.jpg" },
  { name: "Tari Kecak", type: "Tarian", origin: "Bali", description: "Tarian khas Bali yang terkenal dengan irama 'cak' dari para penarinya.", image_url: "/assets/images/cultures/tari-kecak.jpg" },
  { name: "Rumah Gadang", type: "Rumah Adat", origin: "Sumatera Barat", description: "Rumah adat Minangkabau dengan atap menyerupai tanduk kerbau.", image_url: "/assets/images/cultures/rumah-gadang.jpg" },
  { name: "Perahu Pinisi", type: "Kriya", origin: "Sulawesi Selatan", description: "Kapal layar tradisional kebanggaan masyarakat Bugis-Makassar.", image_url: "/assets/images/cultures/pinisi.jpg" },
  { name: "Angklung", type: "Alat Musik", origin: "Jawa Barat", description: "Alat musik bambu khas Sunda yang diakui UNESCO.", image_url: "/assets/images/cultures/angklung.jpg" },
  { name: "Tongkonan", type: "Rumah Adat", origin: "Tana Toraja", description: "Rumah adat Toraja dengan arsitektur unik dan penuh makna budaya.", image_url: "/assets/images/cultures/tongkonan.jpg" },
  { name: "Tenun Ikat", type: "Pakaian Adat", origin: "Nusa Tenggara Timur", description: "Kain tradisional dengan motif khas yang dibuat secara turun-temurun.", image_url: "/assets/images/cultures/tenun-ikat.jpg" },
  
  // culturalItems.js
  { name: "Rumah Honai", type: "Rumah Adat", origin: "Papua", description: "Rumah berarsitektur kerucut dari jerami dan kayu tanpa jendela untuk menahan dinginnya iklim pegunungan Papua.", image_url: "/assets/images/Warisan Budaya Nusantara/rumah adat/rumah honai.jpg" },
  { name: "Rumah Joglo", type: "Rumah Adat", origin: "Jawa Tengah & DIY", description: "Arsitektur beratap tajug bersoko guru 4 pilar utama yang sarat akan makna filosofi spiritual Jawa.", image_url: "/assets/images/Warisan Budaya Nusantara/rumah adat/rumah joglo.jpg" },
  { name: "Tari Saman", type: "Tarian", origin: "Aceh", description: "Tari Tepuk Tangan Nyanyian Tanpa Alat Musik Warisan Budaya Takbenda UNESCO yang membutuhkan kecepatan dan ketepatan tempo.", image_url: "/assets/images/Warisan Budaya Nusantara/tarian tradisional/tari saman.jpg" },
  { name: "Tari Reog Ponorogo", type: "Tarian", origin: "Jawa Timur", description: "Tarian spektakuler penari Singo Barong yang mengangkut topeng dadak merak seberat 50 kg hanya dengan kekuatan gigitan gigi.", image_url: "/assets/images/Warisan Budaya Nusantara/tarian tradisional/Tari Reog Ponorogo.jpg" },
  { name: "Tari Piring", type: "Tarian", origin: "Sumatera Barat", description: "Tarian cepat memutar piring porselen di telapak tangan tanpa terjatuh diiringi irama talempong yang energik.", image_url: "/assets/images/Warisan Budaya Nusantara/tarian tradisional/tari piring.jpg" },
  { name: "Batik Indonesia", type: "Pakaian Adat", origin: "Jawa & Seluruh Nusantara", description: "Teknik rintang warna malam warisan UNESCO dengan ribuan motif khas melambangkan doa dan filosofi hidup.", image_url: "/assets/images/Warisan Budaya Nusantara/pakaian adat/batik indonesia.png" },
  { name: "Kain Ulos", type: "Pakaian Adat", origin: "Sumatera Utara", description: "Kain tenun sakral Batak penyimbol hangat spiritualitas, perlindungan, dan jalinan kasih kekeluargaan.", image_url: "/assets/images/Warisan Budaya Nusantara/pakaian adat/Kain Ulos.png" },
  { name: "Kain Songket", type: "Pakaian Adat", origin: "Palembang & Minangkabau", description: "Tenunan mewah bertabur benang emas dan perak yang dahulunya dikenakan oleh kaum bangsawan kerajaan.", image_url: "/assets/images/Warisan Budaya Nusantara/pakaian adat/kain songket.png" },
  { name: "Keris", type: "Senjata Tradisional", origin: "Jawa & Nusantara", description: "Senjata tikam berlekuk berpamor indah yang diakui UNESCO sebagai karya agung warisan kemanusiaan.", image_url: "/assets/images/Warisan Budaya Nusantara/senjata tradisioanal/keris.png" },
  { name: "Rencong", type: "Senjata Tradisional", origin: "Aceh", description: "Senjata tradisional melengkung menyerupai kalimat Bismillah yang melambangkan keberanian pejuang Aceh.", image_url: "/assets/images/Warisan Budaya Nusantara/senjata tradisioanal/rencong.png" },
  { name: "Kujang", type: "Senjata Tradisional", origin: "Jawa Barat (Sunda)", description: "Senjata pusaka berukir naga/macan simbol spiritualitas dan perlindungan masyarakat Parahyangan.", image_url: "/assets/images/Warisan Budaya Nusantara/senjata tradisioanal/kujang.png" },
  { name: "Mandau", type: "Senjata Tradisional", origin: "Kalimantan (Dayak)", description: "Pedang kehormatan ukiran khas suku Dayak yang dilapisi hiasan bulu burung enggang.", image_url: "/assets/images/Warisan Budaya Nusantara/senjata tradisioanal/mandau.png" },
  { name: "Gamelan", type: "Alat Musik", origin: "Jawa & Bali", description: "Ensembel musik perunggu Gong, Bonang, Saron yang menghadirkan harmoni mistis khas istana Nusantara.", image_url: "/assets/images/Warisan Budaya Nusantara/alat musik/gamelan.png" },
  { name: "Sasando", type: "Alat Musik", origin: "Pulau Rote, NTT", description: "Alat musik petik unik berbentuk wadah daun lontar melingkar dengan senar bersuara merdu bagai harpa.", image_url: "/assets/images/Warisan Budaya Nusantara/alat musik/sasando.png" },
  { name: "Kolintang", type: "Alat Musik", origin: "Minahasa, Sulawesi Utara", description: "Alat musik pukul bilah kayu lokal ringan bersuara nyaring dan melodius.", image_url: "/assets/images/Warisan Budaya Nusantara/alat musik/kolintang.png" },
  { name: "Bahasa Jawa", type: "Bahasa Daerah", origin: "Jawa Tengah, DIY, Jatim", description: "Bahasa daerah terbesar dengan 80+ juta penutur dan tingkatan tutur Ngoko hingga Krama Inggil.", image_url: "/assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa jawa.png" },
  { name: "Bahasa Sunda", type: "Bahasa Daerah", origin: "Jawa Barat & Banten", description: "Bahasa bernada lembut bersyair indah penutur terbanyak kedua di Indonesia.", image_url: "/assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa sunda.png" },
  { name: "Bahasa Batak", type: "Bahasa Daerah", origin: "Sumatera Utara", description: "Ragam rumpun bahasa dialek Karo, Toba, Mandailing dengan aksara Tulisan Surat Batak.", image_url: "/assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa batak.png" },
  // { name: "Bahasa Minangkabau", type: "Bahasa Daerah", origin: "Sumatera Barat", description: "Bahasa dengan keanekaragaman pepatah kiasan dan kemiripan kosakata melayu Nusantara.", image_url: "/assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa minangkabau.png" }
];

const festivalsList = [
  { month: "Januari", name: "Festival Grebeg Sudiro", location: "Solo, Jawa Tengah", description: "Akulturasi tradisi Imlek & budaya Jawa dengan pembagian gunungan kue keranjang." },
  { month: "Februari", name: "Festival Cap Go Meh & Tatung", location: "Singkawang, Kalimantan Barat", description: "Parade ribuan Tatung berkekuatan supranatural terbesar di dunia." },
  { month: "Maret", name: "Upacara Melasti & Nyepi", location: "Bali", description: "Penyucian sarana persembahyangan di laut disusul penyepian agung se-pulau Dewata." },
  { month: "April", name: "Festival Semarak Paskah & Semana Santa", location: "Larantuka, NTT", description: "Prosesi sakral bahari dan darat pengarungan patung Tuan Ma berusia ratusan tahun." },
  { month: "Mei", name: "Waisak Borobudur", location: "Magelang, Jawa Tengah", description: "Puncak perayaan Waisak dunia dengan pelepasan ribuan lampion harapan di pelataran Candi Borobudur." },
  { month: "Juni", name: "Festival Danau Toba", location: "Sumatera Utara", description: "Pesta budaya pesta rakyat, lomba solu bolon (perahu naga), dan pertunjukan seni Batak." },
  { month: "Juli", name: "Yadnya Kasada Bromo", location: "Gunung Bromo, Jawa Timur", description: "Ritual pelemparan hasil bumi ke kawah Bromo oleh suku Tengger sebagai wujud syukur." },
  { month: "Agustus", name: "Jember Fashion Carnaval (JFC)", location: "Jember, Jawa Timur", description: "Karnaval busana jalanan terpanjang di dunia berskala internasional." },
  { month: "September", name: "Festival Lembah Baliem", location: "Wamena, Papua", description: "Atraksi simulasi perang antarsuku dan tari tradisional spektakuler suku Dani." },
  { month: "Oktober", name: "Festival Kaltim & Erau Cultural", location: "Tenggarong, Kaltim", description: "Tradisi kerajaan Kutai Kartanegara dengan pelarungan naga emas di Sungai Mahakam." },
  { month: "November", name: "Festival Musik Tradisional Nusantara", location: "Yogyakarta", description: "Pertemuan maestro musik gamelan, sasando, kolintang dari seluruh penjuru negeri." },
  { month: "Desember", name: "Festival Bunaken & Bahari", location: "Manado, Sulawesi Utara", description: "Pesta wisata laut, diving rally, dan parade perahu hias pesisir Bunaken." }
];

const timelineList = [
  { year: "700", title: "Kerajaan Sriwijaya", description: "Sriwijaya merupakan kerajaan maritim terbesar di Asia Tenggara. Kerajaan ini menguasai jalur perdagangan internasional dan menjadi pusat pembelajaran agama Buddha.", image_url: "/assets/images/timeline/sriwijaya.jpg" },
  { year: "1293", title: "Berdirinya Majapahit", description: "Kerajaan Majapahit didirikan oleh Raden Wijaya dan berkembang menjadi salah satu kerajaan terbesar di Nusantara dengan wilayah kekuasaan yang sangat luas.", image_url: "/assets/images/timeline/majapahit.jpg" },
  { year: "1602", title: "VOC Datang ke Nusantara", description: "Belanda mendirikan Vereenigde Oostindische Compagnie (VOC) untuk menguasai perdagangan rempah-rempah di Nusantara.", image_url: "/assets/images/timeline/voc.jpg" },
  { year: "1945", title: "Kemerdekaan Indonesia", description: "Pada tanggal 17 Agustus 1945, Ir. Soekarno dan Drs. Mohammad Hatta memproklamasikan kemerdekaan Republik Indonesia.", image_url: "/assets/images/timeline/proklamasi.jpg" },
  { year: "1998", title: "Era Reformasi", description: "Reformasi menjadi titik awal perubahan besar dalam sistem politik Indonesia menuju demokrasi yang lebih terbuka.", image_url: "/assets/images/timeline/reformasi.jpg" },
  { year: "2026", title: "Indonesia Menuju Masa Depan", description: "Indonesia terus berkembang melalui transformasi digital, pembangunan Ibu Kota Nusantara (IKN), serta penguatan ekonomi kreatif dan teknologi.", image_url: "/assets/images/timeline/nusantara.jpg" }
];

const provincesList = [
  { name: "Aceh", capital: "Banda Aceh", region: "Sumatera", island: "Sumatera", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/aceh.png", area_sqkm: 57956, population: 5400000, spots: ["Masjid Raya Baiturrahman", "Museum Tsunami", "Pulau Weh"], culinary: ["Mie Aceh", "Ayam Tangkap"], description: "Serambi Mekkah dengan kekayaan sejarah, pantai eksotis di Pulau Weh, dan kopi kebanggaan Nusantara." },
  { name: "Sumatera Utara", capital: "Medan", region: "Sumatera", island: "Sumatera", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/sumatra utara.png", area_sqkm: 72981, population: 15100000, spots: ["Danau Toba", "Pulau Samosir", "Tangkahan"], culinary: ["Babi Panggang Karo", "Bika Ambon", "Soto Medan"], description: "Rumah bagi Danau Toba, danau vulkanik terbesar di dunia, serta budaya Batak yang agung." },
  { name: "Sumatera Barat", capital: "Padang", region: "Sumatera", island: "Sumatera", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/sumatra barat.png", area_sqkm: 42012, population: 5600000, spots: ["Jam Gadang", "Ngarai Sianok", "Lembah Harau"], culinary: ["Rendang", "Sate Padang", "Dendeng Balado"], description: "Negeri Minangkabau dengan arsitektur Rumah Gadang nan elok dan kelezatan hidangan legendaris dunia." },
  { name: "DKI Jakarta", capital: "Jakarta", region: "Jawa", island: "Jawa", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/dki jakarta.png", area_sqkm: 661, population: 10600000, spots: ["Monas", "Kota Tua", "Kepulauan Seribu"], culinary: ["Kerak Telor", "Soto Betawi", "Gado-Gado"], description: "Metropolis megah yang memadukan sejarah panjang Batavia dan denyut modernitas bangsa." },
  { name: "Jawa Barat", capital: "Bandung", region: "Jawa", island: "Jawa", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/jawa barat.png", area_sqkm: 35377, population: 49900000, spots: ["Kawah Putih", "Gedung Sate", "Tangkuban Perahu"], culinary: ["Batagor", "Peuyeum", "Soto Bandung"], description: "Bumi Parahyangan bersuasana sejuk dengan deretan pegunungan, perkebunan teh, dan seni Sunda." },
  { name: "Jawa Tengah", capital: "Semarang", region: "Jawa", island: "Jawa", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/jawa tengah.png", area_sqkm: 32801, population: 37300000, spots: ["Candi Borobudur", "Dieng Plateau", "Lawang Sewu"], culinary: ["Lumpia Semarang", "Nasi Gandul", "Tahu Gimbal"], description: "Pusat peradaban warisan dunia, kebudayaan Jawa yang adiluhung, serta keelokan dataran tinggi." },
  { name: "D.I. Yogyakarta", capital: "Yogyakarta", region: "Jawa", island: "Jawa", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/d.i yogyakarata.png", area_sqkm: 3185, population: 3700000, spots: ["Candi Prambanan", "Keraton Jogja", "Jalan Malioboro"], culinary: ["Gudeg", "Bakpia", "Nasi Kucing"], description: "Kota Istimewa nan hangat, jiwa seni Indonesia, dan penjaga marwah budaya Kesultanan Yogyakarta." },
  { name: "Jawa Timur", capital: "Surabaya", region: "Jawa", island: "Jawa", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/jawa timur.png", area_sqkm: 47800, population: 41100000, spots: ["Gunung Bromo", "Kawah Ijen", "Taman Nasional Baluran"], culinary: ["Rawon", "Rujak Cingur", "Soto Lamongan"], description: "Lanskap dramatis berapi, savana memukau, serta spirit keberanian Kota Pahlawan." },
  { name: "Bali", capital: "Denpasar", region: "Bali & Nusa Tenggara", island: "Bali", image_url: "/assets/images/Eksplorasi Provinsi Nusantara/denpasar.png", area_sqkm: 5780, population: 4300000, spots: ["Pura Tanah Lot", "Ubud Rice Terraces", "Uluwatu"], culinary: ["Ayam Betutu", "Babi Guling", "Lawar"], description: "Pulau Dewata yang termasyhur secara global akan harmoni alam, pura spiritual, dan pantai magis." },
  { name: "Nusa Tenggara Barat", capital: "Mataram", region: "Bali & Nusa Tenggara", island: "Nusa Tenggara", image_url: "/assets/images/destinations/labuan-bajo.jpg", area_sqkm: 18579, population: 5500000, spots: ["Gunung Rinjani", "Gili Trawangan", "Mandalika"], culinary: ["Ayam Taliwang", "Plecing Kangkung"], description: "Surga pulau-pulau kecil (Gili), kemegahan Gunung Rinjani, serta budaya Sasak yang autentik." },
  { name: "Nusa Tenggara Timur", capital: "Kupang", region: "Bali & Nusa Tenggara", island: "Nusa Tenggara", image_url: "/assets/images/gallery/pulau-komodo.jpg", area_sqkm: 48718, population: 5400000, spots: ["Taman Nasional Komodo", "Danau Kelimutu", "Pulau Padar"], culinary: ["Se'i Sapi", "Catemak Jagung"], description: "Habitat purba Komodo, keajaiban tiga warna Kelimutu, dan pantai pasir merah muda nan memikat." },
  { name: "Kalimantan Barat", capital: "Pontianak", region: "Kalimantan", island: "Kalimantan", image_url: "/assets/images/destinations/derawan.jpg", area_sqkm: 147307, population: 5500000, spots: ["Tugu Khatulistiwa", "Taman Nasional Betung Kerihun", "Singkawang"], culinary: ["Bubur Pedas", "Cho Pan"], description: "Kota Khatulistiwa di garis 0 derajat, jalur sungai terpanjang Kapuas, dan tradisi unik Dayak-Tionghoa." },
  { name: "Kalimantan Timur", capital: "Samarinda", region: "Kalimantan", island: "Kalimantan", image_url: "/assets/images/peta Interaktif Nusantara/pulau kalimantan.jpg", area_sqkm: 129066, population: 3800000, spots: ["Kepulauan Derawan", "Danau Kakaban", "IKN Nusantara"], culinary: ["Nasi Kuning Banjar", "Soto Banjar"], description: "Gerbang Ibu Kota Nusantara Baru dan surga ubur-ubur tidak menyengat di Pulau Kakaban." },
  { name: "Sulawesi Selatan", capital: "Makassar", region: "Sulawesi", island: "Sulawesi", image_url: "/assets/images/cultures/tongkonan.jpg", area_sqkm: 46717, population: 9100000, spots: ["Toraja Land", "Pantai Losari", "Tanjung Bira"], culinary: ["Coto Makassar", "Konro", "Es Pisang Ijo"], description: "Pelaut tangguh Bugis-Makassar, arsitektur panggung Tongkonan Toraja, dan tradisi pemakaman unik." },
  { name: "Sulawesi Tengah", capital: "Palu", region: "Sulawesi", island: "Sulawesi", image_url: "/assets/images/peta Interaktif Nusantara/pulau sulawesi.jpg", area_sqkm: 61841, population: 3000000, spots: ["Kepulauan Togean", "Lembah Bada", "Danau Poso"], culinary: ["Kaledo", "Utan Dada"], description: "Kepulauan Togean tersembunyi dengan karang perawan dan patung megalitik purba di Lembah Bada." },
  { name: "Maluku", capital: "Ambon", region: "Maluku", island: "Maluku", image_url: "/assets/images/gallery/pantai-ora.jpg", area_sqkm: 46914, population: 1900000, spots: ["Kepulauan Banda", "Pantai Ora", "Benteng Belgica"], culinary: ["Papeda", "Ikan Kuah Kuning"], description: "Kepulauan Rempah sejarah dunia tempat cengkeh & pala memicu era penjelajahan samudra." },
  { name: "Papua Barat", capital: "Manokwari", region: "Papua", island: "Papua", image_url: "/assets/images/destinations/raja-ampat.jpg", area_sqkm: 64125, population: 1100000, spots: ["Raja Ampat", "Teluk Triton", "Pegunungan Arfak"], culinary: ["Papeda", "Udang Selingkuh"], description: "Mahakarya bahari dunia di Raja Ampat dengan ribuan pulau karst dan keanekaragaman hayati tertinggi." },
  { name: "Papua", capital: "Jayapura", region: "Papua", island: "Papua", image_url: "/assets/images/peta Interaktif Nusantara/pulau papua.jpg", area_sqkm: 81049, population: 1000000, spots: ["Danau Sentani", "Puncak Jaya / Carstensz", "Taman Nasional Lorentz"], culinary: ["Sagu Sep", "Ikan Bakar Manokwari"], description: "Atap Nusantara dengan gletser abadi Puncak Jaya dan hutan hujan tropis terluas di Asia Pasifik." }
];

async function seedAll() {
  console.log('--- Starting Full Static Migration to MySQL Database ---');
  let connection;
  try {
    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
      database: dbName
    });

    console.log(`Connected to database ${dbName}`);

    // 1. Seed / Update Destinations
    console.log('\n[1/6] Seeding Destinations...');
    for (const d of destinations) {
      await connection.query(`
        INSERT INTO destinations (
          name, island, category, description, overview, best_time, budget, ticket_price, rating_avg,
          activities, culinary, transport, highlights, image_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          island=VALUES(island), category=VALUES(category), description=VALUES(description),
          overview=VALUES(overview), best_time=VALUES(best_time), budget=VALUES(budget),
          ticket_price=VALUES(ticket_price), rating_avg=VALUES(rating_avg),
          activities=VALUES(activities), culinary=VALUES(culinary), transport=VALUES(transport),
          highlights=VALUES(highlights), image_url=VALUES(image_url)
      `, [
        d.name, d.island, d.category, d.description, d.overview, d.best_time, d.budget, d.ticket_price, d.rating_avg,
        JSON.stringify(d.activities), JSON.stringify(d.culinary), d.transport, JSON.stringify(d.highlights), d.image_url
      ]);
    }
    const [destRows] = await connection.query('SELECT COUNT(*) as count FROM destinations');
    console.log(`Destinations count in DB: ${destRows[0].count} (Expected >= ${destinations.length})`);

    // 2. Seed / Update Culinary
    console.log('\n[2/6] Seeding Culinary...');
    for (const c of culinaryList) {
      await connection.query(`
        INSERT INTO culinary (
          name, origin, image_url, rating, prep_time, description, history, ingredients, recipe
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          origin=VALUES(origin), image_url=VALUES(image_url), rating=VALUES(rating),
          prep_time=VALUES(prep_time), description=VALUES(description), history=VALUES(history),
          ingredients=VALUES(ingredients), recipe=VALUES(recipe)
      `, [
        c.name, c.origin, c.image_url, c.rating, c.prep_time, c.description, c.history,
        JSON.stringify(c.ingredients), JSON.stringify(c.recipe)
      ]);
    }
    const [culRows] = await connection.query('SELECT COUNT(*) as count FROM culinary');
    console.log(`Culinary count in DB: ${culRows[0].count} (Expected >= ${culinaryList.length})`);

    // 3. Seed / Update Biodiversity
    console.log('\n[3/6] Seeding Biodiversity...');
    for (const b of biodiversityList) {
      await connection.query(`
        INSERT INTO biodiversity (
          name, latin_name, type, category_id, habitat, conservation_status, image_url, description, fact, icon
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          latin_name=VALUES(latin_name), type=VALUES(type), category_id=VALUES(category_id),
          habitat=VALUES(habitat), conservation_status=VALUES(conservation_status), image_url=VALUES(image_url),
          description=VALUES(description), fact=VALUES(fact), icon=VALUES(icon)
      `, [
        b.name, b.latin_name, b.type, b.category_id, b.habitat, b.conservation_status, b.image_url,
        b.description, b.fact, b.icon
      ]);
    }
    const [bioRows] = await connection.query('SELECT COUNT(*) as count FROM biodiversity');
    console.log(`Biodiversity count in DB: ${bioRows[0].count} (Expected >= ${biodiversityList.length})`);

    // 4. Seed / Update Cultures
    console.log('\n[4/6] Seeding Cultures...');
    for (const item of culturesList) {
      await connection.query(`
        INSERT INTO cultures (name, type, origin, description, image_url)
        VALUES (?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          type=VALUES(type), origin=VALUES(origin), description=VALUES(description), image_url=VALUES(image_url)
      `, [item.name, item.type, item.origin, item.description, item.image_url]);
    }
    const [culCultureRows] = await connection.query('SELECT COUNT(*) as count FROM cultures');
    console.log(`Cultures count in DB: ${culCultureRows[0].count} (Expected >= ${culturesList.length})`);

    // 5. Seed / Update Festivals
    console.log('\n[5/6] Seeding Festivals...');
    for (const f of festivalsList) {
      await connection.query(`
        INSERT INTO festivals (name, month, location, description)
        VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          month=VALUES(month), location=VALUES(location), description=VALUES(description)
      `, [f.name, f.month, f.location, f.description]);
    }
    const [festRows] = await connection.query('SELECT COUNT(*) as count FROM festivals');
    console.log(`Festivals count in DB: ${festRows[0].count} (Expected >= ${festivalsList.length})`);

    // 6. Seed / Update Timeline & Provinces
    console.log('\n[6/6] Seeding Timeline & Provinces...');
    for (const t of timelineList) {
      await connection.query(`
        INSERT INTO timeline (year, title, description, image_url)
        VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          title=VALUES(title), description=VALUES(description), image_url=VALUES(image_url)
      `, [t.year, t.title, t.description, t.image_url]);
    }

    for (const p of provincesList) {
      await connection.query(`
        INSERT INTO provinces (name, capital, region, island, area_sqkm, population, spots, culinary, description, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          capital=VALUES(capital), region=VALUES(region), island=VALUES(island), area_sqkm=VALUES(area_sqkm),
          population=VALUES(population), spots=VALUES(spots), culinary=VALUES(culinary), description=VALUES(description), image_url=VALUES(image_url)
      `, [
        p.name, p.capital, p.region, p.island, p.area_sqkm, p.population,
        JSON.stringify(p.spots), JSON.stringify(p.culinary), p.description, p.image_url
      ]);
    }

    const [tRows] = await connection.query('SELECT COUNT(*) as count FROM timeline');
    const [pRows] = await connection.query('SELECT COUNT(*) as count FROM provinces');
    console.log(`Timeline count in DB: ${tRows[0].count} (Expected >= ${timelineList.length})`);
    console.log(`Provinces count in DB: ${pRows[0].count} (Expected >= ${provincesList.length})`);

    console.log('\n✅ All Static Data Migrated and Seeded to Database Successfully!');
  } catch (err) {
    console.error('Migration Seed Error:', err);
  } finally {
    if (connection) await connection.end();
  }
}

seedAll();
