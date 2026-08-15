const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(process.cwd(), '.env');
const envConfig = dotenv.parse(fs.readFileSync(envPath));

console.log('--- Syncing all .env variables to Vercel ---');

const environments = ['production', 'preview', 'development'];

for (const [key, val] of Object.entries(envConfig)) {
  if (!val || key.startsWith('#')) continue;
  console.log(`\nConfiguring: ${key}...`);

  for (const env of environments) {
    // Remove if exists
    spawnSync('npx', ['vercel', 'env', 'rm', key, env, '-y'], {
      shell: true,
      stdio: 'ignore',
    });

    // Add new value
    const proc = spawnSync('npx', ['vercel', 'env', 'add', key, env], {
      input: val.trim() + '\n',
      shell: true,
      encoding: 'utf-8',
    });

    if (proc.status === 0) {
      console.log(`  ✓ ${env}: OK`);
    } else {
      console.log(`  ⚠ ${env}:`, (proc.stderr || proc.stdout || '').trim());
    }
  }
}

console.log('\n--- Sync to Vercel Completed! ---');
