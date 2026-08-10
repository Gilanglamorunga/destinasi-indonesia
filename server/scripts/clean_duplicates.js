import mysql from 'mysql2/promise';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

async function cleanupDuplicates() {
  console.log('--- Cleaning Up Duplicate Rows in Database ---');
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'indonesia_explorer'
    });

    // Clean duplicates based on name/title keeping lowest ID
    const tables = ['destinations', 'culinary', 'biodiversity', 'cultures', 'timeline'];
    
    for (const tbl of tables) {
      const field = tbl === 'timeline' ? 'title' : 'name';
      await connection.query(`
        DELETE t1 FROM ${tbl} t1
        INNER JOIN ${tbl} t2 
        WHERE t1.id > t2.id AND t1.${field} = t2.${field}
      `);
      console.log(`Cleaned duplicates in ${tbl}`);
    }

    // Fix misassigned Ayam Betutu image
    await connection.query(`
      UPDATE culinary SET image_url = '/assets/images/Kuliner Khas Nusantara/ayam betutu.jpg'
      WHERE name LIKE '%Ayam Betutu%' AND image_url LIKE '%coto%'
    `).catch(() => {});

    console.log('✅ Database Cleanup Completed!');
  } catch (err) {
    console.error('Cleanup Error:', err);
  } finally {
    if (connection) await connection.end();
  }
}

cleanupDuplicates();
