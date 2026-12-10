# THERMOWAVEselect — Thiết bị Thermowave (PWA)

Ứng dụng web (PWA) tra cứu và chọn thiết bị Thermowave (trao đổi nhiệt dạng tấm). Chạy **offline** sau lần mở đầu tiên, có giỏ chọn
thiết bị và xuất phiếu yêu cầu báo giá (CSV / In-PDF / Word).

- Địa chỉ: https://decoolboy-source.github.io/THERMOWAVEselect/
- Hãng: **Thermowave (Thermowave — thermolineVario Plate Heat Exchangers)** — mỗi hãng là một app riêng (xem danh sách app trên
  https://decoolboy-source.github.io/cong-cu/).
- Tách ngày 2026-11-26 từ EEselect (app nhiều hãng, đã ngừng): giữ nguyên giao diện và
  cách tra, chỉ giữ dữ liệu của hãng này, trang chủ đi thẳng vào các dòng sản phẩm.

## Dữ liệu

`data.js` (hằng `DATABASE.brands`, chỉ hãng Thermowave): 3 dòng sản phẩm:

- thermolineVario — Gasketed (bắt gioăng) — 9 model
- thermolineVario — Modul Welded (hàn laser) — 7 model
- thermolineVario — Standardized (Frame L) — 7 model

Giao diện hiện chỉ có tiếng Việt.

Số liệu trích từ catalogue của hãng, chỉ để **tham khảo sơ bộ** — đối chiếu tài liệu gốc
hoặc nhà cung cấp trước khi chọn thiết bị cho dự án thực tế.

## Cấu trúc thư mục

```
index.html      Giao diện
app.js          Logic tra cứu, giỏ báo giá, xuất phiếu
data.js         Dữ liệu thiết bị của hãng — sửa/thêm model ở đây
data-io.js      Xuất/Nhập dữ liệu JSON (chuẩn chung các app)
nasa-ui.css     Giao diện CHUNG nasa-ui v2 (giống hệt nhau giữa các app)
nasa-ui.js      JS CHUNG: giao diện sáng/tối, menu ⋯, thanh tab PC (giống hệt nhau giữa các app)
fonts/          Font Be Vietnam Pro (BVP, giấy phép OFL) — CHUNG
icons.js        Bộ icon CHUNG (trích từ Lucide, chạy offline)
style.css       Phần riêng của app
manifest.json   Khai báo PWA
sw.js           Service worker — cache offline
icons/          Icon app
```

## Chạy thử trên máy

App là file tĩnh, không cần cài gói:

```
python -m http.server 8080
```

rồi mở http://localhost:8080/ (không mở bằng `file://` vì service worker không chạy).

## Triển khai

Repo GitHub `decoolboy-source/THERMOWAVEselect`, GitHub Pages từ nhánh `main`, thư mục gốc.
App chạy tại `/THERMOWAVEselect/` chung origin với site chính và các app khác, nên:

- Service worker đăng ký tương đối `./sw.js`, scope `./`.
- Cache tên `THERMOWAVEselect-v<số>`; khi kích hoạt chỉ xóa cache có tiền tố này.
- Khóa localStorage có tiền tố `THERMOWAVEselect:`.
- File xuất dữ liệu `THERMOWAVEselect_YYYYMMDD.json` (`app: "THERMOWAVEselect"`, `schemaVersion: 1`).

Cập nhật: sửa code/dữ liệu, tăng `CACHE_NAME` trong `sw.js` và `BUILD_VERSION` trong
`app.js`, push lên `main`. Dòng "Ver ..." cuối trang cho biết bản đang chạy.

## Lịch sử phiên bản

### 1.0.0 — phát hành chính thức lần đầu (10/12/2026)

Đánh số lại phiên bản. Các bản trước ghi theo ngày (`YYYY-MM-DD.n`); từ bản này dùng `1.x.y`:
sửa lỗi tăng số cuối (1.0.1), thêm tính năng tăng số giữa (1.1.0). Số `CACHE_NAME` trong `sw.js`
vẫn tăng riêng mỗi lần cập nhật.

### 2026-12-09.1 — giao diện chung nasa-ui v2

Màu chủ đạo xanh chung cho mọi công cụ (màu nhóm bay hơi, đá vảy, trao đổi nhiệt chỉ còn ở ô icon), font Be Vietnam Pro tự host, chữ không nhỏ hơn 13px, thanh tab trên PC, menu ⋯ (Giao diện theo máy/sáng/tối, Cài đặt app, Các công cụ khác). Lựa chọn sáng/tối lưu ở khóa chung `nasa-ui:theme`.

### 2026-11-26.1 — bản đầu `THERMOWAVEselect-v1`

Tách từ EEselect: chỉ dữ liệu Thermowave (Thermowave — thermolineVario Plate Heat Exchangers); khóa lưu trữ, cache,
file xuất dữ liệu dùng tiền tố `THERMOWAVEselect`.
