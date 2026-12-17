/* ==========================================================================
   CHANGELOG.JS - NHẬT KÍ THAY ĐỔI TỰ ĐỘNG HIỂN THỊ MỖI LẦN VÀO WEB
   ==========================================================================

   HƯỚNG DẪN CÁCH GHI CHANGELOG MẪU (ĐẦY ĐỦ THỨ - NGÀY - GIỜ):
   --------------------------------------------------------------------------
   Mỗi khi cập nhật trang web, bạn chỉ cần thêm một khối đối tượng (object)
   MỚI NHẤT lên ĐẦU mảng `entries` bên dưới theo đúng mẫu chuẩn sau:

   {
     version: "v2.2.0",                  // Số phiên bản (tăng dần: v2.1.0 -> v2.2.0)
     weekday: "Thứ Sáu",                 // Thứ trong tuần: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ Nhật
     date: "18/12/2026",                 // Ngày/Tháng/Năm đầy đủ (DD/MM/YYYY)
     time: "08:30",                      // Giờ:Phút cụ thể theo định dạng 24h (HH:MM)
     tag: "Mới",                         // Nhãn phân loại: "Mới" | "Cải tiến" | "Sửa lỗi" | "Tối ưu"
     title: "Tiêu đề ngắn gọn bản cập nhật",
     highlights: [
       "Mô tả thay đổi thứ 1 thật rõ ràng, ngắn gọn.",
       "Mô tả thay đổi thứ 2 (có thể dùng thẻ <strong>...</strong> để nhấn mạnh).",
       "Mô tả thay đổi thứ 3..."
     ]
   },

   LƯU Ý QUAN TRỌNG:
   1. Luôn đặt bản cập nhật MỚI NHẤT ở vị trí đầu tiên trong danh sách `entries`.
   2. Nhớ có dấu phẩy `,` ngăn cách giữa các khối `{ ... },`.
   3. Điền đủ `weekday` (Thứ), `date` (Ngày/Tháng/Năm) và `time` (Giờ:Phút)
      để hộp thoại Nhật kí thay đổi hiển thị chuẩn xác khi học sinh vào web.
   ========================================================================== */

window.KHTN_CHANGELOG = {
  appName: "Ôn Tập Cuối HK1 · KHTN 7 (Bài 3 – Bài 13)",
  subtitle: "Trường THCS Phong Phú · Cập nhật tự động từ changelog.js",
  entries: [
    {
      version: "v2.1.0",
      weekday: "Thứ Năm",
      date: "17/12/2026",
      time: "19:35",
      tag: "Mới",
      title: "Sắp xếp lại bố cục dễ nhìn · Hoàn thiện 3D 20 Nguyên tố & Chế độ học từ Dễ → Nâng cao",
      highlights: [
        "<strong>Bố cục mới thoáng &amp; dễ chọn:</strong> Nút chọn chế độ rõ nét, thanh Lộ trình nhanh 4 cấp độ ngay đầu trang, tăng độ tương phản và cỡ chữ linh hoạt (Vừa / Lớn).",
        "<strong>Nguyên tử 3D Xoay 360° đủ 20 nguyên tố (H → Potassium K → Ca):</strong> Kéo/vuốt xoay tự do 360° mọi hướng, đổi kiểu quỹ đạo <em>3D Đan xen</em> ↔ <em>Đồng phẳng dễ đếm lớp</em>, bấm từng lớp vỏ để tô sáng electron, chuyển đổi giữa Danh sách 1→20 và Bảng tuần hoàn.",
        "<strong>Đầy đủ lộ trình Dễ nhớ → Nâng cao:</strong> Cấp 1 (Mẹo 30s, Lý thuyết Bài 3–13, Flashcard 3D có Tự trình chiếu) → Cấp 2 (Săn 20 Nguyên tố, 12 Điền khuyết, 4 bộ Ghép thẻ, Đua 60s lưu kỷ lục) → Cấp 3 (40 Trắc nghiệm, 4 Đúng/Sai 16 ý, Đề Tổng hợp 15 phút) → Cấp 4 (16 Tự luận có đồ thị SVG, 3 Phòng Lab, Trình sinh bài Toán vô hạn 4 dạng).",
        "<strong>Tự tối ưu 100% mọi máy &amp; mọi màn hình:</strong> Tự nhận diện cấu hình máy + theo dõi FPS thực tế để điều chỉnh độ mượt, tự ngắt vòng lặp nền khi không xem Lab/3D, responsive từ điện thoại nhỏ đến màn hình rộng.",
        "<strong>Hộp thoại Nhật kí thay đổi (Changelog):</strong> Tự động hiển thị mỗi lần vào web, đọc trực tiếp từ <code>changelog.js</code>.",
         "<strong>Vẫn có thể còn bug (lỗi)!</strong> BETA"
      ]
      ]
    },
    {
      version: "v2.0.0",
      weekday: "Thứ Năm",
      date: "17/12/2026",
      time: "19:10",
      tag: "Cải tiến",
      title: "Bổ sung Nguyên tử 3D, Phòng Lab so sánh 2 xe &amp; Bảng tuần hoàn mini",
      highlights: [
        "Tích hợp mô hình nguyên tử 3D tương tác bằng Canvas 3D cho 20 nguyên tố đầu tiên (mặc định Potassium K, Z = 19).",
        "Bổ sung Phòng Lab Mô phỏng Chuyển động &amp; Đồ thị s–t với 2 xe chạy song song để so sánh độ dốc.",
        "Thêm Công cụ tự ghép nguyên tố/nhóm nguyên tử tính Quy tắc Hóa trị &amp; % Khối lượng."
      ]
    },
    {
      version: "v1.0.0",
      weekday: "Thứ Năm",
      date: "17/12/2026",
      time: "18:45",
      tag: "Mới",
      title: "Ra mắt hệ thống ôn tập KHTN 7 chuẩn 100% đề cương PDF (Bài 3 – Bài 13)",
      highlights: [
        "Số hóa trọn vẹn 10 trang tài liệu PDF: 20 nguyên tố hóa học, Lý thuyết Bài 3–13, 40 câu Trắc nghiệm, 4 câu Đúng–Sai (16 ý) và 16 bài Tự luận (4 dạng).",
        "Xây dựng cổng đăng nhập tự động chuẩn hóa Họ tên, Lớp, Trường tiếng Việt và lưu tiến độ vĩnh viễn trên <code>localStorage</code>.",
        "Chuẩn hóa khoa học 2 lỗi đánh máy trong PDF gốc (tốc độ truyền âm <code>v<sub>khí</sub> &lt; v<sub>lỏng</sub> &lt; v<sub>rắn</sub></code> và đánh số ý b trang 7)."
      ]
    }
  ]
};
