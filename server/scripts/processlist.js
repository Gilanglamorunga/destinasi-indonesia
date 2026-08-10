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
  try {
    const conn = await mysql.createConnection(config);
    const [list] = await conn.query('SHOW FULL PROCESSLIST');
    console.log('processlist count:', list.length);
    list.slice(0,50).forEach(r => {
      console.log(r.Id, r.User, r.Host, r.db, r.Command, r.Time, r.State, r.Info ? r.Info.toString().substring(0,200) : '');
    });
    await conn.end();
  } catch (e) {
    console.error('error:', e.message || e);
  } finally {
    process.exit(0);
  }
})();
