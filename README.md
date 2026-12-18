# LSTS AI Academy

Website tự học và hỗ trợ giảng dạy chương trình **LSTS AI Literacy & Responsible Innovation** cho học sinh khối 6–12, năm học mặc định 2026–2027.

## Phạm vi hiện có

- 7 khối, 42 chuyên đề, 84 tiết học và 210 câu tự luyện.
- 9 khu vực: Trang chủ, Lộ trình, Khóa học, Phòng thực hành, Thử thách, AI có trách nhiệm, Thuật ngữ, Sản phẩm và Học liệu.
- 11 mô phỏng chạy hoàn toàn trên thiết bị, không gửi dữ liệu lên mạng.
- 42 phiếu A4, 42 bản HTML ngoại tuyến, 42 tệp CSV giả lập và 7 mẫu dự án tự biên soạn.
- 126 liên kết Canvas có ID ổn định.

## Chạy trên máy

Yêu cầu Node.js 22 trở lên.

```text
npm ci
npm run dev
```

Kiểm tra và tạo bản production:

```text
npm test
npm run build
npm run preview
```

## Cập nhật nội dung

- Cấu hình trường: `src/config.ts`.
- Khung 42 module và 84 tiết: `src/data/curriculum.ts`.
- Thuật ngữ: `src/data/glossary.ts`.
- Thuật toán và giao diện lab: `src/components/Labs.tsx`.
- `npm run generate` sinh lại phiếu, bản ngoại tuyến, CSV và `public/canvas-links.csv` từ nguồn nội dung.
- Giữ nguyên ID dạng `G06-M01`, `G06-T01` khi sửa tên để liên kết Canvas không thay đổi.

## Canvas LMS

1. Dùng `public/canvas-links.csv`, hoặc tạo URL đầy đủ bằng:
   `npm run canvas:links -- https://username.github.io/repository`
2. Trong Canvas, thêm **External URL**, dán URL tương ứng và ưu tiên **Load in a new tab**.
3. Canvas là nơi giao/nộp bài và ghi kết quả chính thức; website chỉ lưu tiến độ tự luyện trên thiết bị khi người dùng chủ động bật.

## GitHub Pages — chỉ triển khai thủ công

1. Push mã nguồn sau khi được nhà trường phê duyệt.
2. Trong Settings → Pages, chọn **GitHub Actions**.
3. Mở Actions → **Build and deploy LSTS AI Academy** → **Run workflow**.
4. Workflow chạy `npm ci`, test, kiểm tra nội dung, typecheck và build trước khi công bố.
5. Kiểm tra trang đầu và một liên kết sâu dạng `/#/lesson/G06-T01`.

Không có sự kiện tự deploy khi push. Muốn khôi phục, checkout commit đã duyệt trước đó, build lại và chạy workflow thủ công.

## Quyền riêng tư

Không có analytics, quảng cáo, đăng nhập, webcam, micro hoặc API AI. Chế độ khách là mặc định. Khi bật lưu cục bộ, website chỉ lưu ID tiến độ, XP và tùy chọn; không lưu tên hay nội dung nhập tự do.
