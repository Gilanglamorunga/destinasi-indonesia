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
  database: process.env.DB_NAME || 'indonesia_explorer'
};

(async () => {
  let conn;
  try {
    conn = await mysql.createConnection(config);
    const [list] = await conn.query('SHOW FULL PROCESSLIST');
    const myIdRow = await conn.query('SELECT CONNECTION_ID() as id');
    const myId = myIdRow[0][0].id;
    console.log('myId', myId);
    const toKill = list.filter(r => r.Id && r.Id !== myId && (r.Command === 'Query' || r.Command === 'Prepare' || r.Command === 'Execute') && r.Time > 60).map(r => r.Id);
    console.log('toKill', toKill);
    for (const id of toKill) {
      try {
        console.log('KILL', id);
        await conn.query(`KILL ${id}`);
      } catch (e) {
        console.warn('kill failed', id, e.message);
      }
    }
    const [after] = await conn.query('SHOW FULL PROCESSLIST');
    console.log('after count', after.length);
    after.slice(0,50).forEach(r => console.log(r.Id, r.Command, r.Time, r.Info ? r.Info.toString().substring(0,100) : ''));
  } catch (e) {
    console.error('error', e.message || e);
  } finally {
    if (conn) await conn.end();
    process.exit(0);
  }
})();
