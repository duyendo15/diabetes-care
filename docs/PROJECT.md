# Diabetes Care: đề xuất ý tưởng dự án

Đề xuất bởi Duyen Do, ngày 25/12/2026

## 1. Project Information – Thông tin dự án

| Nội dung | Mô tả |
| --- | --- |
| Project Name | Diabetes Care |
| Project Type | Web Application |
| Project Domain | Helpdesk chăm sóc sức khỏe cho bệnh nhân tiểu đường |
| Proposed By | Duyen Do |
| Technology | React, TypeScript, Express, SQLite, Mastra, CopilotKit, LangGraph |

## 2. Project Overview – Tổng quan dự án

- **Vấn đề giải quyết:** bệnh nhân tiểu đường có nhiều câu hỏi giữa hai lần khám nhưng khó tìm được câu trả lời đáng tin.
- **Đối tượng sử dụng:** bệnh nhân tiểu đường, điều dưỡng và bác sĩ.
- **Mục đích chính:** giúp bệnh nhân nhận câu trả lời có nguồn, và giúp nhân viên y tế xử lý câu hỏi nhanh hơn.
- **Cách hoạt động:** bệnh nhân hỏi trong khung chat, AI trả lời dựa trên thư viện bài viết. Câu nào cần chuyên môn thì bệnh nhân xác nhận để tạo phiếu hỗ trợ (ticket). AI soạn nháp, điều dưỡng sửa và duyệt rồi câu trả lời mới được gửi.

## 3. Problem Statement – Vấn đề cần giải quyết

- Bệnh nhân khó biết câu trả lời nào trên mạng hoặc từ AI là đáng tin.
- Câu hỏi thường nảy ra ở nhà, khi không có điều dưỡng hay bác sĩ để hỏi.
- Bệnh nhân có thể không nhận ra chỉ số hoặc triệu chứng cần đi cấp cứu.
- Câu hỏi khẩn cấp dễ bị lẫn trong nhiều câu hỏi lặp lại.
- Điều dưỡng thường thiếu chỉ số gần đây của bệnh nhân khi trả lời.

## 4. Target Users – Đối tượng người dùng

- **Patient (bệnh nhân):** hỏi AI, đọc bài viết, tạo và theo dõi phiếu của mình, ghi nhật ký sức khỏe.
- **Staff (điều dưỡng, bác sĩ):** xem mọi phiếu, xem nhật ký được chia sẻ, sửa và duyệt hoặc từ chối bản nháp của AI.

## 5. Core Features – Chức năng chính

| Nhóm chức năng | Mô tả |
| --- | --- |
| Authentication | Đăng ký, đăng nhập, đăng xuất theo vai trò bệnh nhân hoặc nhân viên |
| Article Library | Bài viết về ăn uống, vận động, cách đo đường huyết và chăm sóc bàn chân |
| AI Chat | Trả lời theo bài viết, hiện thẻ bài nguồn, đề nghị tạo phiếu khi không có bài phù hợp |
| Handover to Staff | Câu hỏi về liều thuốc hoặc chẩn đoán luôn chuyển cho nhân viên, sau khi bệnh nhân xác nhận. Thay cho yêu cầu hoàn tiền trong Training Plan (mentor đồng ý ngày 30/12/2026) |
| Ticket Management | Tạo phiếu bằng form hoặc trong khung chat, theo dõi trạng thái, trao đổi tin nhắn. Chỉ nhân viên được đổi trạng thái phiếu |
| Search & Filter | Tìm phiếu và lọc theo trạng thái |
| AI Staff Support | Phân loại phiếu, xếp mức ưu tiên, tìm bài liên quan và soạn nháp trả lời |
| Staff Review | Nhân viên sửa, duyệt hoặc từ chối bản nháp trước khi gửi |

**Hai tính năng thêm** (đề xuất, chờ mentor xác nhận), chốt vào đầu Tuần 7:

| Tính năng | Mô tả |
| --- | --- |
| Warning Sign Alerts (cảnh báo dấu hiệu nguy hiểm) | Luật cố định trong code kiểm tra tin nhắn và chỉ số đường huyết trước AI. Gặp dấu hiệu nguy hiểm thì hiện hướng dẫn, khi nào cần gọi 115 và nút tạo phiếu khẩn |
| Health Log (nhật ký sức khỏe) | Bệnh nhân ghi đường huyết, bữa ăn, thuốc, và có thể chia sẻ 7 ngày gần nhất khi tạo phiếu |

> Bệnh nhân không bao giờ thấy phiếu hoặc nhật ký của người khác, dù qua giao diện, API hay AI.
>
> AI không chẩn đoán và không khuyên liều thuốc. Các ngưỡng cảnh báo cần người có chuyên môn y tế rà soát trước khi dùng thật.

## 6. Technology Stack – Công nghệ dự kiến

| Công nghệ | Mục đích |
| --- | --- |
| React, React Router | Xây dựng giao diện và điều hướng trang |
| TypeScript | Kiểm soát kiểu dữ liệu |
| Vite | Build và phát triển dự án |
| Tailwind CSS | Tạo kiểu cho giao diện |
| Node.js, Express 5, Zod | Xây dựng API, phân quyền và kiểm tra dữ liệu đầu vào |
| SQLite | Lưu người dùng, phiếu, tin nhắn, bài viết và nhật ký |
| Mastra | AI agent (trợ lý AI biết dùng công cụ) cho bệnh nhân |
| CopilotKit, AG-UI | Khung chat, thẻ bài viết và thẻ xác nhận tạo phiếu |
| LangChainJS, LangGraph | Luồng nhân viên: phân loại, soạn nháp, chờ duyệt, gửi |
| LLM API | Mô hình AI, bắt đầu bằng gói miễn phí |
| Vitest, supertest, Playwright | Kiểm thử từng phần, API và trọn luồng |
| Claude Code | Hỗ trợ lập kế hoạch và viết code, sinh viên đọc lại và kiểm tra |
| GitHub, GitHub Actions | Quản lý mã nguồn, kiểm tra tự động và deploy |

## 7. Scope & Deliverables – Phạm vi và sản phẩm bàn giao

### Phạm vi dự án

- Xây dựng giao diện cho bệnh nhân, nhân viên và khung chat AI.
- Xây dựng API, cơ sở dữ liệu và phân quyền theo vai trò.
- Xây dựng AI trả lời bệnh nhân và AI soạn nháp cho nhân viên.
- Xây dựng hai tính năng thêm.
- Dùng dữ liệu bệnh nhân giả và bài viết mẫu dựa trên nguồn y tế công khai.

**Không làm:** thanh toán, dữ liệu bệnh nhân thật, chẩn đoán, kê đơn, dự đoán đường huyết, kết nối máy đo và ứng dụng di động riêng.

### Kế hoạch thực hiện

Các mốc theo kế hoạch thực tập. Từ Tuần 7, mỗi sprint (chặng làm việc) dài một tuần. Số sprint tùy độ dài kỳ thực tập.

| Thời gian | Kết quả của dự án |
| --- | --- |
| Tuần 1 | Giao diện phiếu và bài viết chạy với dữ liệu giả. CI chạy trên mọi pull request |
| Tuần 2 | API, cơ sở dữ liệu, đăng ký và đăng nhập. Giao diện đọc từ API. Bệnh nhân chỉ thấy phiếu của mình, chỉ nhân viên được đổi trạng thái phiếu. API test chạy trong CI |
| Tuần 3 đến 4 | AI chat tìm bài viết bằng RAG, hiện thẻ bài viết và nhớ hội thoại. Tạo phiếu sau khi bệnh nhân xác nhận. Chuyển câu hỏi về liều thuốc và chẩn đoán cho nhân viên. Công cụ của AI giới hạn theo vai trò. Cảnh báo tối thiểu: gặp dấu hiệu nguy hiểm thì hiện hướng dẫn gọi 115 (chờ mentor xác nhận). Tự động deploy |
| Tuần 5 đến 6 | Phân loại phiếu và mức ưu tiên, AI soạn nháp, màn hình duyệt cho nhân viên. Phiếu chờ duyệt không mất khi server khởi động lại. API nhân viên có test. So sánh LangChain, LangGraph và Mastra |
| Sprint 1 (từ Tuần 7) | Chốt và mô tả hai tính năng thêm. Xử lý khi không có bài phù hợp, câu hỏi lạc đề, thiếu thông tin. Trạng thái đang tải, trống và lỗi |
| Sprint 2 | Cảnh báo dấu hiệu nguy hiểm, bản đầy đủ: kiểm tra cả chỉ số đường huyết và có nút tạo phiếu khẩn. Có test và eval case |
| Sprint 3 | Nhật ký sức khỏe. Có test và eval case |
| Sprint 4 | Đo chất lượng AI, ghi tỷ lệ đạt trước và sau khi sửa. Thử các câu lừa AI làm sai quy tắc |
| Sprint 5 | Kiểm thử trọn luồng bằng Playwright, chạy trong CI |
| Sprint cuối | Sửa lỗi, hoàn thiện README và demo |

### Sản phẩm bàn giao

- Source code trên GitHub, sinh viên giải thích được mọi file.
- README có sơ đồ kiến trúc, hướng dẫn cài đặt, cách sử dụng và tỷ lệ đạt của bộ đo AI.
- Ứng dụng web đã deploy, chạy trọn vẹn ba kịch bản:
  1. Bệnh nhân hỏi cách đo đường huyết. AI trả lời và hiện thẻ bài viết.
  2. Bệnh nhân hỏi điều không có trong thư viện. AI đề nghị tạo phiếu, bệnh nhân xác nhận, phiếu hiện trong danh sách.
  3. Nhân viên mở phiếu đã phân loại, sửa và duyệt bản nháp. Bệnh nhân thấy câu trả lời.
- Unit, API và end-to-end test đều qua trong CI.
- Bộ đo chất lượng AI chạy bằng một lệnh.
- Hai tính năng thêm, mỗi tính năng có test và eval case.
- Tài liệu mô tả dự án và buổi demo cuối.

## 8. Expected Outcome – Kết quả mong đợi

- Bệnh nhân nhận câu trả lời có nguồn, và mọi câu trả lời cho phiếu đều được nhân viên duyệt.
- Hiểu quy trình phát triển một ứng dụng web thực tế, từ issue đến khi deploy.
- Áp dụng React, TypeScript, Express và SQL vào một dự án hoàn chỉnh.
- Biết xây dựng AI agent có dùng công cụ và chờ con người duyệt.
- Thực hành tổ chức source code, Git, pull request và kiểm thử.
- Rèn luyện kỹ năng phân tích yêu cầu, thiết kế và triển khai chức năng.
