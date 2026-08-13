import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import fs from 'fs';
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

async function runMigration() {
  console.log('Starting Database Migration & Initial Setup...');

  // Step 1: Connect without database selected to ensure DB exists
  let connection;
  try {
    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
      multipleStatements: true
    });

    console.log(`Connected to MySQL server at ${dbHost}:${dbPort}`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
    await connection.query(`USE \`${dbName}\`;`);
    console.log(`Using database: ${dbName}`);

    // Step 2: Read and execute schema.sql
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await connection.query(schemaSql);
    console.log('Schema tables verified & created successfully.');

    // Step 2b: Alter existing tables to add missing columns safely
    const addColumnIfNotExist = async (table, column, definition) => {
      try {
        await connection.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition};`);
      } catch (err) {
        if (err.code !== 'ER_DUP_FIELDNAME') {
          console.log(`Note on ALTER TABLE ${table} ${column}:`, err.message);
        }
      }
    };

    await addColumnIfNotExist('destinations', 'overview', 'TEXT DEFAULT NULL');
    await addColumnIfNotExist('destinations', 'budget', 'VARCHAR(100) DEFAULT NULL');
    await addColumnIfNotExist('destinations', 'best_time', 'VARCHAR(100) DEFAULT NULL');
    await addColumnIfNotExist('destinations', 'activities', 'JSON DEFAULT NULL');
    await addColumnIfNotExist('destinations', 'culinary', 'JSON DEFAULT NULL');
    await addColumnIfNotExist('destinations', 'transport', 'TEXT DEFAULT NULL');
    await addColumnIfNotExist('destinations', 'highlights', 'JSON DEFAULT NULL');

    await addColumnIfNotExist('culinary', 'origin', 'VARCHAR(150) DEFAULT NULL');
    await addColumnIfNotExist('culinary', 'history', 'TEXT DEFAULT NULL');
    await addColumnIfNotExist('culinary', 'ingredients', 'JSON DEFAULT NULL');
    await addColumnIfNotExist('culinary', 'recipe', 'JSON DEFAULT NULL');
    await addColumnIfNotExist('culinary', 'prep_time', 'VARCHAR(100) DEFAULT NULL');
    await addColumnIfNotExist('culinary', 'rating', "VARCHAR(50) DEFAULT '4.8 ⭐'");

    await addColumnIfNotExist('biodiversity', 'latin_name', 'VARCHAR(150) DEFAULT NULL');
    await addColumnIfNotExist('biodiversity', 'category_id', 'VARCHAR(50) DEFAULT NULL');
    await addColumnIfNotExist('biodiversity', 'fact', 'TEXT DEFAULT NULL');
    await addColumnIfNotExist('biodiversity', 'icon', 'VARCHAR(50) DEFAULT NULL');

    await addColumnIfNotExist('cultures', 'origin', 'VARCHAR(150) DEFAULT NULL');

    await addColumnIfNotExist('festivals', 'month', 'VARCHAR(50) DEFAULT NULL');

    await addColumnIfNotExist('provinces', 'region', 'VARCHAR(100) DEFAULT NULL');
    await addColumnIfNotExist('provinces', 'spots', 'JSON DEFAULT NULL');
    await addColumnIfNotExist('provinces', 'culinary', 'JSON DEFAULT NULL');
    await addColumnIfNotExist('provinces', 'description', 'TEXT DEFAULT NULL');

    // Step 3: Seed Default Admin & User
    const [existingUsers] = await connection.query('SELECT * FROM users WHERE email = ?', ['admin@indonesiaexplorer.com']);
    if (existingUsers.length === 0) {
      const hashedAdminPw = await bcrypt.hash('admin123', 10);
      const hashedUserPw = await bcrypt.hash('user123', 10);

      await connection.query(
        `INSERT INTO users (name, email, password, role, avatar) VALUES 
        (?, ?, ?, ?, ?),
        (?, ?, ?, ?, ?)`,
        [
          'Administrator', 'admin@indonesiaexplorer.com', hashedAdminPw, 'admin', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
          'Explorer User', 'user@indonesiaexplorer.com', hashedUserPw, 'user', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
        ]
      );
      console.log('Default Admin (admin@indonesiaexplorer.com / admin123) seeded.');
    }

// Step 4: Seed Sample Provinces if empty
    const [provinces] = await connection.query('SELECT COUNT(*) as count FROM provinces');
    if (provinces[0].count === 0) {
      await connection.query(`
        INSERT INTO provinces (name, island, capital, area_sqkm, population, image_url) VALUES
        ('Bali', 'Nusa Tenggara', 'Denpasar', 5780.06, 4317400, '/assets/images/peta Interaktif Nusantara/pulau bali.jpg'),
        ('DKI Jakarta', 'Jawa', 'Jakarta', 664.01, 10562000, '/assets/images/Eksplorasi Provinsi Nusantara/dki jakarta.png'),
        ('Jawa Barat', 'Jawa', 'Bandung', 35377.76, 48274000, '/assets/images/Eksplorasi Provinsi Nusantara/jawa barat.png'),
        ('Jawa Tengah', 'Jawa', 'Semarang', 32800.69, 36516000, '/assets/images/Eksplorasi Provinsi Nusantara/jawa tengah.png'),
        ('DI Yogyakarta', 'Jawa', 'Yogyakarta', 3177.11, 3668700, '/assets/images/Eksplorasi Provinsi Nusantara/d.i yogyakarata.png'),
        ('Sumatera Utara', 'Sumatera', 'Medan', 72981.23, 14799000, '/assets/images/Eksplorasi Provinsi Nusantara/sumatra utara.png'),
        ('Nusa Tenggara Timur', 'Nusa Tenggara', 'Kupang', 48718.10, 5325500, '/assets/images/peta Interaktif Nusantara/pulau maluku.jpg'),
        ('Papua Barat', 'Papua', 'Manokwari', 99659.00, 1134000, '/assets/images/peta Interaktif Nusantara/pulau papua.jpg')
      `);
      console.log('Sample Provinces seeded.');
    }

    // Step 5: Seed Sample Destinations if empty
    const [destinations] = await connection.query('SELECT COUNT(*) as count FROM destinations');
    if (destinations[0].count === 0) {
      await connection.query(`
        INSERT INTO destinations (province_id, name, island, category, description, ticket_price, operating_hours, gmaps_link, latitude, longitude, image_url, rating_avg, rating_count) VALUES
        (4, 'Candi Borobudur', 'Jawa', 'Sejarah', 'Candi Buddha terbesar di dunia yang dibangun pada abad ke-8 Masehi oleh Dinasti Syailendra. Borobudur diakui sebagai Situs Warisan Dunia UNESCO.', 50000.00, '06:00 - 17:00', 'https://maps.google.com/?q=-7.607874,110.203751', -7.607874, 110.203751, '/assets/images/destinations/borobudur.jpg', 4.9, 128),
        (8, 'Raja Ampat', 'Papua', 'Bahari', 'Kepulauan spektakuler di ujung timur Indonesia dengan keanekaragaman hayati laut tertinggi di planet bumi dan pemandangan karst ikonik.', 500000.00, '24 Jam', 'https://maps.google.com/?q=-0.232778,130.518611', -0.232778, 130.518611, '/assets/images/destinations/raja-ampat.jpg', 5.0, 210),
        (1, 'Tanah Lot', 'Bali', 'Alam', 'Pura laut yang berdiri anggun di atas batu karang besar di tepi samudra. Terkenal dengan pemandangan matahari terbenam yang memukau.', 30000.00, '07:00 - 19:00', 'https://maps.google.com/?q=-8.621213,115.086807', -8.621213, 115.086807, '/assets/images/destinations/bali.jpg', 4.8, 95),
        (7, 'Taman Nasional Komodo', 'Nusa Tenggara', 'Petualangan', 'Habitat asli bagi Komodo (Varanus komodoensis), kadal terbesar di dunia. Dikelilingi pantai pasir merah muda dan bukit savana spektakuler.', 150000.00, '07:00 - 17:00', 'https://maps.google.com/?q=-8.558333,119.488889', -8.558333, 119.488889, '/assets/images/destinations/labuan-bajo.jpg', 4.9, 175),
        (6, 'Danau Toba', 'Sumatera', 'Alam', 'Danau vulkanik terbesar di dunia yang terbentuk akibat letusan gunung berapi super dahsyat. Di tengahnya terdapat Pulau Samosir yang kaya budaya Batak.', 20000.00, '24 Jam', 'https://maps.google.com/?q=2.6845,98.8756', 2.6845, 98.8756, '/assets/images/destinations/danau-toba.jpg', 4.8, 140)
      `);
      console.log('Sample Destinations seeded.');
    }

// Step 6: Seed Culture if empty
    const [cultures] = await connection.query('SELECT COUNT(*) as count FROM cultures');
    if (cultures[0].count === 0) {
      await connection.query(`
        INSERT INTO cultures (province_id, name, type, description, image_url) VALUES
        (1, 'Tari Kecak', 'Tarian', 'Tarian kolosal Bali yang dipentaskan oleh puluhan penari pria yang duduk melingkar sambil menyanyikan ritme "cak-cak-cak" mengiringi kisah Ramayana.', '/assets/images/cultures/tari-kecak.jpg'),
        (5, 'Wayang Kulit', 'Seni Pertunjukan', 'Kesenian tradisional Jawa yang menggunakan boneka kulit kerbau yang dimainkan oleh seorang Dalang mengiringi musik Gamelan.', '/assets/images/cultures/wayang.jpg'),
        (3, 'Angklung', 'Alat Musik', 'Alat musik bambu multitonal asal Jawa Barat yang dimainkan dengan cara digoyangkan dan telah diakui UNESCO sebagai Warisan Budaya Takbenda.', '/assets/images/cultures/angklung.jpg')
      `);
      console.log('Sample Cultures seeded.');
    }

    // Step 7: Seed Biodiversity if empty
    const [biodiversity] = await connection.query('SELECT COUNT(*) as count FROM biodiversity');
    if (biodiversity[0].count === 0) {
await connection.query(`
        INSERT INTO biodiversity (name, type, habitat, description, conservation_status, image_url) VALUES
        ('Komodo (Varanus komodoensis)', 'fauna', 'Pulau Komodo, Rinca, NTT', 'Spesies kadal terbesar di dunia yang masih hidup, mampu tumbuh hingga 3 meter.', 'Endangered', '/assets/images/Biodiversitas Nusantara/komodo.jpg'),
        ('Orangutan Kalimantan', 'fauna', 'Hutan Hujan Tropis Kalimantan', 'Kera besar arboreal endemik yang cerdas dan memainkan peran vital dalam regenerasi hutan.', 'Critically Endangered', '/assets/images/Biodiversitas Nusantara/orang utan kalimantan.jpg'),
        ('Harimau Sumatera', 'fauna', 'Hutan Hujan Sumatera', 'Subspesies harimau terakhir di Indonesia dengan loreng terapat dan selaput antar jari kaki untuk berenang.', 'Critically Endangered', '/assets/images/Biodiversitas Nusantara/harimau sumatra.jpg')
      `);
      console.log('Sample Biodiversity seeded.');
    }

    // Step 8: Seed Culinary if empty
    const [culinary] = await connection.query('SELECT COUNT(*) as count FROM culinary');
    if (culinary[0].count === 0) {
await connection.query(`
        INSERT INTO culinary (province_id, name, description, price, image_url) VALUES
        (6, 'Rendang', 'Masakan olahan daging sapi yang dimasak lama dengan rempah-rempah dan santan hingga kering berkaramel. Pernah dinobatkan sebagai makanan terlezat di dunia.', 45000.00, '/assets/images/Kuliner Khas Nusantara/rendang minang.jpg'),
        (5, 'Gudeg Yogyakarta', 'Makanan tradisional khas DIY yang terbuat dari nangka muda yang dimasak dengan santan dan gula jawa selama berjam-jam.', 30000.00, '/assets/images/Kuliner Khas Nusantara/gudeg jogja.jpg'),
        (1, 'Ayam Betutu', 'Lauk daging ayam utuh yang dibumbui rempah tajam khas Bali lalu dipanggang dalam sekam hingga empuk sempurna.', 65000.00, '/assets/images/Kuliner Khas Nusantara/coto makasar.jpg')
      `);
      console.log('Sample Culinary seeded.');
    }

    // Step 9: Seed Gallery if empty
    const [gallery] = await connection.query('SELECT COUNT(*) as count FROM gallery');
    if (gallery[0].count === 0) {
      await connection.query(`
        INSERT INTO gallery (title, category, image_url) VALUES
        ('Pantai Ora', 'Maluku', '/assets/images/gallery/pantai-ora.jpg'),
        ('Kepulauan Kei', 'Maluku', '/assets/images/gallery/kepulauan-kei.jpg'),
        ('Banda Neira', 'Maluku', '/assets/images/gallery/banda-neira.jpg'),
        ('Danau Tolire', 'Maluku Utara', '/assets/images/gallery/danau-tolire.jpg'),
        ('Pulau Morotai', 'Maluku Utara', '/assets/images/gallery/morotai.jpg'),
        ('Wakatobi', 'Sulawesi Tenggara', '/assets/images/gallery/wakatobi.jpg'),
        ('Danau Toba', 'Sumatera Utara', '/assets/images/gallery/danau-toba.jpg'),
        ('Labuan Bajo', 'Nusa Tenggara Timur', '/assets/images/gallery/labuan-bajo.jpg'),
        ('Pulau Komodo', 'Nusa Tenggara Timur', '/assets/images/gallery/pulau-komodo.jpg'),
        ('Kawah Ijen', 'Jawa Timur', '/assets/images/gallery/kawah-ijen.jpg'),
        ('Dieng Plateau', 'Jawa Tengah', '/assets/images/gallery/dieng.jpg'),
        ('Candi Prambanan', 'DI Yogyakarta', '/assets/images/gallery/prambanan.jpg')
      `);
      console.log('Sample Gallery seeded (12 curated items).');
    }

    // Step 10: Seed Festivals if empty
    const [festivals] = await connection.query('SELECT COUNT(*) as count FROM festivals');
    if (festivals[0].count === 0) {
      await connection.query(`
INSERT INTO festivals (province_id, name, date, location, description, poster_url) VALUES
        (1, 'Bali Arts Festival', '2026-06-15', 'Denpasar, Bali', 'Pesta seni dan budaya tahunan terbesar di Bali menampilkan parade tari, musik tradisional, dan pameran kerajinan.', '/assets/images/cultures/tari-kecak.jpg'),
        (5, 'Yogyakarta Cultural Festival', '2026-08-20', 'Alun-Alun Utara Yogyakarta', 'Festival kebudayaan memperingati nilai-nilai sejarah kerajaan Mataram dan kreativitas seniman muda Yogyakarta.', '/assets/images/cultures/wayang.jpg')
      `);
      console.log('Sample Festivals seeded.');
    }

    // Step 11: Seed Timeline if empty
    const [timeline] = await connection.query('SELECT COUNT(*) as count FROM timeline');
    if (timeline[0].count === 0) {
      await connection.query(`
        INSERT INTO timeline (year, title, description, image_url) VALUES
        ('Abad 8 M', 'Pembangunan Candi Borobudur', 'Dinasti Syailendra membangun salah satu monumen Buddha terbesar di dunia di Jawa Tengah.', '/assets/images/destinations/borobudur.jpg'),
        ('1293 M', 'Berdirinya Kerajaan Majapahit', 'Kerajaan bahari terbesar di Asia Tenggara dengan Sumpah Palapa Raden Gajah Mada menyatukan Nusantara.', '/assets/images/timeline/majapahit.jpg'),
        ('1945', 'Proklamasi Kemerdekaan Indonesia', 'Ir. Soekarno dan Drs. Mohammad Hatta memproklamasikan kemerdekaan Republik Indonesia pada 17 Agustus 1945.', '/assets/images/timeline/proklamasi.jpg')
      `);
      console.log('Sample Timeline seeded.');
    }

    // Step 12: Seed News if empty
    const [news] = await connection.query('SELECT COUNT(*) as count FROM news');
    if (news[0].count === 0) {
      await connection.query(`
        INSERT INTO news (title, content, thumbnail_url, date, category, author_id) VALUES
('5 Destinasi Wisata Tersembunyi di Indonesia yang Wajib Dikunjungi 2026', 'Indonesia memiliki ribuan pulau indah yang masih belum terjamah turis massal. Dari pantai tersembunyi di Maluku hingga perbukitan hijau di Sumba...', '/assets/images/destinations/raja-ampat.jpg', '2026-08-01', 'Destinasi', 1),
        ('Panduan Kuliner Tradisional: Menikmati Kelezatan Rempah Nusantara', 'Kekayaan rempah-rempah menjadi ciri khas kuliner Indonesia yang mendunia. Simak ragam masakan khas dari Sumatera hingga Papua...', '/assets/images/Kuliner Khas Nusantara/rendang minang.jpg', '2026-07-28', 'Culinary', 1)
      `);
      console.log('Sample News seeded.');
    }

    console.log('Database Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    if (connection) await connection.end();
  }
}

runMigration();