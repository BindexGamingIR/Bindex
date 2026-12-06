
const fs = require('fs');

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_KEY;

if (!url || !key) {
  throw new Error('Missing Supabase environment variables');
}

const config = `window.BINDEX_CONFIG = Object.freeze({
  SUPABASE_URL: ${JSON.stringify(url)},
  SUPABASE_KEY: ${JSON.stringify(key)}
});`;

fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/build-config.js', config);
