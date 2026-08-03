# Setup UniSpace

> Yêu cầu: Node >= 20, npm >= 10, PostgreSQL >= 15

---

## Backend

```bash
cd backend
npm install
```

Tạo file `.env` (xem `.env.example` hoặc `setupstep.md` để biết các biến cần thiết).

```bash
# Tạo database PostgreSQL
psql -U postgres -c "CREATE DATABASE unispace;"

# Generate Prisma Client + migrate
npx prisma generate
npx prisma migrate dev --name init

# (Tuỳ chọn) Seed dữ liệu mẫu
npm run db:seed

# Chạy backend
npm run dev
# → http://localhost:3000
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

---

## Lệnh Prisma thường dùng

| Lệnh | Mô tả |
|------|-------|
| `npx prisma generate` | Generate Prisma Client |
| `npx prisma migrate dev` | Tạo & áp dụng migration mới |
| `npx prisma migrate reset` | Reset toàn bộ database |
| `npm run db:seed` | Seed dữ liệu mẫu |
| `npx prisma studio` | Xem database trực quan (`localhost:5555`) |
