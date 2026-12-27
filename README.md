# Thẻ kịch bản live

Trang điện thoại để học, ôn và xem nhanh kịch bản livestream cho từng sản phẩm. Ba chế độ: **Học** (kịch bản theo hai điểm bán, 5 bước mỗi điểm), **Ôn** (thẻ hỏi đáp, chạm để xem, vuốt để đổi), **Trước sóng** (từ khóa chữ to).

Trang chỉ hiển thị. Dữ liệu nằm ngoài trang:

| Mở ở đâu | Đọc dữ liệu từ |
|---|---|
| GitHub Pages | `CSV_URL` trong `index.html` nếu có, không thì `data/kich-ban.csv` |
| claude.ai (artifact) | Tab "Kịch bản" của Google Sheet, qua connector Google Sheets của người xem |

## Sửa dữ liệu

Mỗi món một dòng. Cột được nhận theo chữ đầu của tiêu đề, nên đổi thứ tự cột không sao, nhưng đừng đổi chữ đầu tiêu đề (`Món`, `Nhãn`, `Ngày quay`, `ĐB1 tên`, `ĐB1 điểm đau`, `ĐB1 khuếch đại`, `ĐB1 giữ người xem`, `ĐB1 cho xem`, `ĐB1 vì sao`, tương tự `ĐB2 …`, `Hỏi`, `Nếu chỉ`, `Ai không`, `Không được`, `Trước sóng`, `Để ý`).

- Hỏi – đáp: mỗi dòng trong ô là `Câu hỏi | câu trả lời`.
- Không được nói, Trước sóng, Để ý khi quay: mỗi dòng trong ô là một ý.
- Ô trống hoặc bắt đầu bằng `[` hiện nền vàng ("chưa có").

**Cho Pages đọc thẳng Google Sheet:** trong Sheet chọn Tệp › Chia sẻ › Xuất bản lên web › chỉ tab "Kịch bản" › CSV, rồi dán link vào `CSV_URL`. Lưu ý: ai có link đều đọc được tab đó.

## Theme "Chi chọn kỹ"

Khối biến ở đầu `<style>`: `--berry` (màu chính), `--blush` (nền phụ), `--bg`/`--ink`, `--wait`/`--wait-bg` (phần chờ), font Be Vietnam Pro, bo góc 16px, vùng chạm 48px. Có sẵn sáng và tối. Trang mới chép nguyên khối này.

## Chạy ở máy

```
python3 -m http.server 8000   # rồi mở http://localhost:8000
```
