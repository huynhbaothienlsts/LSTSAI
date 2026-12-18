# QA — LSTS AI Academy

Ngày kiểm tra: 2026-12-18. Môi trường: Windows, Node.js 26, Vite 8, Chromium trong Codex.

## Đã chạy và đạt

- `npm test`: 4/4 kiểm tra đạt.
- `npm run build`: đạt; kiểm tra nội dung, typecheck và Vite production build đều thành công.
- Số lượng: 7 khối, 42 module, 84 tiết, 210 câu, 11 lab, 52 thuật ngữ, 42 phiếu, 42 bản ngoại tuyến, 42 CSV, 7 mẫu dự án, 126 link Canvas.
- Hash route mở trực tiếp: `/courses/11`, `/lesson/G06-T01`, `/module/G11-M02`, `/playground`, `/lab/ai-or-not`, `/resources`.
- Responsive 390 × 844, 768 × 1024 và 1440 × 900: không phát hiện tràn ngang; menu chuyển đúng giữa dạng gọn và đầy đủ.
- Kiểm tra trực quan bài `G06-T01` trên desktop và điện thoại: dấu tiếng Việt, phân cấp chữ, thanh trạng thái và nội dung không bị che.
- Chế độ khách là mặc định; tùy chọn lưu cục bộ không yêu cầu tên.
- Tài nguyên production dùng đường dẫn tương đối, phù hợp `/` và `/ten-repo/`.

## Đã kiểm tra bằng mã và dữ liệu

- ID 84 tiết là duy nhất theo quy tắc.
- Không có chuỗi nội dung giữ chỗ phổ biến.
- 11 lab có nút đặt lại, mô tả mục tiêu và giới hạn mô phỏng.
- Gallery không giả danh sản phẩm học sinh.
- Workflow Pages chỉ có `workflow_dispatch`, không tự công bố khi push.

## Chưa hoàn tất / cần kiểm tra thêm trước công bố

- Chưa kiểm thử tương tác tự động hai bộ đầu vào cho từng lab; đã kiểm tra tải trang và cấu trúc của 11 lab.
- Chưa kiểm tra bản in trên máy in vật lí; CSS A4 và bản xem in đã được tạo.
- Chưa kiểm tra VoiceOver/NVDA; đã dùng HTML semantic và điều khiển bàn phím chuẩn.
- Chưa duyệt học thuật từng câu của toàn bộ 84 tiết bởi tổ chuyên môn.
- Cơ chế huy hiệu module/khối và chứng nhận in mới có cấu trúc tiến độ/XP cơ bản, chưa đủ điều kiện cấp theo đặc tả.
- Chưa push và chưa deploy theo yêu cầu của người dùng.
