
const fs = require('fs');

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_KEY;

if (!url || !key) {
  throw new Error('Missing Supabase environment variables');
}

const config = {
  SUPABASE_URL: url,
  SUPABASE_KEY: key
};

fs.writeFileSync(
  'build-config.js',
  'window.BINDEX_CONFIG = Object.freeze(' +
  JSON.stringify(config) +
  ');',
  'utf8'
);
