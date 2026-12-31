# Agentic GBL — Hướng dẫn sử dụng

Website giới thiệu bài báo *Toward Game-Based Learning in the Era of Agentic AI*. Trang web chạy trực tiếp trên trình duyệt, không cần cài framework hay backend.

## 1. Yêu cầu

- Windows, macOS hoặc Linux có trình duyệt hiện đại như Chrome, Edge hoặc Firefox.
- Một trong các cách chạy website:
  - Python 3 (đã có sẵn trên nhiều máy).
  - Visual Studio Code với tiện ích Live Server.
- Kết nối Internet để tải Google Fonts, Font Awesome và Chart.js. Nếu không có Internet, phần nội dung chính vẫn xem được nhưng font, biểu tượng hoặc biểu đồ có thể không hiển thị đầy đủ.

## 2. Cài đặt và khởi chạy

### Cách A — Chạy bằng Python

1. Tải hoặc giải nén thư mục dự án về máy.
2. Mở PowerShell trong thư mục chứa `index.html`.
   - Có thể mở thư mục bằng File Explorer, nhấp thanh địa chỉ, gõ `powershell` rồi nhấn Enter.
3. Chạy lệnh:

   ```powershell
   python -m http.server 4173
   ```

   Nếu lệnh `python` không hoạt động, thử:

   ```powershell
   py -m http.server 4173
   ```

4. Mở trình duyệt và truy cập:

   [http://localhost:4173](http://localhost:4173)

5. Để dừng máy chủ, quay lại cửa sổ PowerShell và nhấn `Ctrl+C`.

### Cách B — Chạy bằng VS Code và Live Server

1. Mở thư mục dự án trong VS Code.
2. Cài tiện ích **Live Server** nếu máy chưa có.
3. Mở `index.html`, nhấp chuột phải và chọn **Open with Live Server**.
4. Trình duyệt sẽ mở website. Dùng nút **Go Live** trên thanh trạng thái VS Code để chạy hoặc dừng máy chủ.

> Có thể mở trực tiếp `index.html` bằng trình duyệt, nhưng chạy qua máy chủ cục bộ thường ổn định hơn.

## 3. Điều hướng website

Thanh điều hướng ở đầu trang có ba mục:

- **Tổng quan:** giới thiệu bài toán, so sánh cách học truyền thống với mô hình học qua trò chơi, các số liệu và ý tưởng “Mở hộp phản hồi”.
- **Lý do & mô phỏng:** trình bày vấn đề nghiên cứu, quy trình hệ thống và các hoạt động tương tác.
- **Phòng họp AI:** chọn đề xuất, xem các giám khảo tranh biện và đọc đánh giá tổng hợp.

Chọn một mục trên thanh điều hướng để chuyển trang. Nút trong phần đầu trang cũng có thể đưa bạn thẳng đến trang mô phỏng hoặc Phòng họp AI.

## 4. Sử dụng trang “Lý do & mô phỏng”

### Khám phá quy trình

1. Trong phần **Chọn chế độ chơi**, chọn **Free Mode** hoặc **Campaign Mode**.
2. Nhấp vào từng bước để xem phần giải thích.
   - **Free Mode:** tạo đề bài, hỏi đáp với tác tử, nhập đề xuất, nhận đánh giá và đến Idea Street.
   - **Campaign Mode:** khám phá các tuyến thử thách theo cốt truyện.

### Chơi Knowledge Card Duel

1. Tìm phần **Pitch Battle**.
2. Chọn một thẻ:
   - **SSR — Creative Card:** đúng trừ 25 điểm ngân sách đối thủ; sai trừ 25 điểm đội mình.
   - **SR — Strategy Card:** mức trừ 20 điểm.
   - **R — Media Card:** mức trừ 15 điểm.
3. Chọn đáp án trước khi hết thời gian của lượt.
4. Trả lời đúng sẽ làm giảm ngân sách đối thủ và cộng xu; trả lời sai sẽ làm giảm ngân sách đội mình.
5. Trả lời hết câu hỏi để xem đội nào đang dẫn trước. Bấm **Đặt lại trận đấu** để chơi lại.

### Mua vật phẩm ở Idea Street

- Xu kiếm được từ câu trả lời đúng được dùng để mua bảng hiệu.
- Chọn **Trang bị** ở vật phẩm muốn mua. Nếu chưa đủ xu, website sẽ báo.
- Có thể chơi lại trận đấu để kiếm thêm xu.

## 5. Sử dụng trang “Phòng họp AI”

1. Chọn một trong ba kịch bản đề xuất TeaPure:
   - **Hạng C — Wave Media:** định vị khá rõ nhưng thiếu chi phí và kế hoạch thực thi.
   - **Hạng A — Tối ưu ngân sách:** phân bổ ngân sách, KPI và hiệu quả đầu tư rõ ràng.
   - **Hạng B- — Thiên sáng tạo:** ý tưởng nổi bật nhưng phần vận hành còn yếu.
2. Hoặc nhập ý tưởng ngắn vào ô **Hoặc nhập ý tưởng ngắn**, rồi bấm **Phân tích**. Đây là phân tích mô phỏng theo từ khóa, không gửi dữ liệu đến một dịch vụ AI.
3. Nhấp vào tên một giám khảo để xem chuyên môn và cách tiếp cận của vai trò đó.
4. Bấm **Bắt đầu phiên họp** để phát lần lượt các lượt tranh biện.
5. Bấm nút tạm dừng để dừng phiên hiện tại; bấm **Phát lại** để chạy lại từ đầu.
6. Bật **Đọc thành tiếng** trước hoặc trong phiên họp để trình duyệt đọc tên vai trò, người được phản biện và toàn bộ nội dung nhận xét bằng tiếng Việt.
7. Xem kết quả ở bảng bên phải:
   - **Biểu đồ Radar:** đánh giá đề xuất theo chín chiều.
   - **Điểm chữ:** xếp hạng tổng hợp của kịch bản.
   - **Tổng kết chung, Điểm mạnh chính, Điểm cần cải thiện:** giải thích phán quyết.

## 6. Lưu ý về giọng đọc và tính năng mô phỏng

- Giọng đọc sử dụng chức năng đọc văn bản có sẵn của trình duyệt/hệ điều hành. Website đặt ngôn ngữ là tiếng Việt và ưu tiên giọng `vi-VN` nếu có.
- Nếu không nghe được tiếng Việt, hãy kiểm tra âm lượng, quyền âm thanh và danh sách giọng đọc của hệ điều hành. Có thể cần cài thêm giọng tiếng Việt trong cài đặt Windows hoặc dùng trình duyệt có giọng tiếng Việt.
- Biểu đồ Radar cần tải Chart.js từ CDN; cần kết nối Internet để hiển thị biểu đồ.
- Website là bản trình diễn tương tác chạy phía trình duyệt. Các nhận xét, điểm số và phản biện được soạn sẵn để minh họa, không phải kết quả phân tích trực tiếp từ một mô hình AI đang chạy.

## 7. Các tệp chính

| Tệp | Chức năng |
| --- | --- |
| `index.html` | Cấu trúc nội dung và các trang |
| `style.css` | Giao diện, bố cục responsive và hiệu ứng |
| `script.js` | Điều hướng, trò chơi, phòng họp AI và các tương tác |
| `towardgame-basedlearning.pdf` | Tài liệu bài báo / slide tham khảo |
