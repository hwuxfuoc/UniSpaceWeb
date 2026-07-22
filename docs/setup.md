# Hướng dẫn Khởi tạo dự án từ đầu

> Tài liệu này hướng dẫn **thủ công từng bước** để setup dự án UniSpace **từ đầu, chưa có gì**.
> Đọc kỹ trước khi chạy lệnh nào.

---

## Yêu cầu cài đặt trước (Prerequisites)

Kiểm tra các công cụ sau đã được cài chưa:

```bash
node -v        # Cần >= 20.0.0
npm -v         # Cần >= 10.0.0
git --version  # Bất kỳ phiên bản nào
psql --version # PostgreSQL >= 15
```

Nếu chưa có:
- **Node.js**: https://nodejs.org (tải bản LTS)
- **PostgreSQL**: https://www.postgresql.org/download

---

## Cấu trúc monorepo sẽ tạo

Sau khi hoàn thành, dự án sẽ có cấu trúc:

```
UniSpaceWeb/
├── frontend/          ← React + TypeScript + Vite
├── backend/           ← Node.js + Express + TypeScript + Prisma
├── ai-service/        ← FastAPI + Python (chưa setup trong tài liệu này)
├── docs/              ← Tài liệu dự án
└── README.md
```

---

## Bước 1 – Khởi tạo Backend

### 1.1. Di chuyển vào thư mục backend

```bash
cd backend
```

### 1.2. Khởi tạo dự án Node.js

> ⚠️ **Bước này bắt buộc nếu chưa có `package.json`**

```bash
npm init -y
```

> Lệnh này tạo file `package.json` với cấu hình mặc định.
> Cờ `-y` tự động trả lời "yes" cho tất cả câu hỏi, không cần nhập thủ công.

### 1.3. Cài đặt TypeScript và công cụ build

```bash
npm install --save-dev typescript ts-node-dev @types/node
```

Khởi tạo file cấu hình TypeScript:

```bash
npx tsc --init
```

Sau đó mở `tsconfig.json` và đảm bảo có các cấu hình sau:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 1.4. Cài đặt Express và các dependencies chính

```bash
npm install express cors helmet morgan dotenv bcryptjs jsonwebtoken multer
npm install --save-dev @types/express @types/cors @types/morgan @types/bcryptjs @types/jsonwebtoken @types/multer
```

### 1.5. Cài đặt Prisma

```bash
npm install @prisma/client
npm install --save-dev prisma
```

Khởi tạo Prisma:

```bash
npx prisma init
```

> Lệnh này tạo:
> - `prisma/schema.prisma` – file định nghĩa schema database
> - `.env` – file biến môi trường (tự động tạo)

### 1.6. Tạo cấu trúc thư mục src

```bash
mkdir src
mkdir src\controllers
mkdir src\routes
mkdir src\middleware
mkdir src\utils
mkdir src\types
```

> Trên Linux/macOS dùng `/` thay vì `\`.

### 1.7. Thêm scripts vào `package.json`

Mở `package.json` và thêm phần `scripts`:

```json
{
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src/**/*.ts",
    "db:seed": "ts-node-dev prisma/seed.ts"
  }
}
```

### 1.8. Cấu hình file `.env`

File `.env` đã được tạo tự động ở bước 1.5. Mở và điền các giá trị:

```env
PORT=3000
NODE_ENV=development

# Thay bằng thông tin PostgreSQL của bạn
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/unispace

# Tự đặt chuỗi bí mật (ít nhất 32 ký tự)
JWT_ACCESS_SECRET=change_this_to_a_random_secret_min_32_chars
JWT_REFRESH_SECRET=change_this_to_another_random_secret_min_32

JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

FRONTEND_URL=http://localhost:5173
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
AI_SERVICE_URL=http://localhost:8000
LOG_LEVEL=debug
```

Tạo file `.env.example` (commit lên git, không chứa giá trị thật):

```bash
copy .env .env.example
```

> ⚠️ **Không commit file `.env`** – thêm vào `.gitignore`:
> ```
> .env
> node_modules/
> dist/
> ```

---

## Bước 2 – Tạo Database PostgreSQL

### 2.1. Mở psql và tạo database

```bash
psql -U postgres
```

Trong psql, chạy:

```sql
CREATE DATABASE unispace;
\q
```

### 2.2. Kiểm tra kết nối

```bash
psql -U postgres -d unispace
```

Nếu vào được → kết nối thành công. Thoát:

```sql
\q
```

---

## Bước 3 – Định nghĩa Schema và Khởi tạo Prisma

### 3.1. Định nghĩa schema trong `prisma/schema.prisma`

Mở file `prisma/schema.prisma` và cấu hình datasource:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

> Thêm các model (User, Course, v.v.) vào file này theo thiết kế database.

### 3.2. Generate Prisma Client từ schema

```bash
npx prisma generate
```

> Lệnh này đọc `prisma/schema.prisma` và **tự động sinh TypeScript types** vào `node_modules/@prisma/client`.
> Sau bước này bạn mới dùng được `prisma.user.findMany()` trong code.

### 3.3. Chạy migration tạo bảng trong database

```bash
npx prisma migrate dev --name init
```

> Lệnh này:
> 1. Đọc `prisma/schema.prisma`
> 2. So sánh với database hiện tại
> 3. Tạo file migration trong `prisma/migrations/`
> 4. Áp dụng migration → tạo tất cả bảng trong PostgreSQL

Kết quả thành công sẽ hiện:

```
✔ Generated Prisma Client
Your database is now in sync with your Prisma schema.
```

### 3.4. (Tuỳ chọn) Xem database qua giao diện trực quan

```bash
npx prisma studio
```

> Mở trình duyệt tại `http://localhost:5555` – giao diện giống MongoDB Compass nhưng cho PostgreSQL.

---

## Bước 4 – Seed dữ liệu mẫu

```bash
npm run db:seed
```

> Lệnh này chạy `prisma/seed.ts` để tạo dữ liệu mẫu:
> - 1 Admin
> - 2 Giảng viên
> - 5 Sinh viên
> - 1 Khoa, 1 Ngành, 1 CTĐT, 5 Học phần
> - 1 Năm học, 1 Học kỳ, 3 Lớp học phần
> - Enrollment cho tất cả sinh viên

Sau khi seed thành công, terminal hiển thị:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ADMIN:    admin@unispace.edu.vn / Admin@123456
LECTURER: lecturer1@unispace.edu.vn / Lecturer@123456
STUDENT:  student1@gm.uit.edu.vn / Student@123456
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Bước 5 – Chạy Backend (Development)

```bash
npm run dev
```

> Sử dụng `ts-node-dev` để chạy TypeScript trực tiếp, tự động restart khi code thay đổi.

Kết quả:

```
🚀 UniSpace Backend running on http://localhost:3000
📝 Environment: development
```

Kiểm tra hoạt động:

```bash
curl http://localhost:3000/health
```

Kết quả mong đợi:

```json
{ "success": true, "message": "UniSpace API is running" }
```

---

## Bước 6 – Khởi tạo Frontend

### 6.1. Mở terminal mới, quay về thư mục gốc

```bash
cd ..
```

### 6.2. Tạo dự án Vite + React + TypeScript

```bash
npm create vite@latest frontend -- --template react-ts
```

> Lệnh này tạo thư mục `frontend/` với toàn bộ cấu trúc Vite + React + TypeScript.

### 6.3. Di chuyển vào thư mục frontend và cài dependencies

```bash
cd frontend
npm install
```

### 6.4. Cài thêm các thư viện cần thiết

```bash
npm install axios react-router-dom
npm install --save-dev @types/react @types/react-dom
```

### 6.5. Tạo file biến môi trường

Tạo file `.env` trong thư mục `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_APP_NAME=UniSpace
```

Tạo `.env.example`:

```bash
copy .env .env.example
```

### 6.6. Chạy Frontend (Development)

```bash
npm run dev
```

Mở trình duyệt tại: `http://localhost:5173`

---

## Tóm tắt toàn bộ lệnh theo thứ tự

```bash
# ── BACKEND ──────────────────────────────────────────────────────
cd backend
npm init -y                                  # Khởi tạo package.json
npm install --save-dev typescript ts-node-dev @types/node
npx tsc --init                               # Tạo tsconfig.json
npm install express cors helmet morgan dotenv bcryptjs jsonwebtoken multer
npm install --save-dev @types/express @types/cors @types/morgan @types/bcryptjs @types/jsonwebtoken @types/multer
npm install @prisma/client
npm install --save-dev prisma
npx prisma init                              # Tạo prisma/schema.prisma và .env
# → Điền DATABASE_URL và JWT secrets vào .env
# → Định nghĩa models trong prisma/schema.prisma
# → Thêm scripts vào package.json
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev

# ── FRONTEND (terminal mới) ───────────────────────────────────────
cd ..
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install axios react-router-dom
# → Tạo file .env với VITE_API_BASE_URL
npm run dev
```

---

## Scripts npm hữu ích (Backend)

| Lệnh | Mô tả |
|------|-------|
| `npm run dev` | Chạy backend development mode |
| `npm run build` | Build TypeScript → JavaScript |
| `npm run typecheck` | Kiểm tra TypeScript không lỗi |
| `npm run lint` | Kiểm tra ESLint |
| `npx prisma generate` | Generate Prisma Client từ schema |
| `npx prisma migrate dev` | Tạo và áp dụng migration mới |
| `npx prisma migrate reset` | Reset database và chạy lại toàn bộ migration |
| `npm run db:seed` | Chạy seed dữ liệu mẫu |
| `npx prisma studio` | Mở giao diện xem database |

---

## Giải thích nhanh về Prisma (so với MongoDB/Mongoose)

| MongoDB + Mongoose | PostgreSQL + Prisma |
|--------------------|---------------------|
| `models/user.js` (file model riêng) | `prisma/schema.prisma` (tất cả model trong 1 file) |
| `mongoose.connect(uri)` | `DATABASE_URL` trong `.env` |
| `User.find()` | `prisma.user.findMany()` |
| `new User({}).save()` | `prisma.user.create({ data: {} })` |
| `User.findByIdAndUpdate()` | `prisma.user.update({ where: {id}, data: {} })` |
| Không cần migration | `prisma migrate dev` mỗi khi đổi schema |
| `mongoose.Schema({...})` | Model trong `schema.prisma` |
