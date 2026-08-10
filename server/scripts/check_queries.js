import { query, testConnection } from '../config/db.js';

const now = () => new Date().toISOString();
(async () => {
  try {
    console.log(now(), 'testConnection start');
    const ok = await testConnection();
    console.log(now(), 'testConnection:', ok);

    console.log(now(), 'SELECT COUNT provinces start');
    const p = await query('SELECT COUNT(*) as cnt FROM provinces');
    console.log(now(), 'SELECT COUNT provinces result:', p[0].cnt);

    console.log(now(), 'SELECT COUNT culinary start');
    const c = await query('SELECT COUNT(*) as cnt FROM culinary');
    console.log(now(), 'SELECT COUNT culinary result:', c[0].cnt);
  } catch (err) {
    console.error(now(), 'error:', err && err.message ? err.message : err);
  } finally {
    process.exit(0);
  }
})();
