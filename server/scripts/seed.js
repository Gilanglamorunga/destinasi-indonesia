/**
 * Seeder — mengisi database dengan data awal Indonesia Explorer
 * Jalankan: node scripts/seed.js
 */

import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'indonesia_explorer',
  waitForConnections: true,
  connectionLimit: 5,
});

// ─── DATA ────────────────────────────────────────────────────────────────────

const users = [
  { name: 'Admin Indonesia Explorer', email: 'admin@indonesia-explorer.com', password: 'admin123', role: 'admin' },
];

const provinces = [
  { name: 'Aceh', island: 'Sumatera', capital: 'Banda Aceh', area_sqkm: 57956, population: 5400000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/aceh.png' },
  { name: 'Sumatera Utara', island: 'Sumatera', capital: 'Medan', area_sqkm: 72981, population: 15100000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/sumatra utara.png' },
  { name: 'Sumatera Barat', island: 'Sumatera', capital: 'Padang', area_sqkm: 42012, population: 5600000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/sumatra barat.png' },
  { name: 'DKI Jakarta', island: 'Jawa', capital: 'Jakarta', area_sqkm: 661, population: 10600000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/dki jakarta.png' },
  { name: 'Jawa Barat', island: 'Jawa', capital: 'Bandung', area_sqkm: 35377, population: 49900000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/jawa barat.png' },
  { name: 'Jawa Tengah', island: 'Jawa', capital: 'Semarang', area_sqkm: 32801, population: 37300000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/jawa tengah.png' },
  { name: 'D.I. Yogyakarta', island: 'Jawa', capital: 'Yogyakarta', area_sqkm: 3185, population: 3700000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/d.i yogyakarata.png' },
  { name: 'Jawa Timur', island: 'Jawa', capital: 'Surabaya', area_sqkm: 47800, population: 41100000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/jawa timur.png' },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', capital: 'Denpasar', area_sqkm: 5780, population: 4300000, image_url: '/assets/images/Eksplorasi Provinsi Nusantara/denpasar.png' },
  { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', capital: 'Mataram', area_sqkm: 18579, population: 5500000, image_url: '/assets/images/destinations/labuan-bajo.jpg' },
  { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', capital: 'Kupang', area_sqkm: 48718, population: 5400000, image_url: '/assets/images/gallery/pulau-komodo.jpg' },
  { name: 'Kalimantan Barat', island: 'Kalimantan', capital: 'Pontianak', area_sqkm: 147307, population: 5500000, image_url: '/assets/images/destinations/derawan.jpg' },
  { name: 'Kalimantan Timur', island: 'Kalimantan', capital: 'Samarinda', area_sqkm: 129066, population: 3800000, image_url: '/assets/images/peta Interaktif Nusantara/pulau kalimantan.jpg' },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', capital: 'Makassar', area_sqkm: 46717, population: 9100000, image_url: '/assets/images/cultures/tongkonan.jpg' },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', capital: 'Palu', area_sqkm: 61841, population: 3000000, image_url: '/assets/images/peta Interaktif Nusantara/pulau sulawesi.jpg' },
  { name: 'Maluku', island: 'Maluku', capital: 'Ambon', area_sqkm: 46914, population: 1900000, image_url: '/assets/images/gallery/pantai-ora.jpg' },
  { name: 'Papua Barat', island: 'Papua', capital: 'Manokwari', area_sqkm: 64125, population: 1100000, image_url: '/assets/images/destinations/raja-ampat.jpg' },
  { name: 'Papua', island: 'Papua', capital: 'Jayapura', area_sqkm: 81049, population: 1000000, image_url: '/assets/images/peta Interaktif Nusantara/pulau papua.jpg' },
];

const destinations = [
  { name: 'Raja Ampat', island: 'Papua', category: 'Pantai', description: 'Surga bawah laut Indonesia dengan keanekaragaman hayati laut terbaik di dunia.', ticket_price: 8000000, operating_hours: 'Oktober – April', image_url: '/assets/images/destinations/raja-ampat.jpg', rating_avg: 4.9 },
  { name: 'Gunung Bromo', island: 'Jawa', category: 'Gunung', description: 'Gunung berapi aktif dengan panorama matahari terbit yang menjadi ikon wisata Indonesia.', ticket_price: 1500000, operating_hours: 'Mei – September', image_url: '/assets/images/destinations/bromo.jpg', rating_avg: 4.8 },
  { name: 'Pulau Bali', island: 'Bali', category: 'Pulau', description: 'Pulau Dewata yang terkenal dengan budaya, pantai, dan keindahan alamnya.', ticket_price: 3000000, operating_hours: 'April – Oktober', image_url: '/assets/images/destinations/bali.jpg', rating_avg: 4.9 },
  { name: 'Labuan Bajo', island: 'Nusa Tenggara', category: 'Pantai', description: 'Gerbang menuju Taman Nasional Komodo dengan panorama laut yang memukau.', ticket_price: 5000000, operating_hours: 'April – Desember', image_url: '/assets/images/destinations/labuan-bajo.jpg', rating_avg: 4.9 },
  { name: 'Danau Toba', island: 'Sumatera', category: 'Danau', description: 'Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.', ticket_price: 2500000, operating_hours: 'Mei – September', image_url: '/assets/images/destinations/danau-toba.jpg', rating_avg: 4.8 },
  { name: 'Candi Borobudur', island: 'Jawa', category: 'Sejarah', description: 'Candi Buddha terbesar di dunia dan salah satu Warisan Dunia UNESCO.', ticket_price: 1000000, operating_hours: 'Sepanjang Tahun', image_url: '/assets/images/destinations/borobudur.jpg', rating_avg: 4.9 },
  { name: 'Kepulauan Derawan', island: 'Kalimantan', category: 'Pantai', description: 'Surga bahari dengan penyu hijau, ubur-ubur tak menyengat, dan terumbu karang.', ticket_price: 3000000, operating_hours: 'April – Oktober', image_url: '/assets/images/destinations/derawan.jpg', rating_avg: 4.7 },
  { name: 'Wakatobi', island: 'Sulawesi', category: 'Pantai', description: 'Taman laut kelas dunia dengan keanekaragaman terumbu karang tertinggi.', ticket_price: 4000000, operating_hours: 'Oktober – April', image_url: '/assets/images/destinations/wakatobi.jpg', rating_avg: 4.8 },
  { name: 'Pantai Ora', island: 'Maluku', category: 'Pantai', description: 'Pantai tropis tersembunyi dengan air sebening kristal di Pulau Seram.', ticket_price: 3500000, operating_hours: 'April – November', image_url: '/assets/images/destinations/pantai-ora.jpg', rating_avg: 4.9 },
];

const cultures = [
  { name: 'Batik', type: 'Kerajinan', description: 'Warisan budaya tak benda UNESCO yang menjadi identitas bangsa Indonesia.', image_url: '/assets/images/cultures/batik.jpg' },
  { name: 'Wayang Kulit', type: 'Seni Pertunjukan', description: 'Seni pertunjukan tradisional yang mengandung nilai moral dan filosofi.', image_url: '/assets/images/cultures/wayang.jpg' },
  { name: 'Tari Kecak', type: 'Tari Tradisional', description: "Tarian khas Bali yang terkenal dengan irama 'cak' dari para penarinya.", image_url: '/assets/images/cultures/tari-kecak.jpg' },
  { name: 'Rumah Gadang', type: 'Arsitektur Adat', description: 'Rumah adat Minangkabau dengan atap menyerupai tanduk kerbau.', image_url: '/assets/images/cultures/rumah-gadang.jpg' },
  { name: 'Perahu Pinisi', type: 'Warisan Maritim', description: 'Kapal layar tradisional kebanggaan masyarakat Bugis-Makassar.', image_url: '/assets/images/cultures/pinisi.jpg' },
  { name: 'Angklung', type: 'Alat Musik', description: 'Alat musik bambu khas Sunda yang diakui UNESCO.', image_url: '/assets/images/cultures/angklung.jpg' },
  { name: 'Tongkonan', type: 'Arsitektur Adat', description: 'Rumah adat Toraja dengan arsitektur unik dan penuh makna budaya.', image_url: '/assets/images/cultures/tongkonan.jpg' },
  { name: 'Tenun Ikat', type: 'Kerajinan', description: 'Kain tradisional dengan motif khas yang dibuat secara turun-temurun.', image_url: '/assets/images/cultures/tenun-ikat.jpg' },
];

const biodiversity = [
  { name: 'Harimau Sumatera', type: 'fauna', habitat: 'Hutan Hujan Sumatera', description: 'Subspesies harimau terakhir di Indonesia dengan loreng terapat dan selaput antar jari kaki untuk berenang.', conservation_status: 'Kritis / Critically Endangered', image_url: '/assets/images/Biodiversitas Nusantara/harimau sumatra.jpg' },
  { name: 'Orangutan Kalimantan', type: 'fauna', habitat: 'Hutan Tropis Kalimantan', description: 'Mamalia arboreal terbesar di dunia yang memiliki kemiripan DNA hingga 97% dengan manusia.', conservation_status: 'Kritis / Critically Endangered', image_url: '/assets/images/Biodiversitas Nusantara/orang utan kalimantan.jpg' },
  { name: 'Badak Jawa', type: 'fauna', habitat: 'Taman Nasional Ujung Kulon, Banten', description: 'Salah satu mamalia terlangka di dunia dengan cula tunggal dan jumlah populasi tersisa kurang dari 80 ekor.', conservation_status: 'Sangat Kritis / Near Extinction', image_url: '/assets/images/Biodiversitas Nusantara/badak jawa.jpg' },
  { name: 'Gajah Sumatera', type: 'fauna', habitat: 'Hutan Dataran Rendah Sumatera', description: 'Subspesies gajah asia terkecil dengan populasi terus menurun akibat deforestasi dan konflik manusia.', conservation_status: 'Kritis / Critically Endangered', image_url: '/assets/images/Biodiversitas Nusantara/gajah sumatra.jpg' },
  { name: 'Komodo', type: 'fauna', habitat: 'Nusa Tenggara Timur (Taman Nasional Komodo)', description: 'Spesies kadal terbesar di bumi yang dapat tumbuh hingga panjang 3 meter dan berat melebihi 70 kg.', conservation_status: 'Rentan / Endangered', image_url: '/assets/images/Biodiversitas Nusantara/komodo.jpg' },
  { name: 'Buaya Muara', type: 'fauna', habitat: 'Perairan Payau & Muara di Seluruh Nusantara', description: 'Reptil terbesar di dunia yang masih hidup, dapat mencapai panjang 7 meter.', conservation_status: 'Rentan / Vulnerable', image_url: '/assets/images/Biodiversitas Nusantara/buaya muara.jpg' },
  { name: 'Penyu Hijau', type: 'fauna', habitat: 'Perairan Tropis Indonesia', description: 'Salah satu dari 6 spesies penyu di Indonesia yang bermigrasi ribuan kilometer untuk bertelur.', conservation_status: 'Terancam / Endangered', image_url: '/assets/images/Biodiversitas Nusantara/penyu hijau.jpg' },
  { name: 'Cendrawasih', type: 'fauna', habitat: 'Hutan Hujan Papua & Maluku', description: "Dijuluki 'Burung Surga' karena keindahan bulu tarian jantan yang memukau saat ritual menarik pasangan.", conservation_status: 'Dilindungi', image_url: '/assets/images/Biodiversitas Nusantara/cendrawasih.jpg' },
  { name: 'Jalak Bali', type: 'fauna', habitat: 'Taman Nasional Bali Barat', description: 'Burung endemik Bali dengan bulu putih bersih dan ciri khas gelambir biru di sekitar mata yang nyaris punah.', conservation_status: 'Kritis / Critically Endangered', image_url: '/assets/images/Biodiversitas Nusantara/jalak bali.jpg' },
  { name: 'Elang Jawa', type: 'fauna', habitat: 'Hutan Hujan Tropis Jawa', description: 'Maskot satwa langka Indonesia (Garuda) dengan populasi kurang dari 300 pasang.', conservation_status: 'Terancam / Endangered', image_url: '/assets/images/Biodiversitas Nusantara/elang jawa.jpg' },
  { name: 'Hiu Paus', type: 'fauna', habitat: 'Perairan Hangat Indonesia', description: 'Ikan terbesar di dunia dengan panjang hingga 18 meter namun hanya memakan plankton.', conservation_status: 'Terancam / Endangered', image_url: '/assets/images/Biodiversitas Nusantara/hiu paus.jpg' },
  { name: 'Dugong', type: 'fauna', habitat: 'Padang Lamun Indonesia Timur', description: 'Mamalia laut herbivora yang menjadi inspirasi legenda putri duyung.', conservation_status: 'Rentan / Vulnerable', image_url: '/assets/images/Biodiversitas Nusantara/dugong.jpg' },
  { name: 'Manta Ray / Pari Manta', type: 'fauna', habitat: 'Perairan Raja Ampat, Komodo, Nusa Penida', description: 'Ikan pari terbesar dengan lebar hingga 7 meter yang dapat melompat ke udara.', conservation_status: 'Rentan / Vulnerable', image_url: '/assets/images/Biodiversitas Nusantara/manta pay.jpg' },
];

const culinary = [
  { name: 'Rendang Minang', description: 'Rendang berasal dari Minangkabau sebagai teknik pengawetan daging alami untuk bekal perjalanan jauh para perantau Minang.', price: 35000, image_url: '/assets/images/Kuliner Khas Nusantara/rendang minang.jpg' },
  { name: 'Pempek Palembang', description: 'Diciptakan oleh bangsawan Tionghoa Palembang abad ke-16 yang memadukan daging ikan Sungai Musi dengan tepung tapioka dan saus Cuko.', price: 20000, image_url: '/assets/images/Kuliner Khas Nusantara/pempek palembang.jpg' },
  { name: 'Gudeg Jogja', description: 'Hidangan manis gurih khas istana Yogyakarta berbahan nangka muda yang dimasak berjam-jam bersama gula jawa.', price: 25000, image_url: '/assets/images/Kuliner Khas Nusantara/gudeg jogja.jpg' },
  { name: 'Papeda & Ikan Kuah Kuning', description: 'Makanan pokok masyarakat pesisir Timur Indonesia dari olahan tepung sagu murni kaya serat.', price: 30000, image_url: '/assets/images/Kuliner Khas Nusantara/papeda &ikan kuah kuning.jpg' },
  { name: 'Coto Makassar', description: 'Soto daging khas Makassar yang telah ada sejak era Kerajaan Gowa abad ke-16 dengan kuah berkaldu air cucian beras.', price: 28000, image_url: '/assets/images/Kuliner Khas Nusantara/coto makasar.jpg' },
  { name: 'Sate Maranggi', description: 'Sate khas Sunda kaya marinasi rempah ketumbar manis gurih yang dibakar tanpa bumbu kacang.', price: 30000, image_url: '/assets/images/Kuliner Khas Nusantara/sate maranggi.jpg' },
];

const gallery = [
  { title: 'Pantai Ora', category: 'Maluku', image_url: '/assets/images/gallery/pantai-ora.jpg' },
  { title: 'Kepulauan Kei', category: 'Maluku', image_url: '/assets/images/gallery/kepulauan-kei.jpg' },
  { title: 'Banda Neira', category: 'Maluku', image_url: '/assets/images/gallery/banda-neira.jpg' },
  { title: 'Danau Tolire', category: 'Maluku Utara', image_url: '/assets/images/gallery/danau-tolire.jpg' },
  { title: 'Pulau Morotai', category: 'Maluku Utara', image_url: '/assets/images/gallery/morotai.jpg' },
  { title: 'Wakatobi', category: 'Sulawesi Tenggara', image_url: '/assets/images/gallery/wakatobi.jpg' },
  { title: 'Danau Toba', category: 'Sumatera Utara', image_url: '/assets/images/gallery/danau-toba.jpg' },
  { title: 'Labuan Bajo', category: 'Nusa Tenggara Timur', image_url: '/assets/images/gallery/labuan-bajo.jpg' },
  { title: 'Pulau Komodo', category: 'Nusa Tenggara Timur', image_url: '/assets/images/gallery/pulau-komodo.jpg' },
  { title: 'Kawah Ijen', category: 'Jawa Timur', image_url: '/assets/images/gallery/kawah-ijen.jpg' },
  { title: 'Dieng Plateau', category: 'Jawa Tengah', image_url: '/assets/images/gallery/dieng.jpg' },
  { title: 'Candi Prambanan', category: 'DI Yogyakarta', image_url: '/assets/images/gallery/prambanan.jpg' },
];

const timeline = [
  { year: '700', title: 'Kerajaan Sriwijaya', description: 'Sriwijaya merupakan kerajaan maritim terbesar di Asia Tenggara. Kerajaan ini menguasai jalur perdagangan internasional dan menjadi pusat pembelajaran agama Buddha.', image_url: '/assets/images/timeline/sriwijaya.jpg' },
  { year: '1293', title: 'Berdirinya Majapahit', description: 'Kerajaan Majapahit didirikan oleh Raden Wijaya dan berkembang menjadi salah satu kerajaan terbesar di Nusantara dengan wilayah kekuasaan yang sangat luas.', image_url: '/assets/images/timeline/majapahit.jpg' },
  { year: '1602', title: 'VOC Datang ke Nusantara', description: 'Belanda mendirikan Vereenigde Oostindische Compagnie (VOC) untuk menguasai perdagangan rempah-rempah di Nusantara.', image_url: '/assets/images/timeline/voc.jpg' },
  { year: '1945', title: 'Kemerdekaan Indonesia', description: 'Pada tanggal 17 Agustus 1945, Ir. Soekarno dan Drs. Mohammad Hatta memproklamasikan kemerdekaan Republik Indonesia.', image_url: '/assets/images/timeline/proklamasi.jpg' },
  { year: '1998', title: 'Era Reformasi', description: 'Reformasi menjadi titik awal perubahan besar dalam sistem politik Indonesia menuju demokrasi yang lebih terbuka.', image_url: '/assets/images/timeline/reformasi.jpg' },
  { year: '2026', title: 'Indonesia Menuju Masa Depan', description: 'Indonesia terus berkembang melalui transformasi digital, pembangunan Ibu Kota Nusantara (IKN), serta penguatan ekonomi kreatif dan teknologi.', image_url: '/assets/images/timeline/nusantara.jpg' },
];

// ─── SEED FUNCTIONS ───────────────────────────────────────────────────────────

async function seedUsers(conn) {
  console.log('👤 Seeding users...');
  const [existing] = await conn.execute('SELECT COUNT(*) as c FROM users');
  if (existing[0].c > 0) { console.log('   ↩ Users already exist, skipping.'); return; }
  for (const u of users) {
    const hash = await bcrypt.hash(u.password, 10);
    await conn.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [u.name, u.email, hash, u.role]
    );
  }
  console.log(`   ✅ ${users.length} user(s) inserted.`);
}

async function seedTable(conn, table, data, columns, label) {
  console.log(`📦 Seeding ${label}...`);
  const [existing] = await conn.execute(`SELECT COUNT(*) as c FROM \`${table}\``);
  if (existing[0].c > 0) { console.log(`   ↩ ${label} already exist, skipping.`); return; }
  const placeholders = columns.map(() => '?').join(', ');
  const sql = `INSERT INTO \`${table}\` (${columns.join(', ')}) VALUES (${placeholders})`;
  for (const row of data) {
    await conn.execute(sql, columns.map(c => row[c] ?? null));
  }
  console.log(`   ✅ ${data.length} ${label} inserted.`);
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('\n🌿 Indonesia Explorer — Database Seeder');
  console.log('=========================================\n');

  const conn = await pool.getConnection();
  try {
    await seedUsers(conn);

    await seedTable(conn, 'provinces', provinces,
      ['name', 'island', 'capital', 'area_sqkm', 'population', 'image_url'],
      'provinces');

    await seedTable(conn, 'destinations', destinations,
      ['name', 'island', 'category', 'description', 'ticket_price', 'operating_hours', 'image_url', 'rating_avg'],
      'destinations');

    await seedTable(conn, 'cultures', cultures,
      ['name', 'type', 'description', 'image_url'],
      'cultures');

    await seedTable(conn, 'biodiversity', biodiversity,
      ['name', 'type', 'habitat', 'description', 'conservation_status', 'image_url'],
      'biodiversity');

    await seedTable(conn, 'culinary', culinary,
      ['name', 'description', 'price', 'image_url'],
      'culinary');

    await seedTable(conn, 'gallery', gallery,
      ['title', 'category', 'image_url'],
      'gallery');

    await seedTable(conn, 'timeline', timeline,
      ['year', 'title', 'description', 'image_url'],
      'timeline');

    console.log('\n=========================================');
    console.log('🎉 Seeding selesai! Database siap digunakan.');
    console.log('=========================================\n');
    console.log('🔑 Admin login:');
    console.log('   Email   : admin@indonesia-explorer.com');
    console.log('   Password: admin123\n');
  } catch (err) {
    console.error('\n❌ Seeder error:', err.message);
  } finally {
    conn.release();
    await pool.end();
  }
}

main();
