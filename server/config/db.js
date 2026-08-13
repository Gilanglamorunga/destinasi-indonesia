import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'indonesia_explorer',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: true
};

let pool = null;
let isDbConnected = false;

try {
  pool = mysql.createPool(dbConfig);
} catch (e) {
  console.warn('⚠️ Could not initialize MySQL pool:', e.message);
}

// Test connection on launch
export const testConnection = async () => {
  if (!pool) return false;
  try {
    const connection = await pool.getConnection();
    connection.release();
    isDbConnected = true;
    console.log('✅ Connected to MySQL Database:', dbConfig.database);
    return true;
  } catch (error) {
    isDbConnected = false;
    console.warn(`\n⚠️  MySQL Connection Warning (${error.code || error.message})`);
    if (error.code === 'ECONNREFUSED') {
      console.warn(`👉 Layanan MySQL belum aktif di port ${dbConfig.port}.`);
      console.warn(`👉 Solusi: Jalankan file 'start-mysql.bat' (atau jalankan 'net start MySQL267' di PowerShell Administrator / buka Services Windows).`);
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.warn(`👉 Password atau username MySQL di server/.env salah.`);
      console.warn(`👉 Cek kembali DB_USER dan DB_PASSWORD di file server/.env`);
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.warn(`👉 Database '${dbConfig.database}' belum dibuat.`);
      console.warn(`👉 Solusi: Jalankan perintah 'npm run migrate' untuk membuat database dan tabel otomatis.`);
    } else {
      console.warn(`👉 Pastikan MySQL Service/XAMPP sudah aktif pada ${dbConfig.host}:${dbConfig.port}.`);
    }
    console.warn('');
    return false;
  }
};

export const getDbStatus = () => isDbConnected;

// Helper function to execute queries safely
export const query = async (sql, params = []) => {
  if (!pool) {
    throw new Error('MySQL connection pool is not initialized.');
  }
  const [rows] = await pool.execute(sql, params);
  return rows;
};

// Helper for raw queries with multiple statements (like migration SQL scripts)
export const queryRaw = async (sql, params = []) => {
  if (!pool) {
    throw new Error('MySQL connection pool is not initialized.');
  }
  const connection = await pool.getConnection();
  try {
    const [results] = await connection.query(sql, params);
    return results;
  } finally {
    connection.release();
  }
};

export default pool;
