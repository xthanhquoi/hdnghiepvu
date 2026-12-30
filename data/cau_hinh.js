/* Cấu hình trang "Hướng dẫn nghiệp vụ tổ chức xây dựng Đảng" – Đảng bộ xã Thạnh Quới.
   firebase: null  -> trang đọc nội dung trong data/du_lieu_dau.js, chưa đăng nhập, chưa sửa trực tuyến được.
   firebase: {...} -> trang đọc cơ sở dữ liệu trực tuyến (Cloud Firestore), có mục Quản trị (xem HUONG_DAN_FIREBASE.md).
   Chép nguyên khối cấu hình ở Firebase Console > Project settings > General > Your apps > Config, ví dụ:
     firebase: { apiKey: "AIza...", authDomain: "ten-du-an.firebaseapp.com", projectId: "ten-du-an", appId: "1:123:web:abc" },
   Các giá trị này được Firebase thiết kế để công khai, không phải mật khẩu; dữ liệu được bảo vệ bằng tài khoản và tệp firestore.rules. */
window.CAU_HINH = {
  firebase: {
    apiKey: "AIzaSyD9hOEW7-9aQlcT-PlQ5qMe6hf-iCHWqXs",
    authDomain: "hdnghiepvu-thanhquoi.firebaseapp.com",
    projectId: "hdnghiepvu-thanhquoi",
    storageBucket: "hdnghiepvu-thanhquoi.firebasestorage.app",
    messagingSenderId: "21369985221",
    appId: "1:21369985221:web:c33e9408b9ab9f3a5a78ac"
  },
  sdk: 'https://www.gstatic.com/firebasejs/12.0.0/'
};
