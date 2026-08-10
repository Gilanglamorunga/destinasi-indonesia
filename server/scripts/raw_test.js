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
  // connectTimeout in ms
  connectTimeout: 5000
};

(async () => {
  try {
    console.log('connecting with config', {host: config.host, port: config.port});
    const conn = await mysql.createConnection(config);
    console.log('connected, running SELECT 1 with 5s query timeout');
    const [rows] = await conn.execute({sql: 'SELECT 1 as ok', timeout: 5000});
    console.log('rows:', rows);
    await conn.end();
  } catch (e) {
    console.error('error:', e && e.message ? e.message : e);
  } finally {
    process.exit(0);
  }
})();
