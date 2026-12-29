# Thẻ kịch bản live

Trang điện thoại để học, ôn và xem nhanh kịch bản livestream cho từng sản phẩm. Trang có `noindex` để không lên Google. Ba chế độ: **Học** (kịch bản theo hai điểm bán, 5 bước mỗi điểm), **Ôn** (thẻ hỏi đáp, chạm để xem, vuốt để đổi), **Trước sóng** (từ khóa chữ to).

Trang chỉ hiển thị. Dữ liệu nằm ngoài trang:

| Mở ở đâu | Đọc dữ liệu từ |
|---|---|
| GitHub Pages | Bản trực tiếp từ Apps Script (`LIVE_URL`, đọc tab "Kịch bản" ngay lúc gọi). Mở trang thì hiện trước bản "Xuất bản lên web" (`CSV_URL`, chậm vài phút) cho nhanh, bản trực tiếp về thì thay vào. Lỗi hết thì đọc `data/kich-ban.csv` |
| claude.ai (artifact) | Tab "Kịch bản" của Google Sheet, qua connector Google Sheets của người xem |

## Sửa dữ liệu

Mỗi món một dòng. Trang đọc dữ liệu kiểu "dễ tính", để sửa nhiều không làm vỡ trang:

- **Tiêu đề cột** không phân biệt hoa thường, có dấu hay không dấu, thừa khoảng trắng hay dấu `–` `:` đều được. Đổi thứ tự cột thoải mái. Cột lạ (ví dụ "Ghi chú") bị bỏ qua.
- **Tóm tắt** (cột ngay sau Nhãn): hiện tại trang món chỉ hiện ô này (`SHOW_SCRIPT = false` trong `index.html`). Mỗi dòng một ý, dạng `Nhãn: nội dung`, ví dụ `Công dụng: …`, `Điểm bán 1: …`, `Điểm bán 2: …`, `Uy tín: nhãn link; nhãn link` (chỉ giải thưởng và chứng nhận, ví dụ thuần chay; không ghi trang bán, số người thử nghiệm hay số bán; mỗi mục phải có link), `Thành phần chính: …`, `Hợp với: …`, `Lưu ý: …`, `Nguồn: link`. Trang hiện: Công dụng thành câu chính, ngay dưới là các nhãn Uy tín màu vàng (bấm mở link); mỗi điểm bán viết `khách đau → sản phẩm giúp gì, nhờ …` thì hiện 2 dòng (khách đau / giúp gì), phần `nhờ …` chỉ nằm trong Sheet; Thành phần chính và Hợp với thu gọn, bấm mới mở, mỗi ý (cách nhau bằng dấu phẩy hoặc chấm phẩy) thành một nhãn tròn; Lưu ý chữ nhỏ cuối. Ngày quay, nút Shopee và link Nguồn nằm chung một hàng dưới tên món. Dòng có nhãn khác hiện nguyên như một mục. Các cột kịch bản chi tiết (ĐB, hỏi đáp, trước sóng…) vẫn trong Sheet, gom nhóm thu gọn; đổi `SHOW_SCRIPT` thành `true` để hiện lại tab Kịch bản / Ôn / Trước sóng.
- **Cột bắt buộc:** chỉ có `Món` (hoặc `Sản phẩm`). Thiếu cột nào khác thì phần đó hiện "chờ".
- **Điểm bán:** mọi cột dạng `ĐB<số> <bước>` hoặc `Điểm bán <số> - <bước>`, bao nhiêu điểm bán cũng được. Bước: `tên`, `điểm đau`, `khuếch đại`, `giữ người xem`, `cho xem`, `vì sao`.
- **Hỏi – đáp:** mỗi dòng trong ô là một câu. Tách bằng `|` (`Câu hỏi | trả lời`), hoặc để trang tự tách sau dấu `?` đầu tiên.
- **Danh sách** (Không được nói, Trước sóng, Để ý khi quay): mỗi ý một dòng, hoặc ngăn bằng `;`. Gạch đầu dòng `-`, `•`, `1.`, `2)` được tự bỏ.
- **Ngày quay:** `29/12`, `29/12/2026`, `2026-12-29` hay "Thứ 3 29/12" đều đọc ra `29/12`.
- **Ô trống**, hoặc bắt đầu bằng `[`, hoặc chỉ ghi `chờ` / `?` / `-`, hiện nền vàng ("chưa có").
- **Cột không bắt buộc:** `Dung tích` (hiện cạnh tên), `Mô tả ngắn` (dòng dưới tên), `Ảnh` (link `https://…` hoặc file `img/…` trong repo; không có thì hiện chai minh họa).

- **Cột không bắt buộc khác:** `Phân loại` (màu, tông, dung tích khác; hiện trong trang món), `Mã Shopee` (lưu để tra, không hiện).
- **Ảnh Shopee:** link `cf.shopee.vn/file/…` được tự đổi sang bản thu nhỏ (`_tn`, ~30KB) trong danh sách; trang món dùng ảnh gốc.

## Trang chủ

- Nhóm theo nhãn, mặc định thu gọn; chạm tên nhãn để mở hoặc đóng. Gõ tìm thì tự mở các nhóm có món khớp.
- Nút lưu (biểu tượng dải ruy băng) ở mỗi dòng và trong trang món. Món đã lưu hiện ở nhóm "Đã lưu" trên cùng. Danh sách lưu và các nhóm đang mở được giữ trong máy (localStorage), không theo Sheet, mỗi điện thoại một danh sách riêng.

Nhận cột nào thì xem `FIELDS` và `STEP` trong `index.html`.

**Sửa ở đâu:** sửa trong tab "Kịch bản" của Sheet, bấm ↻ trên trang là thấy ngay. Hoặc sửa ngay trên trang: nút **Sửa** ở thanh đáy trang món biến các ô thành ô gõ (Công dụng; mỗi điểm bán 3 ô khách đau / giúp gì / nhờ gì; Thành phần, Hợp với, Lưu ý, Nguồn, Link Shopee). Ngừng gõ khoảng 1 giây hoặc rời ô là tự lưu vào ô Tóm tắt và Link Shopee của đúng món, thanh đáy hiện "Đang lưu… / Đã lưu hh:mm"; bấm **Xong** để về trang xem. Lần đầu phải nhập mã sửa (lưu trong máy sau khi đúng). Bản chưa lưu được giữ trong máy (`kb-draft`) tới khi Sheet nhận; mạng lỗi thì tự thử lại, nút hiện "Sửa · chưa lưu". Nếu ô trong Sheet đã bị sửa ở chỗ khác, trang hỏi giữ bản của mình hay lấy bản trong Sheet, không tự ghi đè. Ô không đụng tới thì giữ nguyên từng chữ (đã thử cả 93 món). Quay lại app từ nền thì trang tự tải bản mới.

**Apps Script:** code ở [`apps-script/kichban.gs`](apps-script/kichban.gs), bản chạy thật nằm trong Sheet (Extensions › Apps Script › `kichban`). Sửa code thì dán lại vào đó rồi Deploy › Manage deployments › bút chì › Version: New version › Deploy (giữ nguyên link `/exec`). Mã sửa đặt ở Project Settings › Script properties › `EDIT_KEY`; đổi mã ở đó thì máy nào đang lưu mã cũ sẽ được hỏi lại. `data/kich-ban.csv` chỉ là bản dự phòng, chụp ngày 27/12; muốn làm mới thì tải tab về dạng CSV và thay file.

## Theme "Chi chọn kỹ" (v2)

Theo mẫu trang sản phẩm mỹ phẩm: nền cát ấm, chữ đen, nút tròn trắng, tab gạch chân, thanh đen ở đáy với nút bo tròn. Khối biến ở đầu `<style>`: `--bg`, `--panel`, `--ink`, `--mute`, `--line`, `--bar`/`--bar-ink`, `--pill`/`--pill-ink`, `--bottle`, `--wait`/`--wait-bg`. `--soft` là màu chữ đọc dài (tóm tắt), dịu hơn `--ink`. Font Be Vietnam Pro. Có sẵn sáng và tối; nút tròn bên trái trang đầu đổi nền theo vòng theo máy → sáng → tối (lưu trong máy, khoá `kb-theme`). Chữ chính đạt tương phản ≥ 7:1, chữ phụ ≥ 5:1 ở cả hai nền. Trang mới chép nguyên khối này.

## Dùng như app (PWA)

- **iPhone:** mở trang bằng Safari › nút Chia sẻ › "Thêm vào MH chính" (Add to Home Screen).
- **Android:** mở bằng Chrome › menu ⋮ › "Cài đặt ứng dụng" / "Thêm vào màn hình chính".
- Mở từ icon là toàn màn hình. Mất mạng vẫn xem được bản đã tải lần trước (`sw.js`); có mạng lại thì tự lấy dữ liệu mới.
- Quay lại: nút ‹ ở thanh đáy, hoặc vuốt sang phải. Ở tab Ôn, vuốt ngang trên thẻ là đổi thẻ, nên muốn quay lại thì vuốt từ mép trái màn hình.
- Sửa `index.html` xong không cần làm gì thêm: service worker lấy bản mới khi có mạng. Đổi `V` trong `sw.js` nếu muốn xoá sạch bản lưu cũ trên máy.

## Chạy ở máy

```
python3 -m http.server 8000   # rồi mở http://localhost:8000
```
