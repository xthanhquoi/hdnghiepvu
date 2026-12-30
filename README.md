# Hướng dẫn nghiệp vụ tổ chức xây dựng Đảng

Trang hướng dẫn nghiệp vụ của Đảng bộ xã Thạnh Quới, thành phố Cần Thơ, do Ban Xây dựng Đảng Đảng ủy xã biên soạn.

## Nội dung

- Các nghiệp vụ triển khai từ ngày 01/01/2026, bổ sung khi có văn bản mới. Mỗi nghiệp vụ có các bước, người thực hiện, hồ sơ, mốc thời gian, lưu ý, hỏi đáp và văn bản căn cứ.
- Xem việc theo chức trách, tra cứu văn bản triển khai, tìm kiếm có dấu hoặc không dấu.
- Mục Quản trị: soạn, đăng, gỡ xuống bản nháp, sao lưu, nhật ký; phân quyền quản trị và biên tập.

## Cấu trúc

| Tệp | Công dụng |
|---|---|
| `index.html` | Khung trang |
| `assets/js/ung_dung.js` | Trang xem |
| `assets/js/quan_tri.js` | Mục Quản trị |
| `assets/js/kho.js` | Đọc, ghi cơ sở dữ liệu |
| `data/cau_hinh.js` | Cấu hình kết nối |
| `data/du_lieu_dau.js` | Nội dung ban đầu, dùng dự phòng khi mất kết nối |
| `firestore.rules` | Quy tắc bảo mật cơ sở dữ liệu |
| `HUONG_DAN_FIREBASE.md` | Các bước kết nối và đăng trang |

## Khi cập nhật

- Sửa nội dung: dùng mục **Quản trị** trên trang, không cần sửa tệp.
- Sửa mã: tăng số phiên bản sau `?v=` trong `index.html` và hằng `PHIEN_BAN` trong `ung_dung.js` để trình duyệt tải bản mới. Nếu có đổi `firestore.rules` thì đăng quy tắc trước.

## Không đưa lên kho này

Mật khẩu, khóa dịch vụ, tệp sao lưu dữ liệu, thông tin cá nhân đảng viên, văn bản mật.
