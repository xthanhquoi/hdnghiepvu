/* dau.js – đặt cỡ chữ, nền sáng/tối trước khi vẽ trang để không bị chớp. */
(function () {
  var r = document.documentElement, n = null, c = '';
  try { n = localStorage.getItem('hdnv_nen'); c = localStorage.getItem('hdnv_co') || ''; } catch (e) { /* trình duyệt chặn lưu */ }
  r.dataset.nen = n || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'toi' : 'sang');
  r.dataset.co = c;
})();
