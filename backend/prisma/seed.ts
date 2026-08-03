import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

// Khởi tạo driver adapter (yêu cầu của Prisma v7)
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Bắt đầu chạy seed dữ liệu...');

  // 1. Tạo 1 Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@unispace.edu.vn' },
    update: {}, // Nếu đã tồn tại thì không làm gì
    create: {
      email: 'admin@unispace.edu.vn',
      name: 'System Admin',
      role: 'ADMIN',
    },
  });

  console.log('✅ Đã tạo xong Admin:', admin.email);

  // 2. Tạo 1 Student ví dụ
  const student = await prisma.user.upsert({
    where: { email: 'student1@gm.uit.edu.vn' },
    update: {},
    create: {
      email: 'student1@gm.uit.edu.vn',
      name: 'Nguyễn Văn Sinh Viên',
      role: 'STUDENT',
    },
  });

  console.log('✅ Đã tạo xong Student:', student.email);

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('SEED THÀNH CÔNG!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

main()
  .catch((e) => {
    console.error('LỖI KHI SEED DỮ LIỆU:', e);
    process.exit(1);
  })
  .finally(async () => {
    // Luôn nhớ ngắt kết nối sau khi seed xong
    await prisma.$disconnect();
    await pool.end();
  });

