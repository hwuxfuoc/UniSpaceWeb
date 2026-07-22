# Thiết kế Cơ sở dữ liệu (Database Design)

> **Công nghệ:** PostgreSQL · Prisma ORM
> Tất cả bảng đều có `createdAt`, `updatedAt`.
> Các bản ghi quan trọng áp dụng Soft Delete (`deletedAt`).

---

## 1. Phân tích yêu cầu

Dựa trên tài liệu hệ thống và phân tích portal thực tế của UIT (`portal.uit.edu.vn`), cơ sở dữ liệu UniSpace cần hỗ trợ đầy đủ **12 module nghiệp vụ** sau:

| # | Module | Mô tả |
|---|--------|--------|
| 1 | **Người dùng & Phân quyền** | Auth, RBAC, hồ sơ sinh viên/giảng viên |
| 2 | **Quản lý Đào tạo** | Khoa, ngành, CTĐT, học kỳ, lớp học phần |
| 3 | **Điểm số & Học lực** | Bảng điểm, GPA, điểm rèn luyện, chứng chỉ đầu ra |
| 4 | **Thi cử** | Lịch thi, thi lại, phúc khảo |
| 5 | **Giảng dạy & Học tập** | Tài liệu, bài tập, khảo sát giảng dạy |
| 6 | **Giao tiếp & Diễn đàn** | Thông báo, chat, diễn đàn lớp |
| 7 | **Giấy tờ & Dịch vụ hành chính** | Phiếu yêu cầu dịch vụ |
| 8 | **Tài chính** | Học phí, học bổng |
| 9 | **Cuộc sống sinh viên** | Bảo hiểm, gửi xe, ngoại trú, bảo lưu |
| 10 | **Nghiên cứu khoa học** | Đề tài NCKH |
| 11 | **Tốt nghiệp** | Khóa luận, đơn xét tốt nghiệp |
| 12 | **Student Workspace** | Lịch cá nhân, ghi chú, task |

---

## 2. Danh sách Thực thể (Entities)

---

### Module 1 – Người dùng & Phân quyền

#### `User`
Tài khoản hệ thống, dùng chung cho Admin / Lecturer / Student.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| email | String (unique) | Email đăng nhập |
| passwordHash | String | Mật khẩu đã hash |
| fullName | String | Họ tên đầy đủ |
| avatarUrl | String? | Ảnh đại diện |
| phone | String? | Số điện thoại |
| isActive | Boolean | Trạng thái hoạt động |
| lastLoginAt | DateTime? | Lần đăng nhập cuối |
| deletedAt | DateTime? | Soft delete |

#### `Role`
| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | Int | Khóa chính |
| name | Enum | `ADMIN` / `LECTURER` / `STUDENT` |
| description | String? | Mô tả vai trò |

#### `UserRole`
Bảng trung gian gán Role cho User (RBAC).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| userId | UUID | FK → User |
| roleId | Int | FK → Role |

#### `StudentProfile`
Thông tin mở rộng dành cho sinh viên.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| userId | UUID (unique) | FK → User |
| studentCode | String (unique) | MSSV (VD: 23521233) |
| studentClassId | UUID | FK → StudentClass (lớp sinh hoạt) |
| curriculumId | UUID | FK → Curriculum (CTĐT đang theo học) |
| entryYear | Int | Năm nhập học (VD: 2023) |
| enrollmentStatus | Enum | `STUDYING` / `LEAVE` / `RESERVED` / `GRADUATED` / `EXPELLED` |
| conductScoreClassification | Enum? | Xếp loại rèn luyện tích lũy |

#### `LecturerProfile`
Thông tin mở rộng dành cho giảng viên.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| userId | UUID (unique) | FK → User |
| lecturerCode | String (unique) | Mã giảng viên |
| facultyId | UUID | FK → Faculty |
| academicTitle | String? | Học hàm / học vị (TS, ThS...) |
| specialization | String? | Chuyên ngành |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| POST | `/api/v1/auth/login` | Đăng nhập | Public |
| POST | `/api/v1/auth/logout` | Đăng xuất | Auth |
| POST | `/api/v1/auth/refresh` | Refresh access token | Auth |
| GET | `/api/v1/auth/me` | Lấy thông tin bản thân | Auth |
| GET | `/api/v1/admin/users` | Danh sách người dùng | Admin |
| POST | `/api/v1/admin/users` | Tạo người dùng mới | Admin |
| PUT | `/api/v1/admin/users/:id` | Cập nhật người dùng | Admin |
| DELETE | `/api/v1/admin/users/:id` | Xóa người dùng | Admin |
| GET | `/api/v1/student/profile` | Hồ sơ sinh viên | Student |
| PATCH | `/api/v1/student/profile` | Cập nhật hồ sơ cá nhân | Student |
| GET | `/api/v1/lecturer/profile` | Hồ sơ giảng viên | Lecturer |

---

### Module 2 – Quản lý Đào tạo

#### `Faculty`
Khoa trong trường.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| code | String (unique) | Mã khoa (VD: CNTT) |
| name | String | Tên khoa |
| description | String? | Mô tả |

#### `Major`
Ngành học, thuộc Khoa.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| facultyId | UUID | FK → Faculty |
| code | String (unique) | Mã ngành (VD: MMTT) |
| name | String | Tên ngành (VD: Mạng máy tính & Truyền thông) |

#### `AcademicYear`
Năm học.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| name | String (unique) | VD: 2025-2026 |
| startDate | Date | Ngày bắt đầu |
| endDate | Date | Ngày kết thúc |
| isActive | Boolean | Năm học đang hiện hành |

#### `Semester`
Học kỳ, thuộc năm học.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| academicYearId | UUID | FK → AcademicYear |
| name | String | VD: Học kỳ 1 |
| semesterNumber | Int | 1 / 2 / 3 (hè) |
| startDate | Date | Ngày bắt đầu |
| endDate | Date | Ngày kết thúc |
| isActive | Boolean | Học kỳ hiện tại |

#### `StudentClass`
Lớp sinh hoạt – nhóm sinh viên cùng ngành, cùng khóa (VD: MMTT2023.2).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| code | String (unique) | Mã lớp (VD: MMTT2023.2) |
| majorId | UUID | FK → Major |
| academicYearId | UUID | FK → AcademicYear (năm nhập học) |
| advisorId | UUID | FK → LecturerProfile (cố vấn học tập) |
| name | String? | Tên hiển thị |

#### `Curriculum`
Chương trình đào tạo của một ngành.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| majorId | UUID | FK → Major |
| version | String | Phiên bản (VD: 2023) |
| totalCredits | Int | Tổng tín chỉ yêu cầu (VD: 130) |
| description | String? | Mô tả CTĐT |
| isActive | Boolean | CTĐT đang áp dụng |

#### `CurriculumCourse`
Các môn học trong chương trình đào tạo.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| curriculumId | UUID | FK → Curriculum |
| courseId | UUID | FK → Course |
| courseCategory | Enum | `REQUIRED` / `ELECTIVE` / `GENERAL` / `SPECIALIZATION` |
| suggestedSemester | Int? | Học kỳ gợi ý (1–8) |
| prerequisiteCourseId | UUID? | FK → Course (môn tiên quyết) |

#### `Course`
Học phần gốc (định nghĩa môn học chung).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| code | String (unique) | Mã học phần (VD: IT001) |
| name | String | Tên học phần |
| credits | Int | Số tín chỉ |
| theoryCredits | Int? | Tín chỉ lý thuyết |
| labCredits | Int? | Tín chỉ thực hành |
| description | String? | Mô tả học phần |

#### `Class`
Lớp học phần – mở trong một học kỳ cụ thể, do giảng viên phụ trách.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| courseId | UUID | FK → Course |
| semesterId | UUID | FK → Semester |
| lecturerId | UUID | FK → LecturerProfile |
| classCode | String (unique) | Mã lớp học phần |
| maxStudents | Int | Sĩ số tối đa |
| classType | Enum | `THEORY` / `LAB` / `MIXED` |
| status | Enum | `OPEN` / `CLOSED` / `CANCELLED` |

#### `ClassSchedule`
Lịch học chi tiết của lớp học phần (tách riêng để hỗ trợ nhiều buổi/tuần).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| classId | UUID | FK → Class |
| dayOfWeek | Int | Thứ trong tuần (2–8) |
| startPeriod | Int | Tiết bắt đầu (1–12) |
| endPeriod | Int | Tiết kết thúc |
| room | String | Phòng học |
| startDate | Date | Ngày bắt đầu áp dụng lịch |
| endDate | Date | Ngày kết thúc |

#### `Enrollment`
Sinh viên đăng ký học một lớp học phần.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| classId | UUID | FK → Class |
| enrolledAt | DateTime | Thời gian đăng ký |
| status | Enum | `ENROLLED` / `WITHDRAWN` / `COMPLETED` |
| finalGrade | Float? | Điểm tổng kết (thang 10) |
| letterGrade | String? | Điểm chữ (A, B+, B, C+...) |
| isPassed | Boolean? | Đạt/Không đạt |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| CRUD | `/api/v1/admin/faculties` | Quản lý Khoa | Admin |
| CRUD | `/api/v1/admin/majors` | Quản lý Ngành | Admin |
| CRUD | `/api/v1/admin/academic-years` | Quản lý Năm học | Admin |
| CRUD | `/api/v1/admin/semesters` | Quản lý Học kỳ | Admin |
| CRUD | `/api/v1/admin/student-classes` | Quản lý Lớp sinh hoạt | Admin |
| CRUD | `/api/v1/admin/curricula` | Quản lý CTĐT | Admin |
| CRUD | `/api/v1/admin/courses` | Quản lý Học phần | Admin |
| CRUD | `/api/v1/admin/classes` | Quản lý Lớp học phần | Admin |
| POST | `/api/v1/admin/classes/:id/enroll` | Đăng ký sinh viên vào lớp | Admin |
| GET | `/api/v1/student/curriculum` | CTĐT của sinh viên | Student |
| GET | `/api/v1/student/enrollments` | Danh sách lớp đang học | Student |
| GET | `/api/v1/student/schedule` | Thời khóa biểu | Student |
| GET | `/api/v1/lecturer/classes` | Danh sách lớp đang dạy | Lecturer |

---

### Module 3 – Điểm số & Học lực

#### `Grade`
Điểm thành phần của sinh viên trong một lớp học phần.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| enrollmentId | UUID | FK → Enrollment |
| gradeType | Enum | `ATTENDANCE` / `MIDTERM` / `FINAL` / `PROJECT` / `PRACTICE` |
| score | Float | Điểm số (thang 10) |
| weight | Float | Trọng số (%) |
| note | String? | Ghi chú của giảng viên |

#### `ConductScore`
Điểm rèn luyện của sinh viên theo từng học kỳ.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| semesterId | UUID | FK → Semester |
| score | Float | Điểm rèn luyện (0–100) |
| classification | Enum | `EXCELLENT` / `GOOD` / `AVERAGE` / `BELOW_AVERAGE` / `WEAK` |
| note | String? | Ghi chú |

#### `GPARecord`
Lưu GPA từng học kỳ (dùng để vẽ biểu đồ diễn biến GPA).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| semesterId | UUID | FK → Semester |
| semesterGpa | Float | GPA học kỳ |
| cumulativeGpa | Float | GPA tích lũy |
| creditsRegistered | Int | Tín chỉ đăng ký kỳ này |
| creditsEarned | Int | Tín chỉ đạt kỳ này |
| totalCreditsEarned | Int | Tổng tín chỉ tích lũy |
| classification | String | Xếp loại (Xuất sắc / Giỏi / Khá...) |

#### `Certification`
Chứng chỉ và chuẩn đầu ra của sinh viên (ngoại ngữ, GDQP, tin học...).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| certType | Enum | `FOREIGN_LANGUAGE` / `IT` / `NATIONAL_DEFENSE` / `OTHER` |
| name | String | Tên chứng chỉ (VD: IELTS 6.0) |
| issuedBy | String? | Đơn vị cấp |
| issuedDate | Date? | Ngày cấp |
| expiryDate | Date? | Ngày hết hạn |
| score | String? | Điểm / Band |
| fileUrl | String? | File đính kèm |
| isVerified | Boolean | Đã xác nhận bởi nhà trường |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| CRUD | `/api/v1/lecturer/classes/:id/materials` | Tài liệu lớp học | Lecturer |
| GET | `/api/v1/student/classes/:id/materials` | Xem tài liệu | Student |
| CRUD | `/api/v1/lecturer/classes/:id/assignments` | Quản lý bài tập | Lecturer |
| GET | `/api/v1/student/assignments` | Bài tập cần nộp | Student |
| POST | `/api/v1/student/assignments/:id/submit` | Nộp bài | Student |
| GET | `/api/v1/lecturer/assignments/:id/submissions` | Xem bài nộp | Lecturer |
| PATCH | `/api/v1/lecturer/submissions/:id/grade` | Chấm điểm bài nộp | Lecturer |
| POST | `/api/v1/lecturer/enrollments/:id/grades` | Nhập điểm thành phần | Lecturer |
| GET | `/api/v1/student/grades` | Xem bảng điểm | Student |

> **Lưu ý:** Bảng điểm (`Grade`) thuộc Module 3, nhưng API liên quan đến giảng dạy được nhóm tại đây.

#### API cần xây dựng – Điểm số & Học lực

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| GET | `/api/v1/student/gpa` | GPA tích lũy + theo kỳ | Student |
| GET | `/api/v1/student/conduct-scores` | Điểm rèn luyện | Student |
| POST | `/api/v1/admin/conduct-scores` | Nhập điểm rèn luyện | Admin |
| GET | `/api/v1/student/certifications` | Chứng chỉ đầu ra | Student |
| POST | `/api/v1/student/certifications` | Upload chứng chỉ | Student |

---

### Module 4 – Thi cử

#### `ExamSchedule`
Lịch thi của một lớp học phần.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| classId | UUID | FK → Class |
| examType | Enum | `MIDTERM` / `FINAL` / `RETAKE` |
| examDate | Date | Ngày thi |
| startTime | Time | Giờ bắt đầu |
| endTime | Time | Giờ kết thúc |
| room | String | Phòng thi |
| note | String? | Ghi chú |

#### `ExamProctor`
Phân công giảng viên coi thi.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| examScheduleId | UUID | FK → ExamSchedule |
| lecturerId | UUID | FK → LecturerProfile |
| role | Enum | `SUPERVISOR_1` / `SUPERVISOR_2` |

#### `ExamRetake`
Đơn đăng ký thi lại hoặc hoãn thi.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| enrollmentId | UUID | FK → Enrollment |
| requestType | Enum | `RETAKE` / `DEFER` |
| reason | String | Lý do |
| status | Enum | `PENDING` / `APPROVED` / `REJECTED` |
| reviewedBy | UUID? | FK → User (người duyệt) |
| reviewNote | String? | Ghi chú duyệt |
| reviewedAt | DateTime? | Thời gian duyệt |

#### `GradeReview`
Đơn phúc khảo điểm.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| enrollmentId | UUID | FK → Enrollment |
| gradeType | Enum | Loại điểm cần phúc khảo |
| reason | String | Lý do phúc khảo |
| status | Enum | `PENDING` / `REVIEWING` / `RESOLVED` |
| originalScore | Float | Điểm gốc |
| reviewedScore | Float? | Điểm sau phúc khảo |
| result | String? | Kết quả xử lý |
| resolvedAt | DateTime? | Thời gian giải quyết |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| CRUD | `/api/v1/admin/exam-schedules` | Quản lý lịch thi | Admin |
| GET | `/api/v1/student/exam-schedules` | Lịch thi của sinh viên | Student |
| GET | `/api/v1/lecturer/exam-schedules` | Lịch coi thi | Lecturer |
| POST | `/api/v1/student/exam-retakes` | Đăng ký thi lại/hoãn | Student |
| PATCH | `/api/v1/admin/exam-retakes/:id` | Duyệt đơn thi lại | Admin |
| POST | `/api/v1/student/grade-reviews` | Nộp đơn phúc khảo | Student |
| PATCH | `/api/v1/admin/grade-reviews/:id` | Giải quyết phúc khảo | Admin |

---

### Module 5 – Giảng dạy & Học tập

#### `Material`
Tài liệu học tập do giảng viên tải lên cho lớp.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| classId | UUID | FK → Class |
| uploadedBy | UUID | FK → User |
| title | String | Tên tài liệu |
| description | String? | Mô tả |
| fileUrl | String | Đường dẫn file |
| fileType | String? | Loại file (pdf, docx...) |
| fileSize | Int? | Dung lượng (bytes) |
| deletedAt | DateTime? | Soft delete |

#### `Assignment`
Bài tập do giảng viên giao.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| classId | UUID | FK → Class |
| title | String | Tiêu đề bài tập |
| description | String? | Mô tả yêu cầu |
| dueDate | DateTime | Hạn nộp |
| maxScore | Float | Điểm tối đa |
| attachmentUrl | String? | File đính kèm đề bài |
| allowLateSubmit | Boolean | Cho phép nộp trễ |
| deletedAt | DateTime? | Soft delete |

#### `Submission`
Bài làm sinh viên nộp cho bài tập.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| assignmentId | UUID | FK → Assignment |
| studentId | UUID | FK → StudentProfile |
| fileUrl | String? | File bài nộp |
| note | String? | Ghi chú sinh viên |
| submittedAt | DateTime | Thời gian nộp |
| isLate | Boolean | Có nộp trễ không |
| score | Float? | Điểm chấm |
| feedback | String? | Nhận xét của GV |
| gradedAt | DateTime? | Thời gian chấm |

#### `TeachingSurvey`
Khảo sát giảng dạy cuối kỳ.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| classId | UUID | FK → Class |
| semesterId | UUID | FK → Semester |
| title | String | Tiêu đề khảo sát |
| startDate | DateTime | Thời gian mở |
| endDate | DateTime | Thời gian đóng |
| isActive | Boolean | Đang mở khảo sát |

#### `SurveyQuestion`
Câu hỏi trong khảo sát giảng dạy.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| surveyId | UUID | FK → TeachingSurvey |
| questionText | String | Nội dung câu hỏi |
| questionType | Enum | `RATING` / `TEXT` / `CHOICE` |
| orderIndex | Int | Thứ tự câu hỏi |

#### `SurveyResponse`
Kết quả sinh viên trả lời khảo sát (ẩn danh).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| surveyId | UUID | FK → TeachingSurvey |
| studentId | UUID | FK → StudentProfile (dùng để check đã khảo sát) |
| submittedAt | DateTime | Thời gian nộp |
| answers | JSON | Danh sách câu trả lời {questionId, value} |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| CRUD | `/api/v1/lecturer/classes/:id/materials` | Tài liệu lớp học | Lecturer |
| GET | `/api/v1/student/classes/:id/materials` | Xem tài liệu | Student |
| CRUD | `/api/v1/lecturer/classes/:id/assignments` | Quản lý bài tập | Lecturer |
| GET | `/api/v1/student/assignments` | Bài tập cần nộp | Student |
| POST | `/api/v1/student/assignments/:id/submit` | Nộp bài | Student |
| GET | `/api/v1/lecturer/assignments/:id/submissions` | Xem bài nộp | Lecturer |
| PATCH | `/api/v1/lecturer/submissions/:id/grade` | Chấm điểm bài nộp | Lecturer |
| POST | `/api/v1/lecturer/enrollments/:id/grades` | Nhập điểm thành phần | Lecturer |
| GET | `/api/v1/student/grades` | Xem bảng điểm | Student |

---

### Module 6 – Giao tiếp & Diễn đàn

#### `Notification`
Thông báo từ hệ thống hoặc giảng viên.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| senderId | UUID? | FK → User (null = hệ thống) |
| title | String | Tiêu đề |
| content | String | Nội dung |
| notificationType | Enum | `SYSTEM` / `CLASS` / `PERSONAL` / `FINANCIAL` |
| targetType | Enum | `ALL` / `CLASS` / `STUDENT_CLASS` / `USER` |
| targetId | UUID? | ID của đối tượng nhận |

#### `NotificationRecipient`
Người nhận thông báo và trạng thái đọc.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| notificationId | UUID | FK → Notification |
| userId | UUID | FK → User |
| isRead | Boolean | Đã đọc chưa |
| readAt | DateTime? | Thời gian đọc |

#### `ForumPost`
Bài đăng diễn đàn trong lớp học phần.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| classId | UUID | FK → Class |
| authorId | UUID | FK → User |
| title | String | Tiêu đề |
| content | String | Nội dung |
| isPinned | Boolean | Ghim bài đăng |
| deletedAt | DateTime? | Soft delete |

#### `ForumReply`
Phản hồi cho bài đăng diễn đàn.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| postId | UUID | FK → ForumPost |
| authorId | UUID | FK → User |
| content | String | Nội dung phản hồi |
| parentReplyId | UUID? | FK → ForumReply (nested reply) |
| deletedAt | DateTime? | Soft delete |

#### `Conversation`
Cuộc hội thoại (1-1 hoặc nhóm).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| type | Enum | `ONE_ON_ONE` / `GROUP` |
| name | String? | Tên nhóm (nếu là group) |
| avatarUrl | String? | Ảnh nhóm |

#### `ConversationMember`
Thành viên tham gia hội thoại.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| conversationId | UUID | FK → Conversation |
| userId | UUID | FK → User |
| role | Enum | `OWNER` / `MEMBER` |
| joinedAt | DateTime | Thời gian tham gia |
| lastReadAt | DateTime? | Lần đọc tin cuối |

#### `Message`
Tin nhắn trong hội thoại.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| conversationId | UUID | FK → Conversation |
| senderId | UUID | FK → User |
| content | String | Nội dung tin nhắn |
| messageType | Enum | `TEXT` / `FILE` / `IMAGE` |
| attachmentUrl | String? | File đính kèm |
| sentAt | DateTime | Thời gian gửi |
| deletedAt | DateTime? | Soft delete |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| GET | `/api/v1/shared/notifications` | Thông báo của tôi | Auth |
| PATCH | `/api/v1/shared/notifications/:id/read` | Đánh dấu đã đọc | Auth |
| POST | `/api/v1/lecturer/classes/:id/notifications` | Tạo thông báo lớp | Lecturer |
| CRUD | `/api/v1/shared/classes/:id/forum-posts` | Diễn đàn lớp học | Auth |
| CRUD | `/api/v1/shared/forum-posts/:id/replies` | Phản hồi diễn đàn | Auth |

---

### Module 7 – Giấy tờ & Dịch vụ hành chính

#### `ServiceRequest`
Phiếu yêu cầu dịch vụ hành chính (giấy xác nhận, bảng điểm, cấp lại thẻ...).

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| serviceType | Enum | `CONFIRMATION_LETTER` / `TRANSCRIPT` / `STUDENT_ID_REISSUE` / `CERTIFICATE_COPY` / `GRADE_SHEET` |
| quantity | Int | Số lượng bản |
| purpose | String? | Mục đích sử dụng |
| status | Enum | `PENDING` / `PROCESSING` / `COMPLETED` / `REJECTED` |
| note | String? | Ghi chú thêm |
| processedBy | UUID? | FK → User (cán bộ xử lý) |
| processedAt | DateTime? | Thời gian xử lý |
| resultFileUrl | String? | File kết quả (nếu có) |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| POST | `/api/v1/student/service-requests` | Tạo phiếu yêu cầu dịch vụ | Student |
| GET | `/api/v1/student/service-requests` | Theo dõi phiếu yêu cầu | Student |
| PATCH | `/api/v1/admin/service-requests/:id` | Xử lý phiếu dịch vụ | Admin |

---

### Module 8 – Tài chính

#### `TuitionFee`
Học phí của sinh viên theo từng học kỳ.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| semesterId | UUID | FK → Semester |
| totalAmount | Decimal | Tổng số tiền phải đóng |
| paidAmount | Decimal | Số tiền đã đóng |
| dueDate | Date | Hạn đóng học phí |
| status | Enum | `UNPAID` / `PARTIALLY_PAID` / `PAID` / `OVERDUE` / `EXTENDED` |
| extensionDate | Date? | Ngày gia hạn (nếu được gia hạn) |

#### `Scholarship`
Thông tin học bổng.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| name | String | Tên học bổng |
| description | String? | Mô tả |
| provider | String | Đơn vị cấp (Nhà trường, doanh nghiệp...) |
| amount | Decimal | Mức giá trị |
| conditions | String? | Điều kiện xét duyệt |
| semesterId | UUID? | FK → Semester (áp dụng kỳ nào) |

#### `StudentScholarship`
Học bổng sinh viên nhận.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| scholarshipId | UUID | FK → Scholarship |
| semesterId | UUID | FK → Semester |
| amount | Decimal | Mức thực nhận |
| status | Enum | `APPLIED` / `APPROVED` / `REJECTED` / `RECEIVED` |
| approvedAt | DateTime? | Thời gian phê duyệt |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| GET | `/api/v1/student/tuition-fees` | Thông tin học phí | Student |
| PATCH | `/api/v1/admin/tuition-fees/:id` | Cập nhật trạng thái học phí | Admin |
| CRUD | `/api/v1/admin/scholarships` | Quản lý học bổng | Admin |
| GET | `/api/v1/student/scholarships` | Học bổng của sinh viên | Student |

---

### Module 9 – Cuộc sống sinh viên

#### `InsuranceInfo`
Thông tin bảo hiểm y tế sinh viên.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID (unique) | FK → StudentProfile |
| insuranceNumber | String | Số thẻ bảo hiểm |
| provider | String? | Đơn vị cấp |
| hospitalRegistered | String? | Bệnh viện đăng ký KCB |
| startDate | Date | Ngày hiệu lực |
| endDate | Date | Ngày hết hạn |
| isActive | Boolean | Còn hiệu lực |

#### `ParkingRegistration`
Đăng ký gửi xe tại trường.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| vehicleType | Enum | `MOTORBIKE` / `BICYCLE` / `ELECTRIC_BIKE` |
| licensePlate | String? | Biển số xe |
| vehicleBrand | String? | Hãng xe |
| vehicleColor | String? | Màu xe |
| startDate | Date | Ngày đăng ký |
| endDate | Date | Ngày hết hạn |
| status | Enum | `PENDING` / `APPROVED` / `EXPIRED` / `CANCELLED` |

#### `LeaveOfAbsence`
Đơn thôi học, bảo lưu hoặc nghỉ học tạm thời.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| leaveType | Enum | `LEAVE` / `RESERVE` / `DROPOUT` |
| reason | String | Lý do |
| startDate | Date | Ngày bắt đầu |
| endDate | Date? | Ngày dự kiến trở lại |
| status | Enum | `PENDING` / `APPROVED` / `REJECTED` / `COMPLETED` |
| approvedBy | UUID? | FK → User |
| approvedAt | DateTime? | Thời gian phê duyệt |
| documentUrl | String? | File đơn đính kèm |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| GET | `/api/v1/student/insurance` | Thông tin bảo hiểm | Student |
| CRUD | `/api/v1/student/parking-registrations` | Đăng ký gửi xe | Student |
| POST | `/api/v1/student/leave-of-absences` | Đơn thôi học/bảo lưu | Student |
| PATCH | `/api/v1/admin/leave-of-absences/:id` | Duyệt đơn | Admin |

---

### Module 10 – Nghiên cứu khoa học

#### `ResearchProject`
Đề tài NCKH sinh viên.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| title | String | Tên đề tài |
| description | String? | Mô tả |
| advisorId | UUID | FK → LecturerProfile (GVHD) |
| semesterId | UUID | FK → Semester |
| startDate | Date | Ngày bắt đầu |
| endDate | Date | Ngày kết thúc |
| status | Enum | `PROPOSAL` / `IN_PROGRESS` / `SUBMITTED` / `EVALUATED` / `CANCELLED` |
| score | Float? | Điểm đánh giá |
| resultFileUrl | String? | Báo cáo kết quả |

#### `ResearchMember`
Thành viên tham gia đề tài NCKH.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| projectId | UUID | FK → ResearchProject |
| studentId | UUID | FK → StudentProfile |
| role | Enum | `LEADER` / `MEMBER` |
| joinedAt | DateTime | Ngày tham gia |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| CRUD | `/api/v1/student/research-projects` | Đề tài NCKH | Student |
| GET/PATCH | `/api/v1/lecturer/research-projects` | Đề tài GVHD | Lecturer |

---

### Module 11 – Tốt nghiệp

#### `Thesis`
Khóa luận / đồ án tốt nghiệp.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| advisorId | UUID | FK → LecturerProfile (GVHD) |
| coAdvisorId | UUID? | FK → LecturerProfile (đồng GVHD) |
| semesterId | UUID | FK → Semester |
| title | String | Tên đề tài |
| description | String? | Mô tả |
| status | Enum | `PROPOSAL` / `IN_PROGRESS` / `SUBMITTED` / `GRADED` |
| score | Float? | Điểm khóa luận |
| submittedAt | DateTime? | Ngày nộp |
| fileUrl | String? | File báo cáo |

#### `GraduationApplication`
Đơn đăng ký xét tốt nghiệp.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| semesterId | UUID | FK → Semester (dự kiến tốt nghiệp) |
| totalCreditsEarned | Int | Tín chỉ tích lũy tại thời điểm nộp |
| cumulativeGpa | Float | GPA tích lũy |
| status | Enum | `PENDING` / `ELIGIBLE` / `NOT_ELIGIBLE` / `APPROVED` / `REJECTED` |
| note | String? | Ghi chú của bộ phận đào tạo |
| reviewedBy | UUID? | FK → User |
| reviewedAt | DateTime? | Thời gian xét duyệt |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| GET/PATCH | `/api/v1/student/thesis` | Khóa luận | Student |
| POST | `/api/v1/student/graduation-applications` | Đơn xét tốt nghiệp | Student |
| PATCH | `/api/v1/admin/graduation-applications/:id` | Xét duyệt tốt nghiệp | Admin |

---

### Module 12 – Student Workspace (Không gian cá nhân)

#### `ScheduleEvent`
Sự kiện / lịch cá nhân do sinh viên tự tạo.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| title | String | Tiêu đề sự kiện |
| description | String? | Mô tả |
| startTime | DateTime | Thời gian bắt đầu |
| endTime | DateTime | Thời gian kết thúc |
| location | String? | Địa điểm |
| color | String? | Màu sắc hiển thị |
| isAllDay | Boolean | Cả ngày |
| recurrence | String? | Lặp lại (iCal RRULE) |
| deletedAt | DateTime? | Soft delete |

#### `Note`
Ghi chú cá nhân của sinh viên.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| title | String | Tiêu đề ghi chú |
| content | String | Nội dung (hỗ trợ Markdown/Rich text) |
| tags | String[] | Danh sách tag |
| isPinned | Boolean | Ghim ghi chú |
| color | String? | Màu nền |
| relatedClassId | UUID? | FK → Class (liên kết môn học) |
| deletedAt | DateTime? | Soft delete |

#### `Task`
Công việc cá nhân cần làm của sinh viên.

| Trường | Kiểu | Mô tả |
|--------|------|--------|
| id | UUID | Khóa chính |
| studentId | UUID | FK → StudentProfile |
| title | String | Tiêu đề công việc |
| description | String? | Mô tả chi tiết |
| dueDate | DateTime? | Hạn chót |
| priority | Enum | `LOW` / `MEDIUM` / `HIGH` / `URGENT` |
| status | Enum | `TODO` / `IN_PROGRESS` / `DONE` / `CANCELLED` |
| relatedClassId | UUID? | FK → Class (liên quan môn học nào) |
| relatedAssignmentId | UUID? | FK → Assignment (liên quan bài tập nào) |
| deletedAt | DateTime? | Soft delete |

#### API cần xây dựng

| Method | Endpoint | Mô tả | Role |
|--------|----------|--------|------|
| CRUD | `/api/v1/student/notes` | Ghi chú cá nhân | Student |
| CRUD | `/api/v1/student/tasks` | Công việc cá nhân | Student |
| CRUD | `/api/v1/student/schedule-events` | Lịch cá nhân | Student |

---

## 3. Sơ đồ quan hệ (Relationships)

### Nhóm Người dùng
```
User ──1:1── StudentProfile ──N:1── StudentClass ──N:1── Major ──N:1── Faculty
User ──1:1── LecturerProfile ──N:1── Faculty
User ──1:N── UserRole ──N:1── Role
StudentClass ──N:1── LecturerProfile (advisor)
StudentProfile ──N:1── Curriculum
```

### Nhóm Đào tạo
```
AcademicYear ──1:N── Semester
Faculty ──1:N── Major ──1:N── Curriculum ──1:N── CurriculumCourse ──N:1── Course
Semester ──1:N── Class ──N:1── Course
Class ──N:1── LecturerProfile
Class ──1:N── ClassSchedule
Class ──1:N── Enrollment ──N:1── StudentProfile
```

### Nhóm Điểm số
```
Enrollment ──1:N── Grade
StudentProfile ──1:N── ConductScore ──N:1── Semester
StudentProfile ──1:N── GPARecord ──N:1── Semester
StudentProfile ──1:N── Certification
```

### Nhóm Thi cử
```
Class ──1:N── ExamSchedule ──1:N── ExamProctor ──N:1── LecturerProfile
Enrollment ──1:N── ExamRetake
Enrollment ──1:N── GradeReview
```

### Nhóm Giảng dạy
```
Class ──1:N── Material
Class ──1:N── Assignment ──1:N── Submission ──N:1── StudentProfile
Class ──1:N── TeachingSurvey ──1:N── SurveyQuestion
TeachingSurvey ──1:N── SurveyResponse ──N:1── StudentProfile
```

### Nhóm Giao tiếp
```
Notification ──1:N── NotificationRecipient ──N:1── User
Class ──1:N── ForumPost ──1:N── ForumReply
Conversation ──1:N── ConversationMember ──N:1── User
Conversation ──1:N── Message ──N:1── User
```

### Nhóm Tài chính & Dịch vụ
```
StudentProfile ──1:N── TuitionFee ──N:1── Semester
StudentProfile ──1:N── StudentScholarship ──N:1── Scholarship
StudentProfile ──1:N── ServiceRequest
StudentProfile ──1:1── InsuranceInfo
StudentProfile ──1:N── ParkingRegistration
StudentProfile ──1:N── LeaveOfAbsence
```

### Nhóm Nghiên cứu & Tốt nghiệp
```
ResearchProject ──N:1── LecturerProfile
ResearchProject ──1:N── ResearchMember ──N:1── StudentProfile
Thesis ──N:1── StudentProfile
Thesis ──N:1── LecturerProfile
GraduationApplication ──N:1── StudentProfile
```

### Nhóm Student Workspace
```
StudentProfile ──1:N── ScheduleEvent
StudentProfile ──1:N── Note
StudentProfile ──1:N── Task
```

---

## 4. Ghi chú thiết kế

### Quy tắc chung
- **Database**: PostgreSQL
- **ORM**: Prisma ORM
- Tất cả bảng có: `createdAt DateTime @default(now())`, `updatedAt DateTime @updatedAt`
- Bản ghi quan trọng dùng Soft Delete: `deletedAt DateTime?`
- Khóa chính dùng UUID (`@default(uuid())`)
- Enum định nghĩa ở cấp Prisma Schema

### Lưu ý đặc biệt
- **StudentProfile.enrollmentStatus** phản ánh trạng thái trong `LeaveOfAbsence` → cần đồng bộ khi duyệt đơn.
- **GPARecord** được tính toán và lưu cache sau khi kết thúc mỗi học kỳ, không tính realtime.
- **SurveyResponse.answers** lưu dạng JSON để linh hoạt với nhiều loại câu hỏi.
- **TeachingSurvey** là ẩn danh: Backend chỉ dùng `studentId` để kiểm tra đã khảo sát chưa, không liên kết trong kết quả.
- **Task.relatedAssignmentId** giúp tự động tạo Task khi giảng viên tạo Assignment mới.
- **ClassSchedule** tách khỏi `Class` để hỗ trợ lớp có nhiều ca/tuần hoặc thay đổi lịch trong kỳ.
- **Notification** + **NotificationRecipient** tách riêng để hỗ trợ gửi hàng loạt hiệu quả.
- **ExamProctor** cho phép hệ thống hỗ trợ tính năng "Lịch coi thi" dành cho giảng viên.
