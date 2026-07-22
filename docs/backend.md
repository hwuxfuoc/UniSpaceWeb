# Backend – Cấu trúc & Quy ước

> **Stack:** Node.js · Express.js · TypeScript · Prisma ORM · PostgreSQL
> Xem thêm: [`stack.md`](./stack.md) để biết đầy đủ tech stack và API conventions.

---

## 1. Cấu trúc thư mục

```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts          # Prisma client instance
│   │   ├── jwt.ts               # JWT config (secrets, expiry)
│   │   ├── env.ts               # Zod-validated env variables
│   │   └── multer.ts            # File upload config
│   │
│   ├── controllers/             # Nhận request → gọi service → trả response
│   │   ├── auth.controller.ts
│   │   ├── user.controller.ts
│   │   ├── enrollment.controller.ts
│   │   └── ...
│   │
│   ├── middlewares/
│   │   ├── authenticate.ts      # Kiểm tra JWT access token
│   │   ├── authorize.ts         # Kiểm tra role (ADMIN / LECTURER / STUDENT)
│   │   ├── validate.ts          # Zod validation middleware
│   │   ├── errorHandler.ts      # Global error handler
│   │   └── requestLogger.ts     # Winston HTTP request logging
│   │
│   ├── routes/
│   │   ├── index.ts             # Gộp tất cả routes
│   │   ├── auth.route.ts
│   │   ├── admin/
│   │   │   ├── index.ts
│   │   │   ├── user.route.ts
│   │   │   ├── faculty.route.ts
│   │   │   ├── semester.route.ts
│   │   │   └── ...
│   │   ├── lecturer/
│   │   │   ├── index.ts
│   │   │   ├── class.route.ts
│   │   │   └── ...
│   │   └── student/
│   │       ├── index.ts
│   │       ├── grade.route.ts
│   │       ├── note.route.ts
│   │       └── ...
│   │
│   ├── services/                # Toàn bộ business logic
│   │   ├── auth.service.ts
│   │   ├── user.service.ts
│   │   ├── enrollment.service.ts
│   │   ├── grade.service.ts
│   │   └── ...
│   │
│   ├── repositories/            # Toàn bộ Prisma queries
│   │   ├── user.repository.ts
│   │   ├── enrollment.repository.ts
│   │   ├── grade.repository.ts
│   │   └── ...
│   │
│   ├── validators/              # Zod schemas cho từng request
│   │   ├── auth.validator.ts
│   │   ├── user.validator.ts
│   │   ├── assignment.validator.ts
│   │   └── ...
│   │
│   ├── types/                   # TypeScript interfaces & DTOs
│   │   ├── auth.types.ts
│   │   ├── user.types.ts
│   │   ├── common.types.ts      # Pagination, ApiResponse, etc.
│   │   └── ...
│   │
│   ├── utils/
│   │   ├── asyncHandler.ts      # Wrapper bắt lỗi async
│   │   ├── AppError.ts          # Custom error class
│   │   ├── response.ts          # Response formatter (success/error)
│   │   ├── logger.ts            # Winston logger instance
│   │   └── password.ts          # bcrypt hash/compare
│   │
│   └── app.ts                   # Express setup, global middleware, route mounting
│
├── prisma/
│   ├── schema.prisma            # Toàn bộ Prisma schema
│   ├── migrations/              # Auto-generated migration files
│   └── seed.ts                  # Seed dữ liệu mẫu (admin, lecturer, student)
│
├── tests/
│   ├── unit/                    # Unit tests (service, repository)
│   └── integration/             # Integration tests (API endpoint)
│
├── uploads/                     # File uploads – gitignored
├── logs/                        # Winston log files – gitignored
├── .env
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 2. Kiến trúc xử lý request

Mọi request đều đi theo luồng sau. **Không được bỏ qua bất kỳ tầng nào.**

```
HTTP Request
    ↓
Route (routes/)
    ↓
Middleware (authenticate → authorize → validate)
    ↓
Controller (controllers/)   ← chỉ nhận req/res, gọi service
    ↓
Service (services/)         ← toàn bộ business logic
    ↓
Repository (repositories/)  ← toàn bộ Prisma queries
    ↓
Prisma ORM → PostgreSQL
    ↓
Response (JSON chuẩn)
```

---

## 3. Quy ước từng tầng

### 3.1. Routes

```typescript
// src/routes/student/note.route.ts
import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate';
import { authorize } from '../../middlewares/authorize';
import { validate } from '../../middlewares/validate';
import { createNoteSchema } from '../../validators/note.validator';
import { noteController } from '../../controllers/note.controller';

const router = Router();

router.use(authenticate);
router.use(authorize('STUDENT'));

router.get('/', noteController.getAll);
router.post('/', validate(createNoteSchema), noteController.create);
router.put('/:id', validate(updateNoteSchema), noteController.update);
router.delete('/:id', noteController.remove);

export default router;
```

### 3.2. Controllers

- **Chỉ** nhận request, gọi service, trả response.
- **Không** viết business logic trong controller.
- Dùng `asyncHandler` để bắt lỗi async.

```typescript
// src/controllers/note.controller.ts
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/response';
import { noteService } from '../services/note.service';

export const noteController = {
  getAll: asyncHandler(async (req, res) => {
    const studentId = req.user.profileId;
    const notes = await noteService.getAllByStudent(studentId, req.query);
    res.json(successResponse(notes));
  }),

  create: asyncHandler(async (req, res) => {
    const studentId = req.user.profileId;
    const note = await noteService.create(studentId, req.body);
    res.status(201).json(successResponse(note, 'Tạo ghi chú thành công'));
  }),
};
```

### 3.3. Services

- Toàn bộ **business logic** nằm ở đây.
- Gọi repository để lấy/lưu dữ liệu.
- Throw `AppError` khi có lỗi nghiệp vụ.
- **Không** import Prisma client trực tiếp – chỉ gọi qua repository.

```typescript
// src/services/note.service.ts
import { AppError } from '../utils/AppError';
import { noteRepository } from '../repositories/note.repository';
import type { CreateNoteDto } from '../types/note.types';

export const noteService = {
  async getAllByStudent(studentId: string, query: Record<string, unknown>) {
    return noteRepository.findAllByStudent(studentId, query);
  },

  async create(studentId: string, dto: CreateNoteDto) {
    return noteRepository.create({ ...dto, studentId });
  },

  async update(studentId: string, noteId: string, dto: UpdateNoteDto) {
    const note = await noteRepository.findById(noteId);
    if (!note) throw new AppError(404, 'NOTE_NOT_FOUND', 'Ghi chú không tồn tại');
    if (note.studentId !== studentId) throw new AppError(403, 'FORBIDDEN', 'Không có quyền');
    return noteRepository.update(noteId, dto);
  },
};
```

### 3.4. Repositories

- Toàn bộ **Prisma queries** nằm ở đây.
- Không có business logic.
- Không throw `AppError` – chỉ throw lỗi Prisma nếu có.

```typescript
// src/repositories/note.repository.ts
import { prisma } from '../config/database';
import type { CreateNoteDto } from '../types/note.types';

export const noteRepository = {
  async findAllByStudent(studentId: string, query: any) {
    return prisma.note.findMany({
      where: { studentId, deletedAt: null },
      orderBy: { isPinned: 'desc', updatedAt: 'desc' },
    });
  },

  async findById(id: string) {
    return prisma.note.findUnique({ where: { id, deletedAt: null } });
  },

  async create(data: CreateNoteDto & { studentId: string }) {
    return prisma.note.create({ data });
  },

  async update(id: string, data: Partial<CreateNoteDto>) {
    return prisma.note.update({ where: { id }, data });
  },

  async softDelete(id: string) {
    return prisma.note.update({ where: { id }, data: { deletedAt: new Date() } });
  },
};
```

### 3.5. Validators (Zod)

```typescript
// src/validators/note.validator.ts
import { z } from 'zod';

export const createNoteSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Tiêu đề không được để trống').max(200),
    content: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    isPinned: z.boolean().optional().default(false),
    color: z.string().optional(),
    relatedClassId: z.string().uuid().optional(),
  }),
});

export type CreateNoteDto = z.infer<typeof createNoteSchema>['body'];
```

---

## 4. Utilities quan trọng

### 4.1. AppError

```typescript
// src/utils/AppError.ts
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public errorCode: string,
    message: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}
```

### 4.2. asyncHandler

```typescript
// src/utils/asyncHandler.ts
import { Request, Response, NextFunction } from 'express';

export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
```

### 4.3. Response Formatter

```typescript
// src/utils/response.ts
export const successResponse = <T>(data: T, message = 'Thành công') => ({
  success: true,
  data,
  message,
});

export const paginatedResponse = <T>(
  data: T[],
  meta: { page: number; limit: number; total: number },
) => ({
  success: true,
  data,
  meta: { ...meta, totalPages: Math.ceil(meta.total / meta.limit) },
});
```

### 4.4. Global Error Handler

```typescript
// src/middlewares/errorHandler.ts
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { ZodError } from 'zod';
import logger from '../utils/logger';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  logger.error(err.message, { stack: err.stack });

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: { code: err.errorCode, message: err.message },
    });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Dữ liệu không hợp lệ',
        details: err.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
      },
    });
  }

  res.status(500).json({
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Lỗi server' },
  });
};
```

---

## 5. Prisma Schema – Quy ước

- Tất cả model đều có `createdAt` và `updatedAt`.
- Model cần soft delete thêm `deletedAt DateTime?`.
- Khóa chính dùng `String @id @default(uuid())`.
- Enum định nghĩa ở cấp schema, dùng `@map` nếu cần.

```prisma
// prisma/schema.prisma

model Note {
  id             String    @id @default(uuid())
  studentId      String
  student        StudentProfile @relation(fields: [studentId], references: [id])
  title          String
  content        String?
  tags           String[]
  isPinned       Boolean   @default(false)
  color          String?
  relatedClassId String?
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
  deletedAt      DateTime?

  @@map("notes")
}
```

---

## 6. Seed data

File `prisma/seed.ts` phải tạo đủ dữ liệu mẫu để test:

- 1 Admin
- 2 Lecturer (có LecturerProfile, thuộc khoa)
- 5 Student (có StudentProfile, StudentClass, Enrollment)
- 1 Faculty, 1 Major, 1 Curriculum, 5 Course
- 1 AcademicYear, 1 Semester, 3 Class
- Enrollment cho mỗi Student vào các Class

---

## 7. Scripts npm

```json
{
  "scripts": {
    "dev": "ts-node-dev --respawn src/app.ts",
    "build": "tsc",
    "start": "node dist/app.js",
    "db:migrate": "prisma migrate dev",
    "db:generate": "prisma generate",
    "db:seed": "ts-node prisma/seed.ts",
    "db:studio": "prisma studio",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint src --ext .ts",
    "typecheck": "tsc --noEmit"
  }
}
```
