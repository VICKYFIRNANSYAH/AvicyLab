import { seedDatabase } from '../lib/seed';

async function main() {
  try {
    await seedDatabase();
    process.exit(0);
  } catch (err) {
    console.error('Error running seed:', err);
    process.exit(1);
  }
}

main();
