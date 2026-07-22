# Frontend – Cấu trúc & Quy ước

> **Stack:** React · TypeScript · Vite · Tailwind CSS · shadcn/ui · Zustand · TanStack Query · Axios
> Xem thêm: [`stack.md`](./stack.md) để biết đầy đủ tech stack và API conventions.

---

## 1. Cấu trúc thư mục

```
frontend/
├── public/
│   └── favicon.ico
│
├── src/
│   ├── assets/                    # Hình ảnh, font, icon tĩnh
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components – KHÔNG chỉnh sửa trực tiếp
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   └── shared/                # Custom components dùng lại toàn app
│   │       ├── PageHeader.tsx
│   │       ├── DataTable.tsx
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       ├── ConfirmDialog.tsx
│   │       └── ...
│   │
│   ├── features/                  # Tổ chức theo feature/module
│   │   ├── auth/
│   │   │   ├── components/        # UI components của feature này
│   │   │   │   └── LoginForm.tsx
│   │   │   ├── hooks/             # Custom hooks
│   │   │   │   └── useLogin.ts
│   │   │   ├── pages/             # Route-level pages
│   │   │   │   └── LoginPage.tsx
│   │   │   ├── api/               # Axios calls
│   │   │   │   └── auth.api.ts
│   │   │   └── types/             # TypeScript types của feature
│   │   │       └── auth.types.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── components/
│   │   │   │   ├── GpaChart.tsx
│   │   │   │   ├── TodaySchedule.tsx
│   │   │   │   ├── StatCard.tsx
│   │   │   │   └── AdvisorCard.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useDashboard.ts
│   │   │   ├── pages/
│   │   │   │   └── DashboardPage.tsx
│   │   │   └── api/
│   │   │       └── dashboard.api.ts
│   │   │
│   │   ├── schedule/              # Thời khóa biểu
│   │   ├── grades/                # Bảng điểm
│   │   ├── assignments/           # Bài tập
│   │   ├── materials/             # Tài liệu lớp học
│   │   ├── notes/                 # Ghi chú cá nhân
│   │   ├── tasks/                 # Công việc cá nhân
│   │   ├── calendar/              # Lịch cá nhân
│   │   ├── exam-schedule/         # Lịch thi
│   │   ├── exam-retake/           # Đăng ký thi lại
│   │   ├── grade-review/          # Phúc khảo
│   │   ├── finance/               # Học phí, học bổng
│   │   ├── service-request/       # Giấy tờ dịch vụ
│   │   ├── insurance/             # Bảo hiểm
│   │   ├── parking/               # Gửi xe
│   │   ├── forum/                 # Diễn đàn lớp học
│   │   ├── notifications/         # Thông báo
│   │   ├── profile/               # Hồ sơ cá nhân
│   │   ├── certification/         # Chứng chỉ đầu ra
│   │   ├── thesis/                # Khóa luận
│   │   ├── research/              # NCKH
│   │   ├── graduation/            # Xét tốt nghiệp
│   │   │
│   │   └── admin/                 # Admin-only features
│   │       ├── users/
│   │       ├── faculties/
│   │       ├── semesters/
│   │       ├── classes/
│   │       └── ...
│   │
│   ├── hooks/                     # Global custom hooks (dùng ở nhiều feature)
│   │   ├── useDebounce.ts
│   │   ├── usePagination.ts
│   │   └── useLocalStorage.ts
│   │
│   ├── lib/                       # Cấu hình thư viện bên thứ ba
│   │   ├── axios.ts               # Axios instance + interceptors
│   │   └── query-client.ts        # TanStack Query client config
│   │
│   ├── router/
│   │   ├── index.tsx              # createBrowserRouter config
│   │   ├── ProtectedRoute.tsx     # HOC kiểm tra auth + role
│   │   └── routes.ts              # Định nghĩa tất cả route paths
│   │
│   ├── stores/                    # Zustand global stores
│   │   ├── auth.store.ts          # User info, token, role
│   │   └── ui.store.ts            # Sidebar state, theme, etc.
│   │
│   ├── types/                     # Global TypeScript types
│   │   ├── api.types.ts           # ApiResponse, PaginatedResponse
│   │   └── common.types.ts        # Shared enums, utility types
│   │
│   ├── utils/                     # Pure utility functions
│   │   ├── format.utils.ts        # Format ngày, tiền, điểm
│   │   ├── gpa.utils.ts           # Tính GPA, xếp loại
│   │   └── cn.ts                  # className helper (clsx + tailwind-merge)
│   │
│   ├── App.tsx                    # Root component, QueryClientProvider, Router
│   └── main.tsx                   # React DOM render
│
├── .env
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
└── components.json                # shadcn/ui config
```

---

## 2. Quy ước Feature-based Organization

Mỗi feature là một thư mục **tự chứa** gồm 4-5 thư mục con:

```
features/{feature-name}/
├── components/   UI components chỉ dùng trong feature này
├── hooks/        Custom hooks (data fetching, logic)
├── pages/        Route-level page components
├── api/          Axios API calls
└── types/        TypeScript types/interfaces
```

**Nguyên tắc:**
- Component chỉ dùng trong 1 feature → đặt trong `features/{feature}/components/`
- Component dùng ở nhiều feature → đặt trong `components/shared/`
- shadcn/ui components → **không chỉnh sửa**, chỉ import từ `components/ui/`

---

## 3. Quy ước từng thành phần

### 3.1. Page Component

Page = component ở cấp route, không chứa logic phức tạp.

```tsx
// features/grades/pages/GradesPage.tsx
import { useGrades } from '../hooks/useGrades';
import { GradeTable } from '../components/GradeTable';
import { SemesterFilter } from '../components/SemesterFilter';
import { PageHeader } from '@/components/shared/PageHeader';

export default function GradesPage() {
  const { grades, isLoading, selectedSemester, setSelectedSemester } = useGrades();

  return (
    <div className="space-y-6">
      <PageHeader title="Bảng điểm" />
      <SemesterFilter value={selectedSemester} onChange={setSelectedSemester} />
      <GradeTable data={grades} isLoading={isLoading} />
    </div>
  );
}
```

### 3.2. Custom Hook (Data Fetching)

Dùng **TanStack Query** cho mọi API call. Đặt trong `hooks/` của feature.

```typescript
// features/grades/hooks/useGrades.ts
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gradeApi } from '../api/grade.api';

export function useGrades() {
  const [selectedSemesterId, setSelectedSemesterId] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['grades', selectedSemesterId],
    queryFn: () => gradeApi.getAll({ semesterId: selectedSemesterId }),
    enabled: true,
  });

  return {
    grades: data?.data ?? [],
    isLoading,
    error,
    selectedSemesterId,
    setSelectedSemesterId,
  };
}
```

### 3.3. API Layer

Dùng **Axios instance** từ `lib/axios.ts`. Không gọi `fetch` trực tiếp.

```typescript
// features/grades/api/grade.api.ts
import { api } from '@/lib/axios';
import type { ApiResponse, PaginatedResponse } from '@/types/api.types';
import type { Grade } from '../types/grade.types';

export const gradeApi = {
  getAll: (params?: { semesterId?: string | null }) =>
    api.get<ApiResponse<Grade[]>>('/student/grades', { params }).then((r) => r.data),

  getGpaHistory: () =>
    api.get<ApiResponse<GpaRecord[]>>('/student/gpa').then((r) => r.data),
};
```

### 3.4. Zustand Store (Global State)

Chỉ dùng Zustand cho state **thực sự global** (auth, theme...). Dữ liệu server → TanStack Query.

```typescript
// stores/auth.store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser } from '@/types/common.types';

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  setAuth: (user: AuthUser, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      setAuth: (user, accessToken) => set({ user, accessToken }),
      clearAuth: () => set({ user: null, accessToken: null }),
    }),
    { name: 'auth-storage' },
  ),
);
```

### 3.5. Axios Instance + Auto Refresh Token

```typescript
// lib/axios.ts
import axios from 'axios';
import { useAuthStore } from '@/stores/auth.store';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true, // Gửi cookie (refresh token)
});

// Gắn access token vào mọi request
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto refresh khi 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !error.config._retry) {
      error.config._retry = true;
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
        {},
        { withCredentials: true },
      );
      useAuthStore.getState().setAuth(useAuthStore.getState().user!, data.data.accessToken);
      error.config.headers.Authorization = `Bearer ${data.data.accessToken}`;
      return api(error.config);
    }
    return Promise.reject(error);
  },
);
```

---

## 4. Protected Routes

```tsx
// router/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth.store';

interface Props {
  allowedRoles?: ('ADMIN' | 'LECTURER' | 'STUDENT')[];
}

export function ProtectedRoute({ allowedRoles }: Props) {
  const { user } = useAuthStore();

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
```

```tsx
// router/index.tsx
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import LoginPage from '@/features/auth/pages/LoginPage';
import StudentLayout from '@/layouts/StudentLayout';
import DashboardPage from '@/features/dashboard/pages/DashboardPage';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <ProtectedRoute allowedRoles={['STUDENT']} />,
    children: [
      {
        element: <StudentLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/grades', element: <GradesPage /> },
          // ...
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={['ADMIN']} />,
    children: [
      // Admin routes...
    ],
  },
]);
```

---

## 5. React Hook Form + Zod

```tsx
// features/notes/components/CreateNoteForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { noteApi } from '../api/note.api';

const schema = z.object({
  title: z.string().min(1, 'Tiêu đề không được để trống'),
  content: z.string().optional(),
  isPinned: z.boolean().default(false),
});

type FormData = z.infer<typeof schema>;

export function CreateNoteForm({ onSuccess }: { onSuccess: () => void }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: noteApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      onSuccess();
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
      <input {...register('title')} placeholder="Tiêu đề" />
      {errors.title && <p>{errors.title.message}</p>}
      <button type="submit" disabled={mutation.isPending}>Tạo</button>
    </form>
  );
}
```

---

## 6. Quy tắc sử dụng shadcn/ui

- **Không chỉnh sửa** file trong `components/ui/` – đây là code được generate.
- Chỉ thêm component mới bằng lệnh `npx shadcn-ui@latest add {component}`.
- Wrap shadcn/ui nếu cần custom behavior → tạo component mới trong `components/shared/`.

```tsx
// ✅ Đúng – Wrap để custom
// components/shared/ConfirmDialog.tsx
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog';

// ❌ Sai – Sửa trực tiếp file trong components/ui/
```

---

## 7. Global Types

```typescript
// types/api.types.ts
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

```typescript
// types/common.types.ts
export type UserRole = 'ADMIN' | 'LECTURER' | 'STUDENT';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  profileId: string;    // StudentProfile.id hoặc LecturerProfile.id
  avatarUrl: string | null;
}
```

---

## 8. Utility Functions

```typescript
// utils/format.utils.ts
export const formatDate = (date: string | Date, locale = 'vi-VN') =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(date));

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

export const formatGpa = (gpa: number) => gpa.toFixed(2);
```

```typescript
// utils/gpa.utils.ts
export const getGpaClassification = (gpa: number): string => {
  if (gpa >= 3.6) return 'Xuất sắc';
  if (gpa >= 3.2) return 'Giỏi';
  if (gpa >= 2.5) return 'Khá';
  if (gpa >= 2.0) return 'Trung bình';
  return 'Yếu';
};

export const scoreToGpa = (score: number): number => {
  if (score >= 8.5) return 4.0;
  if (score >= 8.0) return 3.5;
  if (score >= 7.0) return 3.0;
  if (score >= 6.5) return 2.5;
  if (score >= 5.5) return 2.0;
  if (score >= 5.0) return 1.5;
  if (score >= 4.0) return 1.0;
  return 0.0;
};
```

---

## 9. Scripts npm

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext .ts,.tsx",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write src"
  }
}
```
