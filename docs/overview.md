# UniSpace

Your Digital Academic Workspace

---

### 1. Đặt vấn đề

Trong môi trường giáo dục đại học hiện nay, sinh viên thường phải sử dụng nhiều nền tảng khác nhau để phục vụ quá trình học tập như cổng thông tin đào tạo, hệ thống quản lý học tập (Learning Management System - LMS), ứng dụng ghi chú, lịch cá nhân và các công cụ quản lý công việc. Mỗi nền tảng chỉ đáp ứng một nhu cầu riêng biệt, dẫn đến việc dữ liệu học tập bị phân tán, gây khó khăn trong việc theo dõi tiến độ học tập, quản lý thời khóa biểu, bài tập, tài liệu cũng như lập kế hoạch học tập một cách hiệu quả.

Bên cạnh đó, phần lớn các hệ thống LMS hiện nay được xây dựng với mục tiêu hỗ trợ hoạt động giảng dạy và quản lý lớp học giữa giảng viên và sinh viên. Tuy nhiên, các hệ thống này vẫn còn hạn chế trong việc cung cấp một **không gian làm việc cá nhân (Personal Workspace)**, nơi sinh viên có thể chủ động quản lý toàn bộ quá trình học tập, lưu trữ tài liệu, ghi chú, theo dõi công việc và xây dựng kế hoạch học tập theo nhu cầu của bản thân. Điều này khiến sinh viên vẫn phải kết hợp nhiều công cụ khác nhau để đáp ứng đầy đủ nhu cầu học tập hằng ngày.

Xuất phát từ thực tế đó, đề tài đề xuất xây dựng **UniSpace** – một nền tảng **Academic Workspace** dành cho môi trường đại học, hướng đến việc tích hợp các chức năng quản lý học tập, quản lý lớp học và không gian làm việc cá nhân trên cùng một hệ thống. Hệ thống được thiết kế với ba nhóm người dùng chính gồm **Administrator**, **Lecturer** và **Student**, trong đó **Student Workspace** đóng vai trò là thành phần cốt lõi, giúp sinh viên quản lý tập trung các hoạt động học tập như thời khóa biểu, lịch học, bài tập, ghi chú, công việc cá nhân và tiến độ học tập.

Ngoài các chức năng quản lý truyền thống, UniSpace còn tích hợp **AI Assistant** dựa trên mô hình ngôn ngữ lớn (Large Language Model - LLM) dưới dạng chatbot nhằm hỗ trợ người dùng trong việc tra cứu thông tin, giải đáp các câu hỏi liên quan đến học tập và hỗ trợ một số tác vụ học tập cơ bản. Kiến trúc hệ thống được xây dựng theo hướng mở, tạo tiền đề cho việc mở rộng thêm các tính năng thông minh trong tương lai như tóm tắt tài liệu, sinh ghi chú tự động, hỗ trợ lập kế hoạch học tập và tìm kiếm ngữ nghĩa.

Bên cạnh việc xây dựng một sản phẩm phục vụ nhu cầu học tập, đề tài còn hướng đến việc áp dụng các công nghệ và quy trình phát triển phần mềm hiện đại. Hệ thống được phát triển theo mô hình **Full Stack** kết hợp với các thực hành **DevOps** nhằm chuẩn hóa quy trình phát triển, kiểm thử, đóng gói, triển khai và vận hành ứng dụng. Qua đó, đề tài không chỉ giải quyết bài toán về mặt chức năng mà còn mô phỏng quy trình phát triển phần mềm trong môi trường doanh nghiệp, tạo nền tảng cho việc mở rộng và triển khai trên các hạ tầng điện toán đám mây trong các giai đoạn tiếp theo.

---

### 2. Mục tiêu đề tài

Đề tài hướng đến việc xây dựng **UniSpace** – một nền tảng **Academic Workspace** dành cho môi trường đại học, giúp kết nối hoạt động quản lý học tập, giảng dạy và không gian làm việc cá nhân trên cùng một hệ thống. Bên cạnh việc đáp ứng các nhu cầu nghiệp vụ trong môi trường giáo dục, đề tài còn tập trung áp dụng các công nghệ và quy trình phát triển phần mềm hiện đại nhằm xây dựng một sản phẩm có khả năng mở rộng, dễ bảo trì và sẵn sàng triển khai trong môi trường thực tế.

Để đạt được mục tiêu trên, đề tài tập trung vào các nội dung sau:

#### **2.1. Mục tiêu chức năng**

- Xây dựng hệ thống **UniSpace** theo mô hình Full Stack với kiến trúc tách biệt giữa Frontend và Backend.
- Thiết kế hệ thống hỗ trợ ba nhóm người dùng chính gồm **Administrator**, **Lecturer** và **Student**.
- Xây dựng **Student Workspace** giúp sinh viên quản lý thời khóa biểu, lịch học, lịch thi, bài tập, ghi chú, công việc cá nhân và tiến độ học tập trên một nền tảng thống nhất.
- Phát triển các chức năng phục vụ hoạt động đào tạo như quản lý học kỳ, môn học, lớp học, tài liệu, bài tập, thông báo và đánh giá kết quả học tập.
- Tích hợp **AI Assistant** sử dụng mô hình ngôn ngữ lớn (LLM) dưới dạng chatbot nhằm hỗ trợ sinh viên và giảng viên trong việc tra cứu thông tin, giải đáp câu hỏi và hỗ trợ các tác vụ học tập cơ bản.

#### **2.2. Mục tiêu kỹ thuật**

- Thiết kế hệ thống theo kiến trúc nhiều tầng (Multi-tier Architecture) nhằm đảm bảo khả năng mở rộng, bảo trì và phát triển lâu dài.
- Chuẩn hóa môi trường phát triển bằng Docker và Docker Compose nhằm đảm bảo tính nhất quán giữa các môi trường phát triển và triển khai.
- Xây dựng quy trình **Continuous Integration/Continuous Deployment (CI/CD)** tự động nhằm giảm thiểu thao tác triển khai thủ công và nâng cao hiệu quả phát triển phần mềm.
- Áp dụng **Infrastructure as Code (IaC)** thông qua Terraform để quản lý và tự động hóa hạ tầng trong các giai đoạn triển khai mở rộng.
- Thiết kế kiến trúc theo hướng module hóa, cho phép dễ dàng tích hợp các thành phần như Monitoring, Logging, AI Service và các nền tảng điện toán đám mây trong tương lai.

---

### 3. Kiến trúc hệ thống và công nghệ cốt lõi

#### 3.1. Application Layer

UniSpace được xây dựng theo mô hình **Full Stack** với kiến trúc phân tách giữa các thành phần **Frontend**, **Backend**, **Database** và **AI Assistant Service**. Kiến trúc này giúp mỗi thành phần đảm nhiệm một nhóm chức năng riêng biệt, giảm sự phụ thuộc giữa các tầng của hệ thống, đồng thời tạo điều kiện thuận lợi cho việc bảo trì, mở rộng và triển khai trong nhiều môi trường khác nhau.

Ở tầng giao diện, **Frontend** chịu trách nhiệm xây dựng trải nghiệm người dùng và cung cấp các chức năng tương tác dành cho ba nhóm đối tượng chính gồm **Administrator**, **Lecturer** và **Student**. Mọi thao tác của người dùng đều được gửi đến Backend thông qua các API, giúp tách biệt hoàn toàn phần giao diện và phần xử lý nghiệp vụ.

**Backend** đóng vai trò là trung tâm xử lý của hệ thống, chịu trách nhiệm xác thực người dùng, phân quyền theo mô hình **Role-Based Access Control (RBAC)**, xử lý nghiệp vụ và quản lý dữ liệu. Bên cạnh đó, Backend còn đóng vai trò là cầu nối giữa các thành phần trong hệ thống, bao gồm cơ sở dữ liệu và AI Assistant Service, nhằm đảm bảo việc trao đổi dữ liệu được thực hiện một cách thống nhất và an toàn.

Hệ thống được thiết kế để phục vụ ba nhóm người dùng với các vai trò và chức năng khác nhau:

- **Administrator:** Quản lý người dùng, khoa, ngành học, học kỳ, lớp học, học phần và các cấu hình của hệ thống.
- **Lecturer:** Quản lý lớp học, học phần, tài liệu, bài tập, điểm số, thông báo và các hoạt động giảng dạy.
- **Student:** Sử dụng **Student Workspace** để quản lý thời khóa biểu, lịch học, lịch thi, bài tập, ghi chú, công việc cá nhân, tài liệu và theo dõi tiến độ học tập trên một nền tảng thống nhất.

Dữ liệu của hệ thống được lưu trữ trong một **Database** độc lập nhằm đảm bảo tính toàn vẹn, khả năng mở rộng và thuận tiện trong việc bảo trì. Việc tách riêng tầng lưu trữ dữ liệu cũng giúp hệ thống dễ dàng thay thế hoặc nâng cấp hệ quản trị cơ sở dữ liệu mà không ảnh hưởng đến các thành phần còn lại.

Bên cạnh các thành phần cốt lõi, UniSpace còn tích hợp một **AI Assistant Service** được triển khai như một dịch vụ độc lập. AI Service giao tiếp với Backend thông qua API và đảm nhiệm các chức năng hỗ trợ thông minh như chatbot, tra cứu thông tin và hỗ trợ học tập. Việc tách AI thành một dịch vụ riêng giúp hệ thống có thể mở rộng, nâng cấp hoặc thay thế mô hình ngôn ngữ mà không ảnh hưởng đến các chức năng nghiệp vụ hiện có.

Toàn bộ kiến trúc được thiết kế theo hướng **module hóa (Modular Architecture)**, trong đó mỗi thành phần có thể được phát triển, kiểm thử và triển khai một cách độc lập. Điều này không chỉ giúp nâng cao khả năng bảo trì của hệ thống mà còn tạo tiền đề để tích hợp các công nghệ như Docker, CI/CD, Infrastructure as Code, Monitoring và triển khai trên nền tảng Cloud trong các giai đoạn tiếp theo.

#### 3.2. Containerization

Nhằm đảm bảo tính nhất quán giữa các môi trường phát triển, kiểm thử và triển khai, toàn bộ các thành phần của hệ thống **UniSpace** được đóng gói dưới dạng container bằng **Docker**. Việc container hóa giúp chuẩn hóa môi trường thực thi của ứng dụng, hạn chế các lỗi phát sinh do sự khác biệt về cấu hình giữa các máy phát triển hoặc môi trường triển khai.

Trong giai đoạn phát triển, **Docker Compose** được sử dụng để điều phối và khởi tạo toàn bộ hệ thống thông qua một tệp cấu hình duy nhất. Các dịch vụ chính như **Frontend**, **Backend**, **AI Assistant Service** và **Database** được triển khai dưới dạng các container độc lập, đồng thời được kết nối thông qua mạng nội bộ của Docker. Cách tiếp cận này giúp đơn giản hóa quá trình cài đặt môi trường, cho phép hệ thống được khởi chạy chỉ với một lệnh duy nhất.

Việc tách biệt các thành phần thành các container độc lập không chỉ giúp nâng cao khả năng bảo trì mà còn tạo điều kiện thuận lợi cho việc mở rộng hoặc thay thế từng dịch vụ mà không ảnh hưởng đến các thành phần còn lại của hệ thống. Đồng thời, kiến trúc container cũng là nền tảng để triển khai các quy trình **CI/CD**, **Infrastructure as Code** và mở rộng lên các nền tảng điều phối container như **Kubernetes** trong các giai đoạn phát triển tiếp theo.

#### 3.3. Continuous Integration & Continuous Deployment

Nhằm tự động hóa quy trình phát triển và triển khai phần mềm, UniSpace áp dụng mô hình **Continuous Integration/Continuous Deployment (CI/CD)** thông qua **GitHub Actions**. Việc xây dựng quy trình CI/CD giúp giảm thiểu các thao tác triển khai thủ công, đảm bảo tính nhất quán giữa các phiên bản phát hành, đồng thời nâng cao chất lượng và độ tin cậy của hệ thống trong suốt vòng đời phát triển phần mềm.

Trong giai đoạn **Continuous Integration (CI)**, mỗi thay đổi của mã nguồn sẽ được kiểm tra tự động thông qua các workflow được cấu hình trên GitHub Actions. Pipeline thực hiện các bước như xây dựng mã nguồn, chạy kiểm thử, kiểm tra chất lượng mã nguồn và xây dựng Docker Image cho các thành phần của hệ thống. Điều này giúp phát hiện sớm các lỗi phát sinh trước khi mã nguồn được hợp nhất vào nhánh chính.

Sau khi quá trình kiểm thử và xây dựng hoàn tất thành công, giai đoạn **Continuous Deployment (CD)** sẽ tiếp tục thực hiện việc đóng gói và phát hành phiên bản mới của ứng dụng. Docker Image được xuất bản lên Docker Registry, từ đó phục vụ cho quá trình triển khai tự động đến môi trường đích theo cấu hình của hệ thống. Toàn bộ quy trình được kích hoạt tự động khi có **Pull Request**, **Merge** hoặc **Push** vào các nhánh được chỉ định, giúp rút ngắn thời gian phát hành và hạn chế các sai sót trong quá trình triển khai.

Kiến trúc CI/CD được thiết kế theo hướng linh hoạt, cho phép dễ dàng tích hợp thêm các bước như kiểm tra bảo mật, quét lỗ hổng Docker Image, kiểm tra chất lượng mã nguồn, ký số container hoặc triển khai lên các nền tảng Cloud trong các giai đoạn phát triển tiếp theo. Điều này giúp UniSpace không chỉ đáp ứng yêu cầu của một dự án học thuật mà còn tiệm cận quy trình phát triển phần mềm được áp dụng trong môi trường doanh nghiệp.

#### **3.4. Infrastructure as Code**

Nhằm nâng cao khả năng tự động hóa trong quá trình triển khai và quản lý hạ tầng, UniSpace áp dụng phương pháp **Infrastructure as Code (IaC)** thông qua **Terraform**. Thay vì thực hiện cấu hình thủ công, toàn bộ tài nguyên hạ tầng được mô tả dưới dạng mã nguồn, giúp quá trình khởi tạo, cập nhật và quản lý môi trường triển khai trở nên nhất quán, dễ kiểm soát và có thể tái sử dụng.

Trong giai đoạn đầu của dự án, Terraform được sử dụng để xây dựng nền tảng quản lý hạ tầng và chuẩn hóa quy trình triển khai. Việc áp dụng IaC không chỉ giúp giảm thiểu sai sót trong quá trình cấu hình mà còn tạo điều kiện thuận lợi cho việc quản lý phiên bản của hạ tầng tương tự như quản lý mã nguồn của ứng dụng.

Kiến trúc của UniSpace được thiết kế theo hướng độc lập với nền tảng triển khai (Platform Agnostic), cho phép hệ thống có thể mở rộng sang các môi trường Cloud như **AWS**, **Microsoft Azure** hoặc **DigitalOcean** mà không cần thay đổi đáng kể kiến trúc của ứng dụng. Đây là tiền đề để dự án từng bước tiếp cận các mô hình triển khai hiện đại và đáp ứng yêu cầu mở rộng trong tương lai.

#### **3.5. Future Observability**

Bên cạnh việc phát triển các chức năng nghiệp vụ, UniSpace được thiết kế theo định hướng **Observability**, cho phép theo dõi trạng thái hoạt động của hệ thống trong quá trình vận hành. Mặc dù các thành phần giám sát chưa được triển khai ngay trong giai đoạn đầu, kiến trúc tổng thể đã được xây dựng theo hướng mở để dễ dàng tích hợp các giải pháp Monitoring và Logging trong các phiên bản tiếp theo.

Trong lộ trình phát triển, hệ thống dự kiến tích hợp các công cụ như **Prometheus**, **Grafana** và **Alertmanager** nhằm thu thập, trực quan hóa và cảnh báo các chỉ số quan trọng của hệ thống. Các thành phần này sẽ hỗ trợ theo dõi hiệu năng của ứng dụng, mức sử dụng tài nguyên, tình trạng hoạt động của các dịch vụ cũng như phát hiện sớm các sự cố trong quá trình vận hành.

Việc chuẩn bị sẵn kiến trúc cho Observability không chỉ giúp nâng cao khả năng quản trị hệ thống mà còn tạo nền tảng để đánh giá hiệu năng, tối ưu tài nguyên và hỗ trợ quá trình triển khai trên các môi trường có quy mô lớn hơn trong tương lai.

#### **3.6. AI Assistant**

Một trong những điểm khác biệt của UniSpace là việc tích hợp **AI Assistant** dựa trên mô hình ngôn ngữ lớn (**Large Language Model – LLM**) nhằm hỗ trợ người dùng trong quá trình học tập và sử dụng hệ thống. AI Assistant được triển khai như một dịch vụ độc lập (**AI Service**), giao tiếp với Backend thông qua API, từ đó đảm bảo tính tách biệt giữa các chức năng nghiệp vụ và các chức năng xử lý trí tuệ nhân tạo.

Trong phiên bản đầu tiên, AI Assistant được phát triển dưới dạng chatbot, cho phép người dùng đặt câu hỏi bằng ngôn ngữ tự nhiên để tra cứu thông tin, giải đáp các vấn đề liên quan đến học tập và hỗ trợ sử dụng hệ thống. Việc triển khai AI dưới dạng một service riêng giúp quá trình phát triển, bảo trì và nâng cấp mô hình ngôn ngữ có thể thực hiện độc lập mà không ảnh hưởng đến các thành phần khác của ứng dụng.

Trong các phiên bản tiếp theo, AI Assistant sẽ được mở rộng nhằm cung cấp nhiều chức năng hỗ trợ học tập thông minh hơn, bao gồm tóm tắt tài liệu, sinh ghi chú tự động, tạo câu hỏi ôn tập, gợi ý kế hoạch học tập, cũng như tích hợp **Retrieval-Augmented Generation (RAG)** để nâng cao khả năng tìm kiếm và khai thác tri thức từ dữ liệu của hệ thống. Kiến trúc này giúp UniSpace sẵn sàng tiếp cận các xu hướng ứng dụng AI hiện đại trong lĩnh vực giáo dục, đồng thời tạo nền tảng cho việc phát triển các tính năng thông minh trong tương lai.

---

### **4. Lộ trình triển khai**

Đề tài được triển khai theo nhiều giai đoạn nhằm đảm bảo quá trình phát triển diễn ra tuần tự, từ việc xây dựng các chức năng cốt lõi của hệ thống đến việc chuẩn hóa kiến trúc, tự động hóa quy trình triển khai và mở rộng khả năng vận hành trong môi trường thực tế. Mỗi giai đoạn đều có mục tiêu riêng, đồng thời tạo nền tảng cho các giai đoạn tiếp theo.

#### **Phase 1 – Xây dựng ứng dụng Full Stack**

Giai đoạn đầu tập trung vào việc xây dựng nền tảng của hệ thống UniSpace. Công việc bao gồm phân tích yêu cầu, thiết kế cơ sở dữ liệu, xây dựng kiến trúc Backend và Frontend, đồng thời hoàn thiện các chức năng nghiệp vụ cốt lõi phục vụ ba nhóm người dùng gồm **Administrator**, **Lecturer** và **Student**. Đây là giai đoạn đặt nền móng cho toàn bộ dự án và quyết định cấu trúc tổng thể của hệ thống.

Các hạng mục chính bao gồm:

- Phân tích yêu cầu hệ thống.
- Thiết kế cơ sở dữ liệu.
- Thiết kế RESTful API.
- Phát triển Backend.
- Phát triển Frontend.
- Xây dựng Authentication & Authorization.
- Áp dụng Role-Based Access Control (RBAC).
- Hoàn thiện các chức năng cốt lõi của UniSpace.

#### **Phase 2 – Hoàn thiện Student Workspace**

Sau khi hoàn thiện nền tảng của hệ thống, giai đoạn tiếp theo tập trung phát triển **Student Workspace** – thành phần cốt lõi tạo nên sự khác biệt của UniSpace. Workspace được xây dựng như một không gian làm việc cá nhân, cho phép sinh viên quản lý toàn bộ quá trình học tập trên một nền tảng thống nhất thay vì sử dụng nhiều ứng dụng khác nhau.

Các chức năng được triển khai bao gồm:

- Dashboard cá nhân.
- Quản lý thời khóa biểu.
- Quản lý lịch học và lịch thi.
- Quản lý bài tập và deadline.
- Ghi chú cá nhân.
- Quản lý công việc (Task Management).
- Theo dõi tiến độ học tập.

#### **Phase 3 – AI Assistant Integration**

Sau khi các chức năng nghiệp vụ cơ bản được hoàn thiện, hệ thống sẽ tích hợp **AI Assistant** nhằm hỗ trợ người dùng trong quá trình học tập và sử dụng nền tảng. AI được triển khai dưới dạng một dịch vụ độc lập, giao tiếp với Backend thông qua API, đảm bảo khả năng mở rộng và nâng cấp trong tương lai.

Trong giai đoạn đầu, AI Assistant tập trung vào các chức năng chatbot, hỗ trợ tra cứu thông tin, giải đáp câu hỏi học tập và hỗ trợ người dùng sử dụng hệ thống. Kiến trúc AI cũng được chuẩn bị để có thể mở rộng sang các tính năng như tóm tắt tài liệu, sinh ghi chú tự động hoặc tích hợp RAG trong các phiên bản tiếp theo.

Các hạng mục chính bao gồm:

- Xây dựng AI Service (FastAPI).
- Tích hợp mô hình LLM.
- Phát triển giao diện Chatbot.
- Kết nối Backend với AI Service.
- Hoàn thiện các chức năng AI cơ bản.

#### **Phase 4 – Chuẩn hóa kiến trúc**

Sau khi hoàn thiện các chức năng chính, hệ thống sẽ được rà soát và chuẩn hóa nhằm nâng cao chất lượng mã nguồn cũng như khả năng bảo trì trong quá trình phát triển lâu dài. Giai đoạn này tập trung cải thiện kiến trúc phần mềm, chuẩn hóa cấu trúc dự án và bổ sung các thành phần hỗ trợ phát triển.

Các hạng mục chính bao gồm:

- Refactor Source Code.
- Environment Configuration.
- Error Handling.
- Logging.
- Validation.
- API Documentation.
- Tối ưu cấu trúc dự án.

#### **Phase 5 – Containerization**

Nhằm chuẩn hóa môi trường phát triển và triển khai, toàn bộ hệ thống sẽ được đóng gói bằng Docker. Các thành phần Frontend, Backend, AI Service và Database được triển khai dưới dạng các container độc lập và được điều phối bằng Docker Compose.

Các hạng mục chính bao gồm:

- Dockerfile cho Frontend.
- Dockerfile cho Backend.
- Dockerfile cho AI Service.
- Docker Compose.
- Reverse Proxy (Nginx).

#### **Phase 6 – Continuous Integration & Continuous Deployment**

Sau khi hệ thống được container hóa, quy trình phát triển sẽ được tự động hóa thông qua GitHub Actions. Pipeline được xây dựng nhằm tự động kiểm tra chất lượng mã nguồn, đóng gói ứng dụng và triển khai phiên bản mới khi có thay đổi trên kho mã nguồn.

Các hạng mục chính bao gồm:

- GitHub Actions.
- Build Source Code.
- Unit Testing.
- Docker Build.
- Docker Registry.
- Automated Deployment.

#### **Phase 7 – Infrastructure as Code**

Khi hệ thống đã sẵn sàng triển khai, Terraform sẽ được áp dụng nhằm tự động hóa việc quản lý hạ tầng dưới dạng mã. Giai đoạn này giúp chuẩn hóa quá trình triển khai và tạo nền tảng để mở rộng sang các môi trường Cloud trong tương lai.

Các hạng mục chính bao gồm:

- Terraform.
- Environment Provisioning.
- Configuration Management.

#### **Phase 8 – Observability & Monitoring**

Giai đoạn cuối tập trung xây dựng hệ thống giám sát và quan sát nhằm theo dõi tình trạng hoạt động của UniSpace trong quá trình vận hành. Các công cụ Monitoring sẽ được tích hợp để thu thập dữ liệu, trực quan hóa hiệu năng và hỗ trợ phát hiện sớm các sự cố của hệ thống.

Các hạng mục chính bao gồm:

- Prometheus.
- Grafana.
- Alert Rules.
- Logging Integration.

#### **Phase 9 – Cloud Deployment & System Expansion**

Sau khi hoàn thiện các chức năng nghiệp vụ và quy trình phát triển, hệ thống sẽ được mở rộng để triển khai trên nền tảng điện toán đám mây **Amazon Web Services (AWS)**. Giai đoạn này tập trung vào việc nâng cao khả năng mở rộng, tính sẵn sàng và khả năng vận hành của hệ thống trong môi trường thực tế, đồng thời khai thác các dịch vụ Cloud nhằm tối ưu hiệu năng và độ tin cậy của ứng dụng.

Việc triển khai trên AWS không chỉ giúp UniSpace đáp ứng nhu cầu phục vụ nhiều người dùng đồng thời mà còn tạo điều kiện áp dụng các kiến trúc hiện đại như triển khai container trên Kubernetes, cân bằng tải, quản lý tên miền và tự động mở rộng tài nguyên theo nhu cầu sử dụng. Đây cũng là bước phát triển quan trọng nhằm đưa dự án từ môi trường phát triển và thử nghiệm sang một kiến trúc có khả năng vận hành gần với hệ thống thực tế trong doanh nghiệp.

Các hạng mục dự kiến bao gồm:

- Triển khai hệ thống trên **Amazon Web Services (AWS)**.
- Provision hạ tầng bằng **Terraform** trên môi trường Cloud.
- Triển khai ứng dụng bằng **Amazon Elastic Kubernetes Service (Amazon EKS)**.
- Quản lý và phân phối Docker Image thông qua **Amazon Elastic Container Registry (Amazon ECR)**.
- Cấu hình **Application Load Balancer (ALB)** và **Amazon Route 53** để định tuyến truy cập.
- Thiết lập chứng chỉ SSL/TLS và tên miền công khai.
- Mở rộng khả năng mở rộng và tính sẵn sàng của hệ thống thông qua các dịch vụ của AWS.

---

### 5. Danh sách màn hình & tính năng theo từng role

#### 5.1. Administrator

| Màn hình | Chức năng |
|----------|-----------|
| Dashboard | Thống kê tổng quan hệ thống (số user, SV, lớp, học kỳ hiện tại) |
| Quản lý người dùng | CRUD User, gán Role, kích hoạt/vô hiệu hóa tài khoản |
| Quản lý Khoa | CRUD Faculty |
| Quản lý Ngành | CRUD Major (thuộc Khoa) |
| Quản lý Năm học | CRUD AcademicYear |
| Quản lý Học kỳ | CRUD Semester (thuộc Năm học) |
| Quản lý Lớp sinh hoạt | CRUD StudentClass (VD: MMTT2023.2), gán cố vấn học tập |
| Quản lý Chương trình đào tạo | CRUD Curriculum, CurriculumCourse (môn bắt buộc/tự chọn) |
| Quản lý Học phần | CRUD Course (mã, tên, tín chỉ) |
| Quản lý Lớp học phần | CRUD Class, gán giảng viên, gán lịch học |
| Đăng ký học phần cho SV | Gán sinh viên vào lớp học phần |
| Quản lý Lịch thi | CRUD ExamSchedule, phân công giám thị |
| Quản lý Điểm rèn luyện | Nhập điểm rèn luyện theo kỳ |
| Duyệt dịch vụ hành chính | Xem và xử lý phiếu yêu cầu (giấy xác nhận, bảng điểm...) |
| Duyệt đơn thi lại/hoãn thi | Review và phê duyệt ExamRetake |
| Duyệt phúc khảo điểm | Review và giải quyết GradeReview |
| Duyệt thôi học/bảo lưu | Review và phê duyệt LeaveOfAbsence |
| Quản lý Học bổng | CRUD Scholarship, phê duyệt StudentScholarship |
| Xét tốt nghiệp | Review GraduationApplication, kiểm tra điều kiện |
| Quản lý Học phí | Cập nhật trạng thái học phí sinh viên |

#### 5.2. Lecturer (Giảng viên)

| Màn hình | Chức năng |
|----------|-----------|
| Dashboard | Lớp đang dạy, thông báo mới, bài nộp chờ chấm |
| Danh sách lớp học phần | Xem danh sách lớp đang phụ trách trong kỳ |
| Chi tiết lớp học | Xem danh sách sinh viên, lịch học |
| Quản lý tài liệu | Upload/xóa tài liệu học tập cho từng lớp |
| Quản lý bài tập | CRUD Assignment, xem danh sách bài nộp |
| Chấm điểm bài tập | Xem bài nộp (Submission), nhập điểm + phản hồi |
| Nhập điểm thành phần | Nhập điểm chuyên cần, giữa kỳ, cuối kỳ theo Enrollment |
| Tạo thông báo | Gửi thông báo đến lớp học phần |
| Diễn đàn lớp | Đọc và trả lời câu hỏi trong ForumPost |
| Lịch coi thi | Xem lịch phân công coi thi |
| Khảo sát giảng dạy | Xem kết quả khảo sát (ẩn danh) |
| Quản lý khóa luận | Xem tiến độ và chấm điểm khóa luận (vai trò GVHD) |
| Quản lý đề tài NCKH | Xem và đánh giá đề tài NCKH (vai trò GVHD) |

#### 5.3. Student (Sinh viên)

| Nhóm | Màn hình | Chức năng |
|------|----------|-----------|
| **HỌC VỤ** | Dashboard | GPA tích lũy, tín chỉ tích lũy, điểm rèn luyện, TKB hôm nay, biểu đồ GPA, cố vấn học tập |
| | Thời khóa biểu | Xem lịch học theo tuần/tháng, tích hợp từ ClassSchedule |
| | Bảng điểm | Tab: Tổng hợp theo kỳ / Chi tiết từng môn / Theo CTĐT |
| | Điểm rèn luyện | Xem điểm rèn luyện từng kỳ + xếp loại |
| | Lịch thi | Xem ExamSchedule của các lớp đã đăng ký |
| | Lịch sinh hoạt | Xem ScheduleEvent cá nhân |
| | Khảo sát giảng dạy | Điền TeachingSurvey cho các lớp đang học |
| **THI CỬ** | Đăng ký thi lại/hoãn | Tạo ExamRetake, theo dõi trạng thái |
| | Phúc khảo điểm | Tạo GradeReview, theo dõi kết quả |
| **GIẤY TỜ** | Dịch vụ hành chính | Tạo ServiceRequest, theo dõi tiến độ xử lý |
| **TÀI CHÍNH** | Học phí | Xem TuitionFee từng kỳ, trạng thái đóng |
| | Học bổng | Xem StudentScholarship, trạng thái nhận |
| **CUỘC SỐNG** | Thông tin bảo hiểm | Xem InsuranceInfo |
| | Đăng ký gửi xe | CRUD ParkingRegistration |
| | Thôi học/Bảo lưu | Tạo LeaveOfAbsence, theo dõi trạng thái |
| **WORKSPACE** | Ghi chú cá nhân | CRUD Note (Markdown, tags, ghim) |
| | Công việc | CRUD Task (Todo/In-Progress/Done, priority) |
| | Lịch cá nhân | CRUD ScheduleEvent (calendar view) |
| **HỌC TẬP** | Tài liệu lớp | Xem Material theo từng lớp đã đăng ký |
| | Bài tập & Deadline | Xem Assignment, nộp bài (Submission) |
| | Diễn đàn lớp | Đặt câu hỏi (ForumPost), đọc phản hồi |
| **KHÁC** | Hồ sơ cá nhân | Cập nhật thông tin, upload ảnh đại diện |
| | Chứng chỉ | Upload và xem Certification (ngoại ngữ, GDQP) |
| | Đề tài NCKH | Tạo và theo dõi ResearchProject |
| | Khóa luận | Xem trạng thái Thesis, upload báo cáo |
| | Xét tốt nghiệp | Tạo GraduationApplication, xem kết quả |

---

### 6. Business Rules cốt lõi

#### 6.1. Tính điểm & GPA

- Điểm môn học được tính theo **thang 10** từ các cột điểm thành phần (có trọng số).
- Điểm chữ quy đổi từ điểm số (thang 10):

| Điểm số (thang 10) | Điểm chữ | GPA (thang 4) |
|--------------------|----------|---------------|
| 8.5 – 10.0 | A | 4.0 |
| 8.0 – 8.4 | B+ | 3.5 |
| 7.0 – 7.9 | B | 3.0 |
| 6.5 – 6.9 | C+ | 2.5 |
| 5.5 – 6.4 | C | 2.0 |
| 5.0 – 5.4 | D+ | 1.5 |
| 4.0 – 4.9 | D | 1.0 |
| < 4.0 | F | 0.0 |

- **GPA học kỳ** = Tổng (Điểm chữ × Số tín chỉ) / Tổng số tín chỉ học kỳ đó.
- **GPA tích lũy** = Tổng (Điểm chữ × Số tín chỉ tất cả kỳ) / Tổng số tín chỉ tích lũy.
- Môn **F** không tính vào tín chỉ tích lũy nhưng vẫn tính vào GPA.

#### 6.2. Xếp loại học lực

| GPA tích lũy (thang 4) | Xếp loại |
|------------------------|----------|
| 3.60 – 4.00 | Xuất sắc |
| 3.20 – 3.59 | Giỏi |
| 2.50 – 3.19 | Khá |
| 2.00 – 2.49 | Trung bình |
| < 2.00 | Yếu |

#### 6.3. Xếp loại Điểm rèn luyện

| Điểm rèn luyện | Xếp loại |
|----------------|----------|
| 90 – 100 | Xuất sắc |
| 80 – 89 | Tốt |
| 65 – 79 | Khá |
| 50 – 64 | Trung bình |
| 35 – 49 | Yếu |
| < 35 | Kém |

#### 6.4. Điều kiện xét tốt nghiệp

Sinh viên đủ điều kiện xét tốt nghiệp khi:

- Tích lũy đủ số tín chỉ theo CTĐT (thường 130 tín chỉ).
- GPA tích lũy ≥ 2.0 (thang 4).
- Hoàn thành các chứng chỉ đầu ra (ngoại ngữ, GDQP).
- Không còn môn nợ (chưa qua).
- Không đang trong tình trạng bảo lưu hoặc bị đình chỉ.

#### 6.5. Phân quyền dữ liệu (Data Access Control)

- **Student** chỉ xem được dữ liệu của chính mình (grades, enrollments, notes, tasks...).
- **Student** chỉ xem được tài liệu và bài tập của lớp mình đã đăng ký.
- **Lecturer** chỉ quản lý lớp học phần mình đang phụ trách.
- **Lecturer** không xem được dữ liệu workspace cá nhân của sinh viên (Note, Task).
- **Admin** có quyền truy cập toàn bộ hệ thống.
- **Khảo sát giảng dạy**: Giảng viên chỉ xem kết quả tổng hợp, không biết SV nào trả lời gì.

#### 6.6. Soft Delete

Các bản ghi sau đây dùng Soft Delete (`deletedAt`) thay vì xóa hoàn toàn:

`User`, `Note`, `Task`, `Message`, `ForumPost`, `ForumReply`, `Material`, `Assignment`, `ScheduleEvent`

#### 6.7. File Upload

- Kích thước tối đa: **10MB** mỗi file.
- Định dạng cho phép: `pdf`, `docx`, `xlsx`, `pptx`, `jpg`, `png`, `zip`.
- Lưu trữ: thư mục `backend/uploads/` (local development), S3 (production).
- URL truy cập file: `/api/v1/files/{filename}` (có kiểm tra quyền).