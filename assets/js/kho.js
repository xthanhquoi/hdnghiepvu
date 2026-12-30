/* kho.js – lớp dữ liệu: Cloud Firestore khi đã cấu hình, tệp data/du_lieu_dau.js khi chưa cấu hình hoặc mất kết nối. */
(function () {
  'use strict';
  var CH = window.CAU_HINH || {}, DAU = window.DU_LIEU_DAU || { nghiepvu: [], vanban: [] };
  var KHOA_LUU = 'hdnv_ban_luu_1';
  var co = !!(CH.firebase && CH.firebase.projectId);
  var A = null, F = null, U = null, app = null, db = null, auth = null, hoSo = null;

  var NV = ['stt', 'ten', 'tomTat', 'nhom', 'tuNgay', 'apDung', 'buoc', 'hoSo', 'moc', 'luuY', 'hoiDap', 'canCu'];
  var VB = ['so', 'loai', 'cq', 'ngay', 'ty', 'nv'];

  function sao(x) { return JSON.parse(JSON.stringify(x)); }
  function chon(o, ks) { var r = {}; ks.forEach(function (k) { if (o[k] !== undefined) r[k] = o[k]; }); return r; }
  function thoiDiem(v) { return v && v.toDate ? v.toDate().toISOString() : (typeof v === 'string' ? v : ''); }
  function hetGio(p, ms) {
    return Promise.race([p, new Promise(function (_, sai) { setTimeout(function () { var e = new Error('Quá thời gian chờ'); e.code = 'het-gio'; sai(e); }, ms); })]);
  }
  function chuan(d) {
    d.nghiepvu.forEach(function (x) { ['buoc', 'hoSo', 'moc', 'luuY', 'hoiDap', 'canCu'].forEach(function (k) { if (!Array.isArray(x[k])) x[k] = []; }); });
    d.vanban.forEach(function (x) { if (!Array.isArray(x.nv)) x.nv = []; });
    d.nghiepvu.sort(function (a, b) { return (a.stt || 0) - (b.stt || 0); });
    d.vanban.sort(function (a, b) { return a.ngay < b.ngay ? -1 : a.ngay > b.ngay ? 1 : a.so < b.so ? -1 : 1; });
    return d;
  }
  function tuTep() { return chuan({ nghiepvu: sao(DAU.nghiepvu), vanban: sao(DAU.vanban), chung: {}, nguon: 'tep', luc: DAU.ban }); }

  async function moDB() {
    if (db) return;
    A = await import(CH.sdk + 'firebase-app.js');
    F = await import(CH.sdk + 'firebase-firestore.js');
    app = A.initializeApp(CH.firebase);
    db = F.getFirestore(app);
  }
  async function moAuth() {
    if (auth) return;
    await moDB();
    U = await import(CH.sdk + 'firebase-auth.js');
    auth = U.getAuth(app); auth.languageCode = 'vi';
  }
  function tuSnap(s) { return s.docs.map(function (d) { var x = d.data(); x.id = d.id; x.capNhat = thoiDiem(x.capNhat); return x; }); }

  async function docCongKhai() {
    await moDB();
    var loc = F.where('trangThai', '==', 'dang');
    var r = await Promise.all([
      F.getDocs(F.query(F.collection(db, 'nghiepvu'), loc)),
      F.getDocs(F.query(F.collection(db, 'vanban'), loc)),
      F.getDoc(F.doc(db, 'cauhinh', 'chung'))
    ]);
    if (r[0].empty) { var e = new Error(r[0].metadata && r[0].metadata.fromCache ? 'Không có kết nối' : 'Cơ sở dữ liệu chưa có nội dung'); e.code = 'trong'; throw e; }
    var chung = r[2].exists() ? r[2].data() : {}; delete chung.capNhat;
    return chuan({ nghiepvu: tuSnap(r[0]), vanban: tuSnap(r[1]), chung: chung, nguon: 'csdl', luc: new Date().toISOString() });
  }
  function docBanLuu() {
    try { var x = JSON.parse(localStorage.getItem(KHOA_LUU) || 'null'); if (x && x.da === CH.firebase.projectId && x.d.nghiepvu.length) { x.d.nguon = 'luu'; return x.d; } } catch (e) { /* bản lưu hỏng thì bỏ qua */ }
    return null;
  }
  function ghiBanLuu(d) { try { localStorage.setItem(KHOA_LUU, JSON.stringify({ da: CH.firebase.projectId, d: d })); } catch (e) { /* trình duyệt chặn lưu */ } }

  /* capNhat(d) có thể được gọi hai lần: bản lưu trên máy trước, bản mới từ cơ sở dữ liệu sau. */
  async function tai(capNhat) {
    if (!co) { capNhat(tuTep()); return; }
    var luu = docBanLuu(); if (luu) capNhat(luu);
    try {
      var d = await hetGio(docCongKhai(), 12000);
      ghiBanLuu(d); capNhat(d);
    } catch (e) {
      console.warn('Không đọc được cơ sở dữ liệu:', e.code || e.message);
      if (!luu) { var t = tuTep(); t.loi = e.code || 'loi'; capNhat(t); }
    }
  }

  var LOI = {
    'auth/invalid-credential': 'Email hoặc mật khẩu không đúng.', 'auth/wrong-password': 'Email hoặc mật khẩu không đúng.', 'auth/user-not-found': 'Email hoặc mật khẩu không đúng.',
    'auth/invalid-email': 'Địa chỉ email không hợp lệ.', 'auth/user-disabled': 'Tài khoản đã bị vô hiệu hóa.', 'auth/too-many-requests': 'Đăng nhập sai nhiều lần. Chờ vài phút rồi thử lại.',
    'auth/network-request-failed': 'Không có kết nối mạng.', 'auth/email-already-in-use': 'Email này đã có tài khoản.', 'permission-denied': 'Tài khoản không có quyền thực hiện việc này.',
    'unavailable': 'Chưa kết nối được cơ sở dữ liệu. Kiểm tra mạng rồi thử lại.', 'chua-cap-quyen': 'Tài khoản chưa được cấp quyền trên trang này. Liên hệ quản trị viên.',
    'da-khoa': 'Tài khoản đang bị khóa. Liên hệ quản trị viên.', 'het-gio': 'Máy chủ phản hồi quá lâu. Thử lại sau.', 'da-doi': 'Nội dung đã được người khác cập nhật sau khi mở. Tải lại trang rồi sửa tiếp.'
  };
  function moTa(e) { return LOI[e && e.code] || ('Chưa thực hiện được: ' + ((e && (e.code || e.message)) || 'lỗi không xác định')); }
  function nem(ma) { var e = new Error(LOI[ma] || ma); e.code = ma; throw e; }

  async function layHoSo(u) {
    var s = await F.getDoc(F.doc(db, 'nguoi', u.uid));
    if (!s.exists()) nem('chua-cap-quyen');
    var d = s.data(); if (d.khoa) nem('da-khoa');
    hoSo = { uid: u.uid, email: u.email, ten: d.ten || u.email, vai: d.vai }; return hoSo;
  }
  var QT = {
    /* Trả về hồ sơ người đang đăng nhập hoặc null. */
    phien: async function () {
      await moAuth();
      var u = await new Promise(function (ok) { var bo = U.onAuthStateChanged(auth, function (x) { ok(x); setTimeout(function () { bo(); }, 0); }); });
      if (!u) { hoSo = null; return null; }
      if (hoSo && hoSo.uid === u.uid) return hoSo;
      try { return await layHoSo(u); } catch (e) { await U.signOut(auth); throw e; }
    },
    dangNhap: async function (email, mk) {
      await moAuth();
      await U.setPersistence(auth, U.browserSessionPersistence);
      var c = await U.signInWithEmailAndPassword(auth, email.trim(), mk);
      try { return await layHoSo(c.user); } catch (e) { await U.signOut(auth); throw e; }
    },
    quenMatKhau: async function (email) { await moAuth(); await U.sendPasswordResetEmail(auth, email.trim()); },
    dangXuat: async function () { hoSo = null; await U.signOut(auth); },
    taiHet: async function () {
      var r = await Promise.all([F.getDocs(F.collection(db, 'nghiepvu')), F.getDocs(F.collection(db, 'vanban')), F.getDoc(F.doc(db, 'cauhinh', 'chung'))]);
      var chung = r[2].exists() ? r[2].data() : {}; delete chung.capNhat;
      return chuan({ nghiepvu: tuSnap(r[0]), vanban: tuSnap(r[1]), chung: chung, nguon: 'csdl', luc: new Date().toISOString() });
    },
    luu: async function (bo, x, moi) {
      var ref = F.doc(db, bo, x.id), cu = await F.getDoc(ref);
      if (moi && cu.exists()) { var e = new Error('Mã "' + x.id + '" đã có.'); e.code = 'Mã "' + x.id + '" đã được dùng, chọn mã khác'; throw e; }
      if (!moi && cu.exists() && x.capNhat && thoiDiem(cu.data().capNhat) !== x.capNhat) nem('da-doi');
      var d = chon(x, bo === 'nghiepvu' ? NV : VB); d.trangThai = x.trangThai === 'dang' ? 'dang' : 'nhap'; d.capNhat = F.serverTimestamp();
      var b = F.writeBatch(db); b.set(ref, d);
      ghiNK(b, (moi ? 'Thêm' : 'Sửa') + (d.trangThai === 'dang' ? ' và đăng' : ' bản nháp'), (bo === 'nghiepvu' ? 'Nghiệp vụ: ' + x.ten : 'Văn bản: ' + x.so));
      await b.commit();
    },
    xoa: async function (bo, id, ten) { var b = F.writeBatch(db); b.delete(F.doc(db, bo, id)); ghiNK(b, 'Xóa', (bo === 'nghiepvu' ? 'Nghiệp vụ: ' : 'Văn bản: ') + ten); await b.commit(); },
    luuChung: async function (c) {
      var b = F.writeBatch(db); b.set(F.doc(db, 'cauhinh', 'chung'), { thongBao: c.thongBao || '', lienHe: c.lienHe || '', capNhat: F.serverTimestamp() });
      ghiNK(b, 'Sửa', 'Thông báo, liên hệ'); await b.commit();
    },
    /* Ghi trọn bộ (nạp lần đầu hoặc khôi phục bản sao lưu): chỉ thêm và ghi đè, không xóa mục đang có. */
    napBo: async function (d, viec) {
      var b = F.writeBatch(db), n = 0;
      d.nghiepvu.forEach(function (x) { var o = chon(x, NV); o.trangThai = x.trangThai === 'nhap' ? 'nhap' : 'dang'; o.capNhat = F.serverTimestamp(); b.set(F.doc(db, 'nghiepvu', x.id), o); n++; });
      d.vanban.forEach(function (x) { var o = chon(x, VB); o.trangThai = x.trangThai === 'nhap' ? 'nhap' : 'dang'; o.capNhat = F.serverTimestamp(); b.set(F.doc(db, 'vanban', x.id), o); n++; });
      ghiNK(b, viec, n + ' mục'); await b.commit(); return n;
    },
    nguoi: async function () { return tuSnap(await F.getDocs(F.collection(db, 'nguoi'))); },
    /* Tạo tài khoản bằng ứng dụng phụ để không thoát phiên của quản trị; mật khẩu ngẫu nhiên không hiển thị, người dùng tự đặt qua thư. */
    themNguoi: async function (ten, email, vai) {
      var phu = A.initializeApp(CH.firebase, 'phu-' + Date.now()), a2 = U.getAuth(phu); a2.languageCode = 'vi';
      try {
        await U.setPersistence(a2, U.inMemoryPersistence);
        var m = new Uint8Array(24); crypto.getRandomValues(m);
        var mk = Array.from(m, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('') + 'Aa!';
        var c = await U.createUserWithEmailAndPassword(a2, email.trim(), mk);
        var b = F.writeBatch(db); b.set(F.doc(db, 'nguoi', c.user.uid), { ten: ten.trim(), email: email.trim(), vai: vai, khoa: false, taoLuc: F.serverTimestamp() });
        ghiNK(b, 'Thêm người dùng', ten.trim()); await b.commit();
        await U.sendPasswordResetEmail(a2, email.trim());
      } finally { try { await U.signOut(a2); } catch (e) { /* chưa đăng nhập */ } await A.deleteApp(phu); }
    },
    khoaNguoi: async function (n, khoa) {
      var b = F.writeBatch(db); b.update(F.doc(db, 'nguoi', n.id), { khoa: khoa }); ghiNK(b, khoa ? 'Khóa người dùng' : 'Mở khóa người dùng', n.ten); await b.commit();
    },
    nhatKy: async function () { return tuSnap(await F.getDocs(F.query(F.collection(db, 'nhatky'), F.orderBy('t', 'desc'), F.limit(100)))).map(function (x) { x.t = thoiDiem(x.t); return x; }); }
  };
  function ghiNK(b, viec, muc) { b.set(F.doc(F.collection(db, 'nhatky')), { uid: hoSo.uid, ten: String(hoSo.ten).slice(0, 100), viec: viec.slice(0, 60), muc: String(muc).slice(0, 300), t: F.serverTimestamp() }); }

  window.KHO = { co: co, tai: tai, tuTep: tuTep, moTa: moTa, QT: QT, xoaBanLuu: function () { try { localStorage.removeItem(KHOA_LUU); } catch (e) { /* bỏ qua */ } } };
})();
