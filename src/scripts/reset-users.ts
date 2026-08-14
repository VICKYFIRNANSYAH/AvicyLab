import prisma from '../lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  console.log('--- Cleaning all existing users & resetting account database ---');

  // 1. Delete dependent relations
  await prisma.activityLog.deleteMany({});
  await prisma.quizAttempt.deleteMany({});
  await prisma.enrollment.deleteMany({});
  await prisma.classRoom.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('--- All old users successfully removed ---');

  // 2. Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('REDACTED', salt);

  // 3. Create Admin User
  const admin = await prisma.user.create({
    data: {
      name: 'MUHAMMAD VICKY FIRNANSYAH',
      email: 'firnansyah15@gmail.com',
      password: hashedPassword,
      role: 'ADMIN',
      isActive: true,
    },
  });

  console.log('--- Admin Account Created Successfully! ---');
  console.log({
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  });
}

main()
  .catch((e) => {
    console.error('Error resetting users:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
