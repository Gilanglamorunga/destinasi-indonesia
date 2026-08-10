import mysql from 'mysql2/promise';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

// Folder aset yang disajikan server: client/src/assets
const ASSETS_ROOT = path.join(__dirname, '../../client/src/assets');

async function main() {
  const c = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'indonesia_explorer',
  });

  const sql = `
    SELECT 'provinces' t, name, image_url FROM provinces
    UNION ALL SELECT 'destinations', name, image_url FROM destinations
    UNION ALL SELECT 'cultures', name, image_url FROM cultures
    UNION ALL SELECT 'biodiversity', name, image_url FROM biodiversity
    UNION ALL SELECT 'culinary', name, image_url FROM culinary
    UNION ALL SELECT 'gallery', title, image_url FROM gallery
    UNION ALL SELECT 'festivals', name, poster_url FROM festivals
    UNION ALL SELECT 'timeline', title, image_url FROM timeline
    UNION ALL SELECT 'news', title, thumbnail_url FROM news
  `;
  const [rows] = await c.query(sql);

  let missing = 0;
  rows.forEach((r) => {
    const url = r.image_url;
    if (!url) return;
    // Hanya cek path /assets internal
    if (!url.startsWith('/assets')) {
      console.log(`ℹ️  [${r.t}] ${r.name} -> ${url} (eksternal, dilewati)`);
      return;
    }
    const rel = url.replace('/assets/', '');
    const full = path.join(ASSETS_ROOT, rel);
    if (fs.existsSync(full)) {
      console.log(`✅ [${r.t}] ${r.name} -> ${url}`);
    } else {
      console.log(`❌ [${r.t}] ${r.name} -> ${url} (FILE TIDAK ADA)`);
      missing++;
    }
  });

  console.log(`\nJumlah path yang tidak ada: ${missing}`);
  await c.end();
}

main();
