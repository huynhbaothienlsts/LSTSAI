# Trạng thái triển khai LSTS AI Academy

Cập nhật: 2026-12-18

## Phạm vi và nguyên tắc

- Đặc tả chính: `LSTS_AI_Academy_Codex.md` (đã đọc đủ 196 dòng, gồm phụ lục 84 tiết).
- Chỉ xây dựng và kiểm thử cục bộ. **Chưa push, chưa deploy, chưa thay đổi cài đặt GitHub Pages.**
- Bảo toàn website tĩnh cũ trong lịch sử Git; bản mới sẽ dùng React + TypeScript + Vite, hash routing và dữ liệu tĩnh.

## Giai đoạn 1 — cấu trúc dữ liệu và điều hướng: hoàn thành

- Cấu hình trường/năm học tách riêng; hash routing và đủ 9 mục.
- 7 khối, 42 module, 84 tiết có ID ổn định; tìm tiếng Việt có/không dấu.
- Giao diện responsive navy–teal–warm, font hệ thống hỗ trợ tiếng Việt.

## Giai đoạn 2 — G06-M01 và G11-M02: hoàn thành

- G06-M01 có máy tính bỏ túi, đèn hẹn giờ, trợ lí ảo và cửa tự mở chưa đủ dữ kiện.
- G11-M02 có chatbot/NLP/thị giác/cảm biến/mạng nơ-ron và phân lớp/phân cụm bằng dữ liệu thư viện.
- Có bài tự học, hoạt động, hiểu lầm, minh chứng, phản tư, câu hỏi, phiếu A4 và bản ngoại tuyến.

## Giai đoạn 3 — 42 module và 11 mô phỏng: hoàn thành chức năng cốt lõi

- 42 module, 84 tiết, 210 câu hỏi; mỗi module có hỗ trợ, mở rộng và phương án giấy.
- 11 lab thay đổi kết quả theo đầu vào, giải thích, giới hạn và đặt lại.
- Cần tăng kiểm thử hành vi tự động hai đầu vào/lab trước công bố.

## Giai đoạn 4 — thử thách, học liệu, trình chiếu: hoàn thành phần lớn

- 7 chuỗi thử thách; Responsible AI; 52 thuật ngữ; Gallery trung thực.
- 42 phiếu, 42 bản ngoại tuyến, 42 CSV, 7 mẫu dự án, 126 link Canvas.
- Có chế độ khách, lưu cục bộ tùy chọn, XP theo tiết, xóa tiến độ, in và trình chiếu có đồng hồ.
- **Còn thiếu:** cấp huy hiệu module/khối và chứng nhận in đầy đủ theo điều kiện đặc tả.

## Giai đoạn 5 — kiểm thử và đóng gói: hoàn thành phần build

- `npm test`: 4/4 đạt.
- `npm run build`: đạt (generate + validate + typecheck + Vite build).
- Đã kiểm tra link sâu và giao diện 390 × 844, 768 × 1024, 1440 × 900; không tràn ngang.
- Workflow Pages chỉ chạy thủ công bằng `workflow_dispatch`.
- Chi tiết và giới hạn: `QA.md`.

## Lỗi/ghi chú

- npm cảnh báo khóa `.npmrc` `node-linker`; không ảnh hưởng build hiện tại.
- Bộ khung Next/Vinext cũ còn trong `app/`; bản GitHub Pages dùng `src/` và Vite.
- Chưa duyệt học thuật toàn bộ 84 tiết bởi tổ chuyên môn.
- Chưa push và chưa deploy.

## Bước tiếp theo

1. Người dùng xem bản cục bộ và phản hồi giao diện/nội dung.
2. Hoàn thiện huy hiệu/chứng nhận và tăng kiểm thử 11 lab.
3. Tổ chuyên môn duyệt học liệu và mã yêu cầu cần đạt.
4. Chỉ sau phê duyệt mới commit/push và chạy deploy thủ công.
