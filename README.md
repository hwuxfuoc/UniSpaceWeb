# UniSpace - Your Digital Academic Workspace

UniSpace là một nền tảng **Academic Workspace** dành cho môi trường đại học, kết nối hoạt động quản lý học tập (LMS), giảng dạy và không gian làm việc cá nhân của sinh viên trên cùng một hệ thống. 

Trong môi trường giáo dục đại học, dữ liệu học tập thường bị phân tán ở nhiều nền tảng khác nhau (LMS, ứng dụng ghi chú, lịch, quản lý công việc). UniSpace giải quyết vấn đề này bằng cách tích hợp tất cả vào một không gian duy nhất, đặt **Student Workspace** làm trung tâm, đồng thời phục vụ đắc lực cho hoạt động quản lý của **Administrator** và giảng dạy của **Lecturer**.

Đề tài hướng đến việc áp dụng các công nghệ hiện đại nhất (Full Stack, Containerization, CI/CD, IaC, AI) để xây dựng một sản phẩm có khả năng mở rộng, dễ bảo trì và sẵn sàng triển khai trên Cloud (AWS).

---

## 🎯 Mục tiêu Dự án

- **Chức năng:** Xây dựng một không gian cá nhân giúp sinh viên quản lý TKB, lịch học, bài tập, ghi chú, và tiến độ học tập trên một nền tảng. Đồng thời tích hợp trợ lý ảo **AI Assistant (LLM)** hỗ trợ học tập.
- **Kỹ thuật:** Thiết kế kiến trúc Multi-tier Architecture (Module hóa), chuẩn hóa môi trường bằng Docker, tự động hóa quy trình với CI/CD (GitHub Actions), áp dụng Infrastructure as Code (Terraform) và định hướng Observability.

---

## 🌟 Tính năng nổi bật theo Role

UniSpace được thiết kế với giao diện, chức năng và phân quyền (RBAC) riêng biệt cho ba nhóm người dùng:

### 🎓 Student (Sinh viên)
**Student Workspace** là trọng tâm của hệ thống, cung cấp một không gian làm việc cá nhân toàn diện:
- **Học vụ & Thi cử:** Xem thời khóa biểu, lịch thi, bảng điểm, GPA, điểm rèn luyện, đăng ký thi lại, hoãn thi, phúc khảo.
- **Không gian cá nhân:** Quản lý Công việc (Tasks), Ghi chú (Notes với hỗ trợ Markdown), Lịch cá nhân.
- **Học tập:** Theo dõi và nộp bài tập (Assignment), tải tài liệu môn học, trao đổi trên diễn đàn lớp học phần.
- **Hành chính & Tài chính:** Đăng ký giấy tờ (chứng nhận, bảng điểm), theo dõi học phí, học bổng, thông tin bảo hiểm, đăng ký gửi xe, bảo lưu.
- **Nghiên cứu & Tốt nghiệp:** Theo dõi tiến độ đề tài NCKH, khóa luận tốt nghiệp, nộp đơn xét tốt nghiệp.

### 👨‍🏫 Lecturer (Giảng viên)
- Quản lý danh sách các lớp học phần đang phụ trách, lịch học, lịch thi.
- Upload tài liệu học tập, giao bài tập, đặt deadline, chấm bài và phản hồi trực tiếp.
- Nhập điểm thành phần (chuyên cần, giữa kỳ, cuối kỳ) cho sinh viên.
- Gửi thông báo đến lớp, quản lý và trả lời câu hỏi trên diễn đàn lớp.
- Theo dõi lịch phân công coi thi, xem kết quả khảo sát giảng dạy.
- Đánh giá, chấm điểm đề tài NCKH, khóa luận (với vai trò GVHD).

### 🛡️ Administrator (Quản trị viên)
- Quản lý dữ liệu cốt lõi: Người dùng, Khoa, Ngành, Năm học, Học kỳ, Lớp sinh hoạt.
- Quản lý đào tạo: Chương trình đào tạo (Curriculum), Học phần, Lớp học phần, đăng ký học phần cho sinh viên.
- Quản lý thi cử & Điểm số: Xếp lịch thi, phân công giám thị, nhập điểm rèn luyện.
- Xét duyệt yêu cầu: Đơn thi lại, hoãn thi, phúc khảo, đơn bảo lưu, thôi học, dịch vụ hành chính.
- Theo dõi tài chính & Tốt nghiệp: Xét duyệt học bổng, cập nhật trạng thái học phí và kiểm tra điều kiện tốt nghiệp.

---

## 🛠 Kiến trúc Hệ thống & Technology Stack

Hệ thống được thiết kế theo kiến trúc **Modular / Microservices** với sự phân tách rõ ràng, đảm bảo tính độc lập và dễ mở rộng.

| Thành phần | Công nghệ Sử dụng |
| --- | --- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Zustand, TanStack Query |
| **Backend** | Node.js, Express.js, TypeScript, Prisma ORM, PostgreSQL |
| **AI Service** | FastAPI, Python, Ollama (LLM) |
| **DevOps** | Docker, Docker Compose, GitHub Actions (CI/CD), Terraform |
| **Cloud (Phase 9)** | AWS (Amazon EKS, ECR, ALB, Route 53) |
| **Observability** | Prometheus, Grafana, Alertmanager |

Chi tiết cấu hình, port, và chuẩn API được quy định tại: [Technology Stack (stack.md)](docs/stack.md).

---

## 📂 Cấu trúc Dự án (Monorepo)

```text
UniSpaceWeb/
├── frontend/          # Mã nguồn Frontend (React + Vite)
├── backend/           # Mã nguồn Backend (Node.js + Express + Prisma)
├── ai-service/        # Dịch vụ Trợ lý ảo AI (FastAPI + Python)
├── docs/              # Hệ thống tài liệu chuyên sâu của dự án
├── docker/            # (Tương lai) Các tệp cấu hình Docker, Nginx, Compose
└── scripts/           # (Tương lai) Các script tự động hóa (CI/CD, Deploy)
```

---

## 🚀 Hướng dẫn Cài đặt & Khởi chạy

Để tự thiết lập hệ thống từ đầu trên môi trường local, vui lòng làm theo hướng dẫn chi tiết từng bước tại:
👉 **[Hướng dẫn Khởi tạo dự án (setup.md)](docs/setup.md)**

---

## 📚 Hệ thống Tài liệu (Documentation)

Mọi thành viên/agent tham gia phát triển dự án **bắt buộc phải đọc** các tài liệu trong thư mục `docs/` trước khi bắt đầu code. Đây là nguồn thông tin chân lý (Source of Truth) của hệ thống:

- 📖 **[Tổng quan Dự án (overview.md)](docs/overview.md)**: Chi tiết mục tiêu, kiến trúc tổng thể, danh sách màn hình và Business Rules cốt lõi (tính GPA, xếp loại,...).
- 🏗️ **[Thiết kế Cơ sở dữ liệu (database.md)](docs/database.md)**: Phân tích 12 module nghiệp vụ, Schema các bảng, quan hệ (ERD) và danh sách API cần xây dựng.
- ⚙️ **[Backend Convention (backend.md)](docs/backend.md)**: Quy chuẩn kiến trúc Controller → Service → Repository, xử lý lỗi (Global Error Handler), Zod Validation.
- 🎨 **[Frontend Convention (frontend.md)](docs/frontend.md)**: Quy chuẩn tổ chức Component theo Feature-based, React Router, TanStack Query, Axios Interceptors.
- 🤖 **[Technology Stack (stack.md)](docs/stack.md)**: Công nghệ chính thức, chuẩn RESTful API, luồng xác thực JWT, và biến môi trường.

---

## 🧠 AI Assistant

UniSpace đặc biệt chú trọng việc tích hợp AI để nâng cao trải nghiệm học tập. AI Assistant được phát triển dưới dạng một microservice độc lập (FastAPI), giao tiếp với Backend qua REST API, hỗ trợ:
- **Chatbot học vụ**: Giải đáp thắc mắc về quy chế, môn học, lịch trình.
- **Hỗ trợ học tập**: Tóm tắt tài liệu (PDF/Docx), sinh ghi chú tự động, và lập kế hoạch học tập cá nhân, ứng dụng RAG (Retrieval-Augmented Generation).

---

*Phát triển bởi đội ngũ UniSpace - Hướng tới một không gian học tập số hiện đại và toàn diện.*
