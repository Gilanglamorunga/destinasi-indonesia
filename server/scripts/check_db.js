import { query, testConnection } from '../config/db.js';

(async () => {
  try {
    const ok = await testConnection();
    console.log('testConnection:', ok);
    const tables = await query("SHOW TABLES");
    console.log('tables count:', Array.isArray(tables) ? tables.length : typeof tables, tables.slice ? tables.slice(0,20) : tables);
    try {
      const c = await query('SELECT COUNT(*) as cnt FROM culinary');
      console.log('culinary count:', c[0].cnt);
    } catch (e) {
      console.warn('culinary query failed:', e.message);
    }
  } catch (err) {
    console.error('error:', err.message || err);
  } finally {
    process.exit(0);
  }
})();
