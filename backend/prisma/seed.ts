import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Bắt đầu chạy seed dữ liệu...');

  const roleAdmin = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN', description: 'Quản trị viên hệ thống' },
  });

  const roleStudent = await prisma.role.upsert({
    where: { name: 'STUDENT' },
    update: {},
    create: { name: 'STUDENT', description: 'Sinh viên' },
  });

  const roleLecturer = await prisma.role.upsert({
    where: { name: 'LECTURER' },
    update: {},
    create: { name: 'LECTURER', description: 'Giảng viên' },
  });

  console.log('✅ Đã tạo xong các Role:', roleAdmin.name, roleStudent.name, roleLecturer.name);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@unispace.edu.vn' },
    update: {},
    create: {
      email: 'admin@unispace.edu.vn',
      fullName: 'System Admin',
      passwordHash: '$2b$10$wxliGrj/eEWZKKBxF6SHIOugKTvyEbdki7JH4ZWtHjKbH9yVcBlcq', // Admin@123
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: admin.id, roleId: roleAdmin.id } },
    update: {},
    create: { userId: admin.id, roleId: roleAdmin.id },
  });

  console.log('✅ Đã tạo xong Admin:', admin.email);

  const student = await prisma.user.upsert({
    where: { email: 'studenttest@gm.unispace.edu.vn' },
    update: {},
    create: {
      email: 'studenttest@gm.unispace.edu.vn',
      fullName: 'Sinh Viên Test',
      passwordHash: '$2b$10$PQzrbl0NOG7AlIRN1Mw3je7c36emliJncofK8nO/iv1MdDQTIQ/.G', // Student@123
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: student.id, roleId: roleStudent.id } },
    update: {},
    create: { userId: student.id, roleId: roleStudent.id },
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
    await prisma.$disconnect();
    await pool.end();
  });
