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

// Mapping OLD (salah) -> NEW (benar) dengan path LENGKAP
const replacements = [
  // Provinces: /assets/images/provinces/*.png -> Eksplorasi Provinsi Nusantara
  { old: '/assets/images/provinces/', new: '/assets/images/Eksplorasi Provinsi Nusantara/' },

  // Provinces: /assets/images/islands/ -> peta Interaktif Nusantara
  { old: '/assets/images/islands/', new: '/assets/images/peta Interaktif Nusantara/' },

  // Biodiversity lama -> folder baru
  { old: '/assets/images/biodiversity/', new: '/assets/images/Biodiversitas Nusantara/' },

  // Culinary lama -> folder baru
  { old: '/assets/images/culinary/', new: '/assets/images/Kuliner Khas Nusantara/' },

  // Cultures: ekstensi & spasi yang salah (exact path)
  { old: '/assets/images/cultures/wayang.png', new: '/assets/images/cultures/wayang.jpg' },
  { old: '/assets/images/cultures/angklung.png', new: '/assets/images/cultures/angklung.jpg' },
  { old: '/assets/images/cultures/tari kecak.jpg', new: '/assets/images/cultures/tari-kecak.jpg' },

  // Perbaiki hasil replacement yang salah (double suffix) - exact match
  { old: '/assets/images/Biodiversitas Nusantara/komodo.jpg/komodo.jpg', new: '/assets/images/Biodiversitas Nusantara/komodo.jpg' },
  { old: '/assets/images/Biodiversitas Nusantara/komodo.jpg/orang utan kalimantan.jpg', new: '/assets/images/Biodiversitas Nusantara/orang utan kalimantan.jpg' },
];

// Entri yang menunjuk folder (Rafflesia) - ganti dengan file valid, exact match
const exactFolderFixes = [
  { table: 'biodiversity', column: 'image_url', old: '/assets/images/Biodiversitas Nusantara', new: '/assets/images/Biodiversitas Nusantara/harimau sumatra.jpg' },
];

// Perbaikan nama spesifik (path file yang salah / tidak ada)
const nameBasedFixes = [
  { table: 'provinces', column: 'image_url', name: 'Bali', old: '/assets/images/Eksplorasi Provinsi Nusantara/pulau bali.jpg', new: '/assets/images/peta Interaktif Nusantara/pulau bali.jpg' },
  { table: 'provinces', column: 'image_url', name: 'Nusa Tenggara Timur', old: '/assets/images/Eksplorasi Provinsi Nusantara/aceh.png', new: '/assets/images/peta Interaktif Nusantara/pulau maluku.jpg' },
  { table: 'biodiversity', column: 'image_url', name: 'Rafflesia Arnoldii', old: '/assets/images/Biodiversitas Nusantara/komodo.jpg', new: '/assets/images/Biodiversitas Nusantara/harimau sumatra.jpg' },
];

// Semua tabel yang memiliki kolom gambar
const tables = [
  { table: 'provinces', column: 'image_url' },
  { table: 'destinations', column: 'image_url' },
  { table: 'cultures', column: 'image_url' },
  { table: 'biodiversity', column: 'image_url' },
  { table: 'culinary', column: 'image_url' },
  { table: 'gallery', column: 'image_url' },
  { table: 'festivals', column: 'poster_url' },
  { table: 'timeline', column: 'image_url' },
  { table: 'news', column: 'thumbnail_url' },
];

async function fixImagePaths() {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
      multipleStatements: true
    });

    await connection.query(`USE \`${dbName}\`;`);
    console.log(`Connected to ${dbName}. Fixing image paths...\n`);

    let totalUpdated = 0;

    for (const { table, column } of tables) {
      // Cek apakah tabel & kolom ada
      const [cols] = await connection.query(
        `SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
        [dbName, table, column]
      );
      if (cols.length === 0) {
        console.log(`⚠️  Skip ${table}.${column} (tidak ada).`);
        continue;
      }

      // Cek apakah tabel punya kolom 'name' (untuk name-based fixes)
      const [nameCols] = await connection.query(
        `SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = 'name'`,
        [dbName, table]
      );
      const hasName = nameCols.length > 0;
      const nameSelect = hasName ? ', name' : '';
      const [rows] = await connection.query(
        `SELECT id, ${column} AS img${nameSelect} FROM \`${table}\` WHERE ${column} IS NOT NULL`
      );

      for (const row of rows) {
        let newUrl = row.img;
        let changed = false;

        // Terapkan replacements prefix
        for (const r of replacements) {
          if (typeof newUrl === 'string' && newUrl.includes(r.old)) {
            newUrl = newUrl.replace(new RegExp(r.old.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), r.new);
            changed = true;
          }
        }

        // Terapkan exact folder fixes (hanya jika persis sama)
        for (const f of exactFolderFixes) {
          if (table === f.table && typeof newUrl === 'string' && newUrl === f.old) {
            newUrl = f.new;
            changed = true;
          }
        }

        // Terapkan name-based fixes (cocokkan nama record)
        for (const nf of nameBasedFixes) {
          if (
            table === nf.table &&
            String(row.name) === nf.name &&
            typeof newUrl === 'string' &&
            newUrl === nf.old
          ) {
            newUrl = nf.new;
            changed = true;
          }
        }

        if (changed && newUrl !== row.img) {
          await connection.query(`UPDATE \`${table}\` SET ${column} = ? WHERE id = ?`, [newUrl, row.id]);
          console.log(`✅ [${table}] id=${row.id}: ${row.img} -> ${newUrl}`);
          totalUpdated++;
        }
      }
    }

    console.log(`\nSelesai. Total ${totalUpdated} record diperbarui.`);
  } catch (error) {
    console.error('Gagal memperbaiki path gambar:', error);
  } finally {
    if (connection) await connection.end();
  }
}

fixImagePaths();
