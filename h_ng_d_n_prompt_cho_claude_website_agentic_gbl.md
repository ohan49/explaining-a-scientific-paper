# ĐẶC TẢ DỰ ÁN & HƯỚNG DẪN XÂY DỰNG WEBSITE CHO CLAUDE
**Đề tài:** Toward Game-Based Learning in the Era of Agentic AI (*Ad Planning Multi-Agent Pitch Training System*)  
**Tác giả bài báo gốc:** Mengjiao Yin (AICB Lab, Wuxi Taihu University, 2026)

> **Cách sử dụng:** Bạn chỉ cần sao chép toàn bộ nội dung trong file này và dán trực tiếp cho **Claude** kèm câu lệnh: *"Hãy dựa vào bản đặc tả này và tạo cho tôi 3 file hoàn chỉnh: `index.html`, `style.css`, và `script.js`."*

---

## 1. YÊU CẦU KIẾN TRÚC TỆP (3 FILE CHÍNH)
Xây dựng website chạy trực tiếp trên trình duyệt (không cần backend/build step phức tạp) gồm đúng **3 file chính**:
1. **`index.html`**: Chứa cấu trúc ngữ nghĩa HTML5 cho cả 3 trang (chuyển đổi mượt mà bằng hệ thống Tab/SPA View hoặc Anchor điều hướng không tải lại trang), nhúng `style.css`, `script.js`, Chart.js (qua CDN), Font Awesome 6 và Google Fonts (`Cormorant Garamond`, `Be Vietnam Pro`, `JetBrains Mono`).
2. **`style.css`**: Chứa toàn bộ biến màu (`:root`), typography, layout responsive (Grid/Flexbox), hiệu ứng animation (`@keyframes`), style cho thẻ bài SSR/SR/R, thanh tiến trình và giao diện Dark Obsidian cho Phòng họp AI.
3. **`script.js`**: Chứa toàn bộ dữ liệu bài báo, logic chuyển đổi 3 trang, bộ đếm số động, trò chơi mô phỏng *Knowledge Card Duel*, hệ thống *Idea Street Economy*, mô phỏng tranh biện của *9 AI Judges* (có animation theo lượt và tuỳ chọn Text-to-Speech nếu trình duyệt hỗ trợ) cùng biểu đồ Radar 9 chiều bằng Chart.js.

---

## 2. PHONG CÁCH THIẾT KẾ (DESIGN SYSTEM)
- **Thẩm mỹ:** *Editorial Academic meets Interactive Game-Lab* (rõ ràng, hiện đại, dễ đọc cho cả người chưa đọc bài báo).
- **Bảng màu (`:root` trong `style.css`):**
  - `--bg-paper`: `#F6F3EC` (Nền giấy ấm cho Trang 1 & Trang 2)
  - `--bg-paper-dim`: `#EDE8DC` (Nền phụ / thẻ)
  - `--ink`: `#141311` (Mực chính độ tương phản cao)
  - `--ink-muted`: `#57524A` (Chữ phụ)
  - `--obsidian`: `#141311` (Nền tối cho Trang 3 - Phòng họp AI)
  - `--obsidian-soft`: `#1E1C19` (Thẻ trong nền tối)
  - `--terracotta`: `#C24926` (Điểm nhấn chính)
  - `--sage`: `#3F5A49` (Điểm nhấn tích cực / điểm mạnh)
  - `--amber`: `#D99B26` (Điểm nhấn game / tiền thưởng / SSR)
- **Typography:**
  - Tiêu đề: `Cormorant Garamond` (Serif)
  - Nội dung: `Be Vietnam Pro` (Sans-serif, hỗ trợ tiếng Việt tốt)
  - Nhãn kỹ thuật / số liệu: `JetBrains Mono` (Monospace)

---

## 3. LỘ TRÌNH & NỘI DUNG CHI TIẾT CỦA 3 TRANG CHÍNH

### Header Điều hướng (Chung cho cả 3 trang)
- Thanh menu cố định trên cùng (`position: sticky; top: 0`) gồm:
  - Logo: **Agentic GBL · AICB Lab**
  - 3 nút chuyển trang rõ ràng:
    - **Trang 1: Tổng quan** (`#page-1`)
    - **Trang 2: Lý do & Mô phỏng** (`#page-2`)
    - **Trang 3: Phòng họp AI** (`#page-3`)
- Hiệu ứng chuyển trang mượt (fade-in) và tự động cuộn lên đầu trang khi đổi view.

---

### TRANG 1: GIỚI THIỆU SƠ LƯỢC & GIẢI THÍCH TÓM TẮT
**Mục tiêu:** Giúp người đọc mới hiểu ngay bài báo nói về cái gì, vì sao quan trọng và đóng góp cốt lõi là gì.

1. **Hero Section:**
   - Tiêu đề: *Toward Game-Based Learning in the Era of Agentic AI*
   - Mô tả ngắn: Biến lớp học hoạch định quảng cáo truyền thống thành trò chơi nhập vai thực chiến với 9 tác tử AI.
   - 2 nút CTA: *Khám phá lý do & chơi mô phỏng* (chuyển sang Trang 2) và *Vào Phòng họp AI* (chuyển sang Trang 3).
   - **Thẻ đối chiếu trực quan (Animation):** So sánh *Traditional Classroom (1% Progress)* với *Multi-Agent Game-Based Classroom (Fast Feedback)*.
2. **Dải chỉ số nổi bật (Animated Counters):**
   - `9` AI Judges (Phản biện đa góc độ)
   - `10` Campaign Levels (Mỗi tuyến cốt truyện)
   - `1.3M+` Công ty Digital Avatar tại TQ (Báo cáo 2024, Nature)
   - `3` Hạng thẻ kiến thức (`SSR`, `SR`, `R`)
3. **Tóm tắt 3 ý cốt lõi ("Open the Box!"):**
   - Công tắc tương tác chuyển đổi giữa:
     - **Empty Shell (Cũ):** `Prompt` → *Hộp đen* → `Assignment` (làm bài đối phó, không có phản hồi).
     - **Open the Box! (Mới):** Mở hộp thành *phản hồi mang tính xây dựng*, *mô phỏng môi trường làm việc thực tế* và *hệ thống phần thưởng rõ ràng*.
4. **Thông điệp trích dẫn của tác giả:**
   - *"Use AI right: Don't package tasks into prompts; instead, unpack them into constructive feedbacks."*

---

### TRANG 2: LÝ DO, TRỰC QUAN HOÁ QUY TRÌNH & TRÒ CHƠI MÔ PHỎNG
**Mục tiêu:** Giải thích động lực nghiên cứu, cách hệ thống hoạt động và cho người dùng **tự tay chơi thử** để hiểu cơ chế gamification.

1. **Phần A — Lý do nghiên cứu ("The Worst-Designed Game Ever"):**
   - Nêu vấn đề thực tế (bài báo *New York Times* về sinh viên ngay cả ở Harvard vẫn bỏ tiết, dán mắt vào điện thoại).
   - 3 thẻ phân tích điểm yếu:
     1. **Delayed Feedback:** Phản hồi chậm, kẹt ở `1%`.
     2. **Tedious Gameplay:** Nhàm chán, thiếu tương tác.
     3. **Unclear Rewards:** Luật thắng–thua mơ hồ.
   - Tab tương tác **AI Behavior Research Landscape** (3 trụ cột: *Digital Intimacy*, *AI Collaboration & Production*, *AI Agency Services*).
2. **Phần B — Trực quan hoá Quy trình hoạt động (Interactive Pipeline):**
   - So sánh trực quan **2 chế độ chơi**:
     - *Free Mode (Bài tập lớn):* `Generate Brief` → `Agent Q&A` → `Import Proposals` → `9 AI Judges Review` → `Idea Street`.
     - *Campaign Mode (Vượt ải 10 cấp):* *Client Battle Royale* & *Midnight Billboard Mystery*.
   - Cho phép người dùng **bấm vào từng bước** trong quy trình để xem giải thích ngắn gọn và ví dụ thực tế (VD: đề bài *TeaPure ¥300k*).
3. **Phần C — Trò chơi mô phỏng: Knowledge Card Duel Simulator:**
   - Thanh ngân sách (Budget) của 2 đội: **Star Ads (100/100)** vs **Wave Media (100/100)**.
   - 3 thẻ bài để người dùng chọn:
     - **SSR — Creative Card** (Đúng: đối thủ `-25`, Sai: mình `-25`)
     - **SR — Strategy Card** (Đúng: đối thủ `-20`, Sai: mình `-20`)
     - **R — Media Card** (Đúng: đối thủ `-15`, Sai: mình `-15`)
   - Ngân hàng **3–5 câu hỏi trắc nghiệm** về quảng cáo (ví dụ: nguyên tắc *Single Core Message*, cách chọn kênh cho Gen Z, khái niệm *Brief*).
   - Khi trả lời, cập nhật thanh Budget kèm animation, âm hiệu/thông báo phản hồi và nút **Đặt lại trận đấu**.
4. **Phần D — Mini-game phụ (Tùy chọn tích hợp gọn): Idea Street Economy:**
   - Dùng số xu `¥` kiếm được từ việc trả lời đúng để mua/trang bị Bảng hiệu (*Wood / Gilded / Crystal / Holographic*) và Linh vật (*Lucky Cat / Golden Retriever / Unicorn / Golden Dragon*).

---

### TRANG 3: PHÒNG HỌP AI (MULTI-AGENT PITCH REVIEW BOARD)
**Mục tiêu:** Mô phỏng sống động cảnh **9 AI Agents** tranh biện, phản biện và chấm điểm một bài đề xuất quảng cáo (proposal) do người dùng chọn hoặc tự nhập tóm tắt.

1. **Giao diện Dark Obsidian (`#141311`)** giống một phòng họp hội đồng thẩm định.
2. **Khu vực Chọn / Nhập Đề xuất (Proposal Selector):**
   - Cung cấp **3 kịch bản đề xuất mẫu** cho chiến dịch *TeaPure — Trà trái cây tươi (Ngân sách ¥300k, đối tượng 18–25 tuổi)*:
     1. *Kịch bản 1 (Wave Media — Hạng C):* Định vị tốt nhưng thiếu bảng chi phí & kế hoạch thực thi.
     2. *Kịch bản 2 (Tối ưu ngân sách — Hạng A):* Phân bổ ¥300k minh bạch, KPI & ROI rõ ràng.
     3. *Kịch bản 3 (Thiên sáng tạo — Hạng B-):* Hook bùng nổ nhưng vận hành & kiểm soát chi phí yếu.
   - *(Tùy chọn mở rộng)* Cho phép người dùng gõ một ý tưởng ngắn của riêng mình để hệ thống phân tích theo từ khóa và sinh ra phản hồi mô phỏng.
3. **Danh sách 9 AI Judges (Tương tác nhấp chọn):**
   - `Brand Officer`, `Marketing Officer`, `Finance Officer`, `Operations Officer`, `Creative Director`, `Media Director`, `Consumer Insight`, `Compliance Officer`, `Chief Arbiter`.
   - Khi nhấp vào từng giám khảo, hiển thị chuyên môn, tính cách và nhận xét cá nhân.
4. **Mô phỏng Phòng họp Tranh biện (Debate Log Animation):**
   - Nút điều khiển: **Bắt đầu phiên họp / Tạm dừng / Phát lại**.
   - Các bong bóng thoại của từng AI Agent xuất hiện tuần tự (mỗi ~1.5 giây), có chỉ báo *"đang phát biểu..."* và hiển thị **ai đang phản biện lại ai** (VD: *Finance Officer* phản bác *Creative Director* về chi phí).
   - Nút bật/tắt **Đọc thành tiếng (TTS)** sử dụng `window.speechSynthesis` của trình duyệt (tuỳ chọn).
5. **Biểu đồ Radar 9 chiều (Chart.js) & Phán quyết của Chief Arbiter:**
   - Tự động vẽ và cập nhật biểu đồ Radar 9 điểm theo kịch bản đang chọn.
   - Hộp **Overall Summary**, **Key Strengths** (màu sage) và **Weaknesses & Suggestions** (màu terracotta).
   - Huy hiệu điểm chữ lớn (**A / B- / C**) của *Chief Arbiter*.

---

## 4. CÁC BƯỚC CỤ THỂ ĐỂ TRIỂN KHAI (STEP-BY-STEP)
1. **Bước 1 — Khởi tạo thư mục:** Tạo thư mục dự án gồm 3 file trống: `index.html`, `style.css`, `script.js`.
2. **Bước 2 — Dựng khung `index.html`:** Tạo `<header>` với 3 nút tab điều hướng, 3 thẻ `<section id="page-1">`, `<section id="page-2">`, `<section id="page-3">` (chỉ trang đang chọn hiển thị), và `<footer>`.
3. **Bước 3 — Hoàn thiện giao diện `style.css`:** Khai báo biến màu `:root`, typography, layout responsive cho mobile/desktop, style cho thẻ bài SSR/SR/R và phòng họp nền tối Obsidian.
4. **Bước 4 — Lập trình tương tác `script.js`:**
   - Viết hàm `navigateTo(pageId)` để chuyển đổi giữa 3 trang.
   - Viết bộ đếm số động (`requestAnimationFrame`) cho Trang 1.
   - Viết logic cho *Card Duel Simulator* (chọn thẻ, kiểm tra đáp án, trừ Budget) và *Idea Street* ở Trang 2.
   - Viết mảng dữ liệu `agents`, `scenarios`, hàm chạy animation `startDebate()` theo từng lượt, và khởi tạo `Chart.js` Radar ở Trang 3.
5. **Bước 5 — Kiểm thử & Tinh chỉnh:** Mở `index.html` bằng trình duyệt (hoặc Live Server), kiểm tra việc chuyển trang, biểu đồ Radar co giãn tốt trên mobile, animation không bị giật và mọi nội dung khớp chính xác với bài báo gốc.

---

## 5. PROMPT MẪU NGẮN GỌN ĐỂ GỬI CLAUDE
> "Hãy đóng vai trò Senior Frontend Developer. Dựa theo toàn bộ đặc tả trong file `claude_build_spec.md` ở trên, hãy viết đầy đủ mã nguồn cho **3 file riêng biệt**:
> 1. `index.html`
> 2. `style.css`
> 3. `script.js`
>
> Yêu cầu: Code sạch, không dùng placeholder hay `// ...`, mọi tính năng tương tác (chuyển 3 trang, trò chơi Card Duel, Idea Street, mô phỏng tranh biện 9 AI Agents theo lượt và biểu đồ Radar Chart.js) phải hoạt động ngay khi mở `index.html` trên trình duyệt. Toàn bộ giao diện viết bằng tiếng Việt tự nhiên, dễ hiểu."