import mysql from 'mysql2/promise';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

async function main() {
  const c = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'indonesia_explorer',
    multipleStatements: true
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
  rows.forEach((r) => console.log(`${r.t} | ${r.name} | ${r.image_url}`));
  await c.end();
}

main();
