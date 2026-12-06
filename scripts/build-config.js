
const fs = require('fs');
const path = require('path');

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_KEY;

if (!url || !key) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_KEY');
}

const config = `window.BINDEX_CONFIG = Object.freeze({
  SUPABASE_URL: ${JSON.stringify(url)},
  SUPABASE_KEY: ${JSON.stringify(key)}
});`;

const outputPath = path.join(process.cwd(), 'build-config.js');

fs.writeFileSync(outputPath, config, 'utf8');

console.log('BINDEX Supabase config generated successfu
            lly.');
