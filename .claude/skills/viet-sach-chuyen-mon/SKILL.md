---
name: viet-sach-chuyen-mon
description: Biên tập hoặc kiểm tra sách nghề PM phần mềm tiếng Việt, tình huống và template FoodNow.
---

# Viết sách PM để người đọc ra quyết định

1. Đọc brief của chương, mục văn phong, case study bible và Definition of Done trong README. Đối chiếu chương lân cận, mẫu Markdown/CSV và phụ lục. Nếu đổi giả định FoodNow, cập nhật dữ kiện gốc và kiểm các nơi dẫn chiếu.
2. Mở bằng một cuộc họp hoặc câu hỏi có hậu quả công việc. Nêu cách PM chọn phương án, ai quyết và chốt lại ở đâu. Viết tiếng Việt tự nhiên với ví dụ làm được; không biến mọi đoạn thành danh sách, khẩu hiệu hoặc kéo dài vì quota.
3. Phân biệt baseline, dự báo và cam kết; mỗi con số cần đơn vị, giả định và phép tính có thể làm lại. Không biến thước đo của một đội như story point thành KPI chung. Tách mô phỏng FoodNow khỏi kết quả thực tế. Cho đáp án mẫu nêu cả điều gì sẽ đổi nếu giả định không đúng.
4. Kiểm nguồn chính thức theo ngày cho tài liệu PMI, Scrum Guide, PeopleCert hoặc ISO trước khi sửa khẳng định. Không đồng nhất PMBOK với đề cương thi PMP, Product Owner với Sponsor, Sprint Review với UAT hay một giải pháp tổ chức với quy tắc của Scrum.
5. Chạy `npm test` để kiểm bản thảo, build, mục lục và liên kết HTML. Đọc mạch “mục lục → chương → ví dụ → template → chương kế” và so lại phép tính. GitHub Pages phục vụ `dist/`: đưa các HTML đã đổi vào commit; không xóa PDF khi build web. Chỉ nói PDF đã làm mới nếu dựng và mở thành công. Báo phạm vi đọc sâu và các cảnh báo còn tồn tại, không mặc định test cấu trúc là review chuyên môn.
