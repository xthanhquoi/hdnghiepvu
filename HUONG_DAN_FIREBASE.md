# Kết nối cơ sở dữ liệu và đăng trang

Trang dùng Cloud Firestore (gói miễn phí Spark) để lưu nội dung và GitHub Pages để đăng trang. Thực hiện đúng thứ tự dưới đây: quy tắc bảo mật phải có trước khi trang mở cho người xem.

## A. Tạo dự án Firebase

1. Mở https://console.firebase.google.com bằng tài khoản Google của đơn vị, chọn **Create a project**. Tài khoản phải bật xác minh 2 bước (https://myaccount.google.com/signinoptions/twosv) thì Firebase mới cho vào.
2. Tên dự án: `hdnghiepvu-thanhquoi`. Tắt Google Analytics. Giữ gói **Spark**, không gắn thẻ thanh toán.

## B. Tạo cơ sở dữ liệu và đăng quy tắc

1. **Firestore Database** > **Create database** > khu vực `asia-southeast1 (Singapore)` > **Start in production mode**.
2. Thẻ **Rules**: xóa hết nội dung cũ, dán toàn bộ tệp `firestore.rules`, bấm **Publish**.

## C. Bật đăng nhập, tạo tài khoản quản trị đầu tiên

1. **Authentication** > **Get started** > **Email/Password** > bật dòng đầu > **Save**.
2. **Settings** > **Authorized domains** > thêm `xthanhquoi.github.io`.
3. Thẻ **Users** > **Add user**: người quản trị tự nhập email và mật khẩu của mình. Chép mã ở cột **User UID**.
4. **Firestore Database** > thẻ **Data** > **Start collection**, đặt tên `nguoi`. Ô **Document ID** dán User UID vừa chép, thêm 4 trường:

| Trường | Kiểu | Giá trị |
|---|---|---|
| ten | string | họ và tên |
| email | string | email vừa tạo |
| vai | string | quantri |
| khoa | boolean | false |

Các tài khoản sau thêm ngay trên trang, mục **Quản trị > Người dùng**.

## D. Ghi cấu hình vào trang

1. **Project settings** > **General** > **Your apps** > biểu tượng `</>` > đặt tên ứng dụng > **Register app** (không chọn Firebase Hosting).
2. Chép khối `firebaseConfig`, thay dòng `firebase: null,` trong tệp `data/cau_hinh.js`.

Các giá trị này không phải mật khẩu. Dữ liệu được bảo vệ bằng tài khoản và quy tắc ở bước B.

## E. Đăng lên GitHub Pages

1. Tạo kho `hdnghiepvu` (Public) trong tài khoản `xthanhquoi`, tải lên toàn bộ tệp trong thư mục này.
2. **Settings** > **Pages** > **Deploy from a branch** > `main`, thư mục `/ (root)` > **Save**.
3. Sau vài phút, trang chạy tại https://xthanhquoi.github.io/hdnghiepvu/.

## F. Nạp nội dung lần đầu

1. Mở trang, bấm **Quản trị** ở chân trang, đăng nhập bằng tài khoản ở bước C.
2. Mục **Dữ liệu** > **Nạp nội dung ban đầu**: đưa 10 nghiệp vụ và 29 văn bản vào cơ sở dữ liệu.
3. Mở trang ở cửa sổ ẩn danh để kiểm tra: chân trang ghi giờ cập nhật là đã đọc từ cơ sở dữ liệu.

## Kiểm tra bảo mật sau khi đăng

Trong **Firestore > Rules > Rules Playground**, thử khi chưa đăng nhập (Authenticated tắt):

| Thao tác | Đường dẫn | Kết quả đúng |
|---|---|---|
| get | /nghiepvu/so-tay-dang-vien | Cho phép |
| create | /nghiepvu/thu | Từ chối |
| get | /nguoi/thu | Từ chối |
| get | /nhatky/thu | Từ chối |
