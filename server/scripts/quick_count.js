import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'indonesia_explorer',
  connectTimeout: 5000
};

(async () => {
  let conn;
  try {
    conn = await mysql.createConnection(config);
    console.log('connected, running COUNT with 10s timeout');
    const [rows] = await conn.execute({ sql: 'SELECT COUNT(*) as cnt FROM culinary', timeout: 10000 });
    console.log('culinary count:', rows[0].cnt);
    const [p] = await conn.execute({ sql: 'SELECT COUNT(*) as cnt FROM provinces', timeout: 10000 });
    console.log('provinces count:', p[0].cnt);
  } catch (e) {
    console.error('error:', e.message || e);
  } finally {
    if (conn) await conn.end();
    process.exit(0);
  }
})();
