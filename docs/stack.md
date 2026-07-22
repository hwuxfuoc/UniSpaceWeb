# UniSpace Technology Stack

## Mục đích

Tài liệu này định nghĩa **Technology Stack chính thức** và **quy ước kỹ thuật** của dự án UniSpace.

Khi thực hiện bất kỳ nhiệm vụ nào, Agent phải ưu tiên sử dụng các công nghệ được quy định trong tài liệu này.

Không được tự ý thay đổi framework, thư viện hoặc công nghệ nếu chưa có yêu cầu.

---

# Frontend

Frontend được phát triển theo kiến trúc hiện đại, ưu tiên khả năng mở rộng, tái sử dụng và dễ bảo trì.

| Thành phần | Công nghệ |
|------------|-----------|
| Framework | React |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Component Library | shadcn/ui |
| Routing | React Router |
| State Management | Zustand |
| Data Fetching | TanStack Query |
| Form Management | React Hook Form |
| Validation | Zod |
| HTTP Client | Axios |

---

# Backend

Backend được phát triển theo kiến trúc RESTful API, tập trung vào khả năng mở rộng, bảo trì và tích hợp.

| Thành phần | Công nghệ |
|------------|-----------|
| Runtime | Node.js |
| Framework | Express.js |
| Language | TypeScript |
| ORM | Prisma ORM |
| Database | PostgreSQL |
| Authentication | JWT + Refresh Token |
| API Documentation | Swagger / OpenAPI |
| File Upload | Multer |
| Logging | Winston |
| Testing | Jest |
| Validation | Zod |

---

# AI Service

AI được triển khai như một dịch vụ độc lập và chỉ giao tiếp với Backend thông qua REST API.

| Thành phần | Công nghệ |
|------------|-----------|
| Framework | FastAPI |
| Language | Python |
| LLM Runtime | Ollama |
| Model Interface | OpenAI Compatible API |

> AI Service không được truy cập trực tiếp Database.

---

# DevOps

Các công nghệ được sử dụng trong quá trình phát triển, triển khai và vận hành.

| Thành phần | Công nghệ |
|------------|-----------|
| Containerization | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Infrastructure as Code | Terraform |
| Reverse Proxy | Nginx |
| Monitoring | Prometheus, Grafana |
| Container Orchestration | Kubernetes |
| Cloud Platform | AWS |

---

# Cấu trúc thư mục dự án

## Tổng quan Monorepo

```
UniSpaceWeb/
├── frontend/          # React + TypeScript + Vite
├── backend/           # Node.js + Express + TypeScript
├── ai-service/        # FastAPI + Python
├── docs/              # Tài liệu dự án
├── docker-compose.yml
└── README.md
```

## Chi tiết từng thành phần

Cấu trúc thư mục chi tiết, quy ước code và ví dụ triển khai được mô tả trong các tài liệu riêng:

| Tài liệu | Nội dung |
|----------|---------|
| [`docs/backend.md`](./backend.md) | Cấu trúc `backend/`, kiến trúc Controller→Service→Repository, code examples, Prisma conventions |
| [`docs/frontend.md`](./frontend.md) | Cấu trúc `frontend/`, feature-based organization, TanStack Query, Zustand, Axios interceptors |

## AI Service (`ai-service/`)

```
ai-service/
├── app/
│   ├── api/
│   │   └── v1/
│   │       └── chat.py      # Chat endpoint
│   ├── core/                # Config, settings (Pydantic BaseSettings)
│   ├── models/              # Pydantic request/response models
│   ├── services/            # LLM integration logic
│   └── main.py              # FastAPI app entry point
├── .env
├── .env.example
└── requirements.txt
```

---

# Cấu hình cổng (Port Configuration)

| Service | Port | URL |
|---------|------|-----|
| Frontend (Vite dev) | 5173 | `http://localhost:5173` |
| Backend (Express) | 3000 | `http://localhost:3000` |
| AI Service (FastAPI) | 8000 | `http://localhost:8000` |
| PostgreSQL | 5432 | `localhost:5432` |
| pgAdmin (tuỳ chọn) | 5050 | `http://localhost:5050` |

---

# Biến môi trường (Environment Variables)

## Backend – `backend/.env`

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/unispace

# JWT
JWT_ACCESS_SECRET=your_access_secret_here
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# CORS
FRONTEND_URL=http://localhost:5173

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760

# AI Service
AI_SERVICE_URL=http://localhost:8000

# Logging
LOG_LEVEL=debug
```

## Frontend – `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_APP_NAME=UniSpace
```

## AI Service – `ai-service/.env`

```env
PORT=8000
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3
BACKEND_URL=http://localhost:3000
```

---

# Chuẩn API

## Base URL

```
/api/v1
```

## Phân vùng theo Role

| Prefix | Dành cho | Ví dụ |
|--------|----------|-------|
| `/api/v1/auth/` | Public (không cần auth) | `/api/v1/auth/login` |
| `/api/v1/admin/` | Admin only | `/api/v1/admin/users` |
| `/api/v1/lecturer/` | Lecturer only | `/api/v1/lecturer/classes` |
| `/api/v1/student/` | Student only | `/api/v1/student/grades` |
| `/api/v1/shared/` | Nhiều role | `/api/v1/shared/notifications` |

## Quy ước Endpoint

- Resource name: **số nhiều**, **kebab-case**
- Không dùng động từ trong URL (dùng HTTP method thay thế)

```
GET    /api/v1/admin/users                  # Danh sách users
GET    /api/v1/admin/users/:id              # Chi tiết một user
POST   /api/v1/admin/users                  # Tạo user mới
PUT    /api/v1/admin/users/:id              # Cập nhật toàn bộ
PATCH  /api/v1/admin/users/:id              # Cập nhật một phần
DELETE /api/v1/admin/users/:id              # Xóa user

GET    /api/v1/student/enrollments          # Danh sách môn đã đăng ký
GET    /api/v1/lecturer/classes/:id/students # Danh sách SV trong lớp
POST   /api/v1/student/exam-retakes         # Đăng ký thi lại
```

## Query Parameters chuẩn

```
?page=1&limit=20        # Phân trang
?search=keyword         # Tìm kiếm
?sort=createdAt&order=desc  # Sắp xếp
?semesterId=...         # Lọc theo học kỳ
```

## Format Response chuẩn

### Thành công – Single item
```json
{
  "success": true,
  "data": { ... },
  "message": "Thành công"
}
```

### Thành công – Danh sách có phân trang
```json
{
  "success": true,
  "data": [ ... ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Lỗi
```json
{
  "success": false,
  "error": {
    "code": "USER_NOT_FOUND",
    "message": "Người dùng không tồn tại",
    "details": []
  }
}
```

### Lỗi Validation
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dữ liệu không hợp lệ",
    "details": [
      { "field": "email", "message": "Email không đúng định dạng" }
    ]
  }
}
```

## HTTP Status Codes

| Code | Ý nghĩa | Dùng khi |
|------|---------|---------|
| 200 | OK | GET, PUT, PATCH thành công |
| 201 | Created | POST tạo mới thành công |
| 204 | No Content | DELETE thành công |
| 400 | Bad Request | Validation error, request sai |
| 401 | Unauthorized | Chưa đăng nhập, token hết hạn |
| 403 | Forbidden | Không có quyền thực hiện |
| 404 | Not Found | Không tìm thấy resource |
| 409 | Conflict | Dữ liệu đã tồn tại (email trùng...) |
| 500 | Internal Server Error | Lỗi server không xác định |

---

# Luồng Authentication (JWT)

```
1. POST /api/v1/auth/login
   Body: { email, password }
   Response: { accessToken } + Set-Cookie: refreshToken (HttpOnly)

2. Mọi request cần auth:
   Header: Authorization: Bearer <accessToken>

3. Access Token hết hạn (server trả 401):
   POST /api/v1/auth/refresh
   Cookie: refreshToken (tự động gửi)
   Response: { accessToken } mới

4. Logout:
   POST /api/v1/auth/logout
   → Server xóa refreshToken khỏi DB + clear cookie
```

### Chi tiết Token

| Token | Thời hạn | Lưu ở đâu |
|-------|----------|-----------|
| Access Token | 15 phút | Memory / Zustand store |
| Refresh Token | 7 ngày | HttpOnly Cookie |

### Role-based Middleware

```typescript
// Kiểm tra đăng nhập
router.use(authenticate);

// Kiểm tra quyền Admin
router.use(authorize('ADMIN'));

// Kiểm tra quyền nhiều role
router.use(authorize('ADMIN', 'LECTURER'));
```

---

# Quy tắc sử dụng

## Tuân thủ Technology Stack

Luôn ưu tiên sử dụng các công nghệ được định nghĩa trong tài liệu này.

Không tự ý thay đổi framework, thư viện hoặc công nghệ nếu chưa được phê duyệt.

---

## Hạn chế thêm Dependency

Ưu tiên tận dụng các thư viện đã có trong dự án.

Chỉ đề xuất thư viện mới khi thật sự cần thiết và phải giải thích rõ lý do sử dụng.

---

## Không thay thế công nghệ

Không tự ý thay thế các công nghệ đã thống nhất.

Ví dụ:

- React → Vue
- Express.js → NestJS
- Prisma ORM → TypeORM
- PostgreSQL → MongoDB

Mọi thay đổi Technology Stack đều phải được phê duyệt trước khi thực hiện.

---

## Tuân thủ Best Practices

### Frontend

- Component-based Architecture
- Feature-based Organization
- Reusable Components
- Custom Hooks cho data fetching và side effects
- Separation of Concerns (UI tách khỏi logic)
- TanStack Query cho mọi API call
- Zustand chỉ cho global state

### Backend

- RESTful API Design
- Controller → Service → Repository Architecture
- asyncHandler cho mọi async controller
- Zod validation ở middleware trước khi vào controller
- Winston logging cho mọi request và lỗi
- Swagger docs cho mọi endpoint

### AI Service

- Modular Architecture
- API-first Design
- Independent Service
- Loose Coupling

---

## Thiết kế theo hướng mở rộng

Mọi tính năng mới cần được thiết kế theo hướng:

- Dễ mở rộng.
- Dễ bảo trì.
- Có khả năng tái sử dụng.
- Đảm bảo hiệu năng.
- Phù hợp với kiến trúc hiện tại.

Không triển khai các giải pháp mang tính tạm thời nếu có thể thiết kế theo hướng lâu dài.

---

## Thay đổi Technology Stack

Nếu một yêu cầu cần sử dụng công nghệ ngoài danh sách trên:

- Không được tự ý triển khai.
- Phải giải thích lý do.
- Đề xuất phương án thay thế (nếu có).
- Chờ phê duyệt trước khi thực hiện.