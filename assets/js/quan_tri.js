/* quan_tri.js – mục Quản trị: đăng nhập, soạn và đăng nghiệp vụ, văn bản, thông báo, người dùng, nhật ký, sao lưu.
   Quyền thực tế do firestore.rules quyết định; giao diện chỉ ẩn bớt mục không dùng đến. */
(function () {
  'use strict';
  var UD = window.UD, KHO = window.KHO, QT = KHO.QT, h = UD.h, $ = UD.$, $$ = UD.$$;
  var g = null, toi = null, T = null, doiChua = false;
  var TRANG = [['nghiep-vu', 'Nghiệp vụ'], ['van-ban', 'Văn bản'], ['thong-bao', 'Thông báo', 1], ['nguoi-dung', 'Người dùng', 1], ['nhat-ky', 'Nhật ký', 1], ['du-lieu', 'Dữ liệu']];
  var LOAI = ['Công văn', 'Hướng dẫn', 'Kế hoạch', 'Quyết định', 'Quy định', 'Quy chế', 'Nghị quyết', 'Chỉ thị', 'Thông báo', 'Chương trình', 'Báo cáo'];

  function khung(nd) { return '<div class="khung bai qt">' + nd + '</div>'; }
  function o(nhan, input, lop, ghi) { return '<label class="qt-o ' + (lop || '') + '"><span>' + nhan + (ghi ? ' <small>' + ghi + '</small>' : '') + '</span>' + input + '</label>'; }
  function ip(k, v, them) { return '<input data-k="' + k + '" value="' + h(v == null ? '' : v) + '" ' + (them || 'type="text"') + '>'; }
  function ta(k, v, dong, them) { return '<textarea data-k="' + k + '" rows="' + (dong || 3) + '" ' + (them || '') + '>' + h(v || '') + '</textarea>'; }
  function sl(k, ds, v) { return '<select data-k="' + k + '">' + ds.map(function (x) { return '<option' + (x === v ? ' selected' : '') + '>' + h(x) + '</option>'; }).join('') + '</select>'; }
  function nhanTT(x) { return '<span class="nhan ' + (x.trangThai === 'dang' ? 'dang">Đang đăng' : '">Bản nháp') + '</span>'; }
  async function chay(nut, viec, xong) {
    if (nut) nut.disabled = true;
    try { var r = await viec(); if (xong) UD.bao(xong); return r === undefined ? true : r; } catch (e) { console.warn(e); UD.bao(KHO.moTa(e), true); return false; } finally { if (nut) nut.disabled = false; }
  }
  function maTu(s) { return UD.boDau(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70); }

  async function ve(goc, p) {
    g = goc; doiChua = false;
    if (!KHO.co) {
      g.innerHTML = khung('<header class="bai-dau"><h1 tabindex="-1">Quản trị</h1><p class="mo-ta">Trang chưa kết nối cơ sở dữ liệu trực tuyến nên chưa đăng nhập và sửa nội dung được.</p></header><p>Các bước kết nối ghi trong tệp HUONG_DAN_FIREBASE.md. Khi đó thay dòng <b>firebase: null</b> trong tệp data/cau_hinh.js.</p>'); return;
    }
    if (!toi) {
      g.innerHTML = khung('<p class="nhat" role="status">Đang kiểm tra phiên đăng nhập…</p>');
      try { toi = await QT.phien(); } catch (e) { veDangNhap(KHO.moTa(e)); return; }
      if (!toi) { veDangNhap(); return; }
    }
    await veTrong(p);
  }
  function veDangNhap(loi) {
    g.innerHTML = khung('<div class="qt-hep"><h1 tabindex="-1">Đăng nhập quản trị</h1><p class="nhat">Dành cho người được giao soạn, đăng nội dung. Người xem không cần đăng nhập.</p><form id="qt-dn">' +
      o('Email', '<input id="dn-e" type="email" autocomplete="username" required>') + o('Mật khẩu', '<input id="dn-m" type="password" autocomplete="current-password" required>') +
      '<p class="loi-dong" id="dn-loi" role="alert">' + h(loi || '') + '</p><div><button class="nut nut-do" type="submit">Đăng nhập</button></div><button type="button" class="nut-chu" id="dn-quen">Đặt lại mật khẩu qua email</button></form></div>');
    $('#qt-dn').onsubmit = async function (e) {
      e.preventDefault(); var n = $('button[type=submit]', this), l = $('#dn-loi'); l.textContent = ''; n.disabled = true;
      try { toi = await QT.dangNhap($('#dn-e').value, $('#dn-m').value); await veTrong([]); } catch (x) { l.textContent = KHO.moTa(x); n.disabled = false; }
    };
    $('#dn-quen').onclick = async function () {
      var e = $('#dn-e').value.trim(); if (!e) { $('#dn-loi').textContent = 'Nhập email trước, sau đó bấm lại.'; return; }
      await chay(this, function () { return QT.quenMatKhau(e); }, 'Nếu email có tài khoản, thư đặt lại mật khẩu đã được gửi.');
    };
  }
  async function veTrong(p) {
    var t = p[1] || 'nghiep-vu', qt = toi.vai === 'quantri';
    var ds = TRANG.filter(function (x) { return qt || !x[2]; }); if (!ds.some(function (x) { return x[0] === t; })) t = 'nghiep-vu';
    g.innerHTML = khung('<div class="qt-dau"><h1 tabindex="-1">Quản trị</h1><span class="nhat">' + h(toi.ten) + ' (' + (qt ? 'quản trị' : 'biên tập') + ')</span><button type="button" class="nut" id="qt-ra">Đăng xuất</button></div><nav class="qt-tab" aria-label="Mục quản trị">' + ds.map(function (x) { return '<a href="#/quan-tri/' + x[0] + '"' + (x[0] === t ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '</nav><div id="qt-nd"><p class="nhat" role="status">Đang tải…</p></div>');
    $('#qt-ra').onclick = async function () { await chay(this, QT.dangXuat); toi = null; T = null; doiChua = false; veDangNhap(); };
    if (!T && !(await tai())) { $('#qt-nd').innerHTML = '<p class="loi-dong">Chưa đọc được dữ liệu. Tải lại trang để thử lại.</p>'; return; }
    var nd = $('#qt-nd');
    if (t === 'nghiep-vu') p[2] ? suaNV(nd, p[2]) : dsNV(nd);
    else if (t === 'van-ban') p[2] ? suaVB(nd, p[2]) : dsVB(nd);
    else if (t === 'thong-bao') veTB(nd); else if (t === 'nguoi-dung') veNguoi(nd); else if (t === 'nhat-ky') veNK(nd); else veDL(nd);
  }
  async function tai() { var r = await chay(null, QT.taiHet); if (r) { T = r; return true; } return false; }
  async function sauLuu(hash) { doiChua = false; T = null; KHO.xoaBanLuu(); UD.taiLai(); if (hash === location.hash) await ve(g, hash.replace(/^#\/?/, '').split('/')); else location.hash = hash; }

  /* ---- Danh sách ---- */
  function dsNV(nd) {
    nd.innerHTML = (T.nghiepvu.length ? '' : '<p>Cơ sở dữ liệu chưa có nội dung. Mở mục <a href="#/quan-tri/du-lieu">Dữ liệu</a> để nạp bộ nội dung ban đầu.</p>') +
      '<p><a class="nut nut-do" href="#/quan-tri/nghiep-vu/moi">Thêm nghiệp vụ</a></p><table class="bang"><thead><tr><th>Số thứ tự và tên</th><th>Trạng thái</th><th>Nhóm</th><th>Cập nhật</th></tr></thead><tbody>' +
      T.nghiepvu.map(function (n) { return '<tr><td><a href="#/quan-tri/nghiep-vu/' + h(n.id) + '"><b>' + n.stt + '. ' + h(n.ten) + '</b></a></td><td>' + nhanTT(n) + '</td><td>' + h(n.nhom) + '</td><td>' + UD.ngayGio(n.capNhat) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function dsVB(nd) {
    nd.innerHTML = '<p><a class="nut nut-do" href="#/quan-tri/van-ban/moi">Thêm văn bản</a></p><table class="bang"><thead><tr><th>Số, ký hiệu</th><th>Ngày</th><th>Trích yếu</th><th>Trạng thái</th></tr></thead><tbody>' +
      T.vanban.slice().reverse().map(function (v) { return '<tr><td class="c-so"><a href="#/quan-tri/van-ban/' + h(v.id) + '"><b>' + h(v.so) + '</b></a></td><td class="c-ng">' + UD.ngay(v.ngay) + '</td><td>' + h(v.ty) + '</td><td>' + nhanTT(v) + '</td></tr>'; }).join('') + '</tbody></table>';
  }

  /* ---- Sửa nghiệp vụ ---- */
  var MAU = {
    buoc: function (x) { return '<div class="dong-o">' + o('Tên bước', ip('t', x.t)) + o('Cách làm', ta('nd', x.nd, 4), '', 'dòng bắt đầu bằng "- " thành gạch đầu dòng') + '<div class="chon">' + UD.VAI.map(function (v) { return '<label><input type="checkbox" data-ai="' + v[0] + '"' + ((x.ai || []).indexOf(v[0]) >= 0 ? ' checked' : '') + '>' + h(v[1]) + '</label>'; }).join('') + '</div>' + o('Thời hạn', ip('han', x.han), '', 'để trống nếu không có') + '</div>'; },
    hoSo: function (x) { return '<div class="dong-o ngang">' + o('Tên hồ sơ, biểu mẫu', ip('t', x.t)) + o('Ghi chú', ip('gc', x.gc)) + '</div>'; },
    moc: function (x) { return '<div class="dong-o moc-r">' + o('Ngày', ip('d', x.d, 'type="date"')) + o('Nội dung', ip('nd', x.nd)) + '</div>'; },
    hoiDap: function (x) { return '<div class="dong-o">' + o('Câu hỏi', ip('h', x.h)) + o('Trả lời', ta('d', x.d, 3)) + '</div>'; }
  };
  function dong(loai, x) { return '<div class="dong" data-loai="' + loai + '">' + MAU[loai](x || {}) + '<div class="dong-nut"><button type="button" data-l="len" aria-label="Chuyển lên" title="Chuyển lên">↑</button><button type="button" data-l="xuong" aria-label="Chuyển xuống" title="Chuyển xuống">↓</button><button type="button" data-l="bo" aria-label="Bỏ dòng này" title="Bỏ dòng này">×</button></div></div>'; }
  function nhomDong(loai, ten, nut, ds) { return '<fieldset><legend>' + ten + '</legend><div data-nhom="' + loai + '">' + ds.map(function (x) { return dong(loai, x); }).join('') + '</div><button type="button" class="nut" data-them="' + loai + '">' + nut + '</button></fieldset>'; }
  function docDong(goc, loai) {
    return $$('[data-loai=' + loai + ']', goc).map(function (d) {
      var r = {}; $$('[data-k]', d).forEach(function (i) { var v = i.value.trim(); if (v || i.dataset.k !== 'han') r[i.dataset.k] = v; });
      if (loai === 'buoc') r.ai = $$('[data-ai]:checked', d).map(function (i) { return i.dataset.ai; });
      return r;
    }).filter(function (r) { return Object.keys(r).some(function (k) { return k !== 'ai' && r[k]; }); });
  }
  function dongChu(s) { return s.split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function suaNV(nd, id) {
    var moi = id === 'moi', x = moi ? { stt: T.nghiepvu.length + 1, nhom: UD.NHOM[0], tuNgay: UD.homNay(), buoc: [{}], hoSo: [], moc: [], luuY: [], hoiDap: [], canCu: [], trangThai: 'nhap' } : T.nghiepvu.find(function (n) { return n.id === id; });
    if (!x) { nd.innerHTML = '<p>Không có nghiệp vụ này. <a href="#/quan-tri/nghiep-vu">Về danh sách</a></p>'; return; }
    nd.innerHTML = '<form id="sua" novalidate><p><a href="#/quan-tri/nghiep-vu">Về danh sách nghiệp vụ</a> ' + (moi ? '' : nhanTT(x)) + '</p><div class="qt-luoi" id="s-chung">' +
      o('Thứ tự', ip('stt', x.stt, 'type="number" min="1" max="99"'), 'r1') + o('Tên nghiệp vụ', ip('ten', x.ten, 'type="text" maxlength="200" required'), 'r3') + o('Nhóm', sl('nhom', UD.NHOM, x.nhom), 'r2') +
      o('Tóm tắt', ta('tomTat', x.tomTat, 2, 'maxlength="600"'), 'r4') + o('Triển khai từ', ip('tuNgay', x.tuNgay, 'type="date"'), 'r2') + o('Áp dụng đối với', ta('apDung', x.apDung, 2, 'maxlength="1000"')) + '</div>' +
      nhomDong('buoc', 'Các bước thực hiện', 'Thêm bước', x.buoc) + nhomDong('hoSo', 'Hồ sơ, biểu mẫu', 'Thêm hồ sơ', x.hoSo) + nhomDong('moc', 'Mốc thời gian', 'Thêm mốc', x.moc) +
      '<fieldset id="s-ds"><legend>Lưu ý, căn cứ</legend>' + o('Lưu ý', ta('luuY', x.luuY.join('\n'), 5), '', 'mỗi dòng một ý') + '<br>' + o('Văn bản của cấp trên', ta('canCu', x.canCu.join('\n'), 4), '', 'mỗi dòng một văn bản') + '</fieldset>' + nhomDong('hoiDap', 'Hỏi đáp', 'Thêm câu hỏi', x.hoiDap) +
      '<div class="qt-cuoi"><button type="button" class="nut nut-do" data-luu="dang">Lưu và đăng</button><button type="button" class="nut" data-luu="nhap">' + (x.trangThai === 'dang' ? 'Gỡ xuống bản nháp' : 'Lưu bản nháp') + '</button><button type="button" class="nut" id="s-thu">Xem thử</button>' + (!moi && toi.vai === 'quantri' ? '<button type="button" class="nut nut-nguy cach" id="s-xoa">Xóa nghiệp vụ</button>' : '') + '</div></form><div id="s-xem"></div>';
    var f = $('#sua');
    f.addEventListener('input', function () { doiChua = true; }); f.addEventListener('submit', function (e) { e.preventDefault(); });
    f.addEventListener('click', async function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.them) { var n = $('[data-nhom=' + t.dataset.them + ']', f); n.insertAdjacentHTML('beforeend', dong(t.dataset.them)); $('input', n.lastElementChild).focus(); doiChua = true; }
      if (t.dataset.l) { var d = t.closest('.dong'); doiChua = true; if (t.dataset.l === 'bo') d.remove(); else if (t.dataset.l === 'len' && d.previousElementSibling) d.parentNode.insertBefore(d, d.previousElementSibling); else if (t.dataset.l === 'xuong' && d.nextElementSibling) d.parentNode.insertBefore(d.nextElementSibling, d); }
      if (t.id === 's-thu') { $('#s-xem').innerHTML = '<div class="khung-thu">' + UD.veNghiepVu(doc(), true) + '</div>'; $('#s-xem').scrollIntoView(); }
      if (t.id === 's-xoa' && await UD.hoi('Xóa nghiệp vụ "' + x.ten + '" khỏi cơ sở dữ liệu? Không khôi phục được từ trang này, trừ khi có tệp sao lưu.', 'Xóa', true)) { if (await chay(t, function () { return QT.xoa('nghiepvu', x.id, x.ten); }, 'Đã xóa nghiệp vụ.')) sauLuu('#/quan-tri/nghiep-vu'); }
      if (t.dataset.luu) {
        var m = doc(); m.trangThai = t.dataset.luu; var loi = !m.ten ? 'Nhập tên nghiệp vụ.' : !m.stt ? 'Nhập thứ tự.' : m.trangThai === 'dang' && !m.buoc.length ? 'Cần ít nhất một bước trước khi đăng.' : m.moc.some(function (k) { return !k.d; }) ? 'Mốc thời gian còn thiếu ngày.' : '';
        if (loi) { UD.bao(loi, true); return; }
        if (moi) m.id = maTu(m.ten);
        if (await chay(t, function () { return QT.luu('nghiepvu', m, moi); }, m.trangThai === 'dang' ? 'Đã đăng nghiệp vụ.' : 'Đã lưu bản nháp, người xem không thấy.')) sauLuu('#/quan-tri/nghiep-vu/' + m.id);
      }
    });
    function doc() {
      var r = { id: x.id || '', capNhat: x.capNhat }; $$('#s-chung [data-k]', f).forEach(function (i) { r[i.dataset.k] = i.value.trim(); }); r.stt = parseInt(r.stt, 10) || 0;
      $$('#s-ds [data-k]', f).forEach(function (i) { r[i.dataset.k] = dongChu(i.value); }); ['buoc', 'hoSo', 'moc', 'hoiDap'].forEach(function (k) { r[k] = docDong(f, k); }); return r;
    }
  }

  /* ---- Sửa văn bản ---- */
  function suaVB(nd, id) {
    var moi = id === 'moi', x = moi ? { loai: 'Công văn', cq: 'Đảng ủy xã', ngay: UD.homNay(), nv: [], trangThai: 'nhap' } : T.vanban.find(function (n) { return n.id === id; });
    if (!x) { nd.innerHTML = '<p>Không có văn bản này. <a href="#/quan-tri/van-ban">Về danh sách</a></p>'; return; }
    var cq = ['Đảng ủy xã', 'Ban Xây dựng Đảng', 'Văn phòng Đảng ủy', 'Ủy ban Kiểm tra']; if (cq.indexOf(x.cq) < 0) cq.push(x.cq); var loai = LOAI.indexOf(x.loai) < 0 ? LOAI.concat(x.loai) : LOAI;
    nd.innerHTML = '<form id="sua" novalidate><p><a href="#/quan-tri/van-ban">Về danh sách văn bản</a> ' + (moi ? '' : nhanTT(x)) + '</p><p class="nhat">Chỉ nhập văn bản được phép phổ biến. Không nhập văn bản mật, nội dung về cá nhân đảng viên.</p><br><div class="qt-luoi">' +
      o('Số, ký hiệu', ip('so', x.so, 'type="text" maxlength="60" placeholder="ví dụ 146-KH/ĐU"'), 'r2') + o('Ngày ban hành', ip('ngay', x.ngay, 'type="date"'), 'r2') + o('Loại', sl('loai', loai, x.loai), 'r1') + o('Cơ quan', sl('cq', cq, x.cq), 'r1') + o('Trích yếu', ta('ty', x.ty, 3, 'maxlength="600"')) +
      '<fieldset><legend>Thuộc nghiệp vụ</legend><div class="chon">' + T.nghiepvu.map(function (n) { return '<label><input type="checkbox" data-nv="' + h(n.id) + '"' + (x.nv.indexOf(n.id) >= 0 ? ' checked' : '') + '>' + h(n.ten) + '</label>'; }).join('') + '</div></fieldset></div>' +
      '<div class="qt-cuoi"><button type="button" class="nut nut-do" data-luu="dang">Lưu và đăng</button><button type="button" class="nut" data-luu="nhap">' + (x.trangThai === 'dang' ? 'Gỡ xuống bản nháp' : 'Lưu bản nháp') + '</button>' + (!moi && toi.vai === 'quantri' ? '<button type="button" class="nut nut-nguy cach" id="s-xoa">Xóa văn bản</button>' : '') + '</div></form>';
    var f = $('#sua'); f.addEventListener('input', function () { doiChua = true; }); f.addEventListener('submit', function (e) { e.preventDefault(); });
    f.addEventListener('click', async function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.id === 's-xoa' && await UD.hoi('Xóa văn bản số ' + x.so + ' khỏi danh mục?', 'Xóa', true)) { if (await chay(t, function () { return QT.xoa('vanban', x.id, x.so); }, 'Đã xóa văn bản.')) sauLuu('#/quan-tri/van-ban'); }
      if (!t.dataset.luu) return;
      var m = { id: x.id || '', capNhat: x.capNhat, trangThai: t.dataset.luu }; $$('[data-k]', f).forEach(function (i) { m[i.dataset.k] = i.value.trim(); }); m.nv = $$('[data-nv]:checked', f).map(function (i) { return i.dataset.nv; });
      var loi = !m.so ? 'Nhập số, ký hiệu văn bản.' : !m.ngay ? 'Nhập ngày ban hành.' : !m.ty ? 'Nhập trích yếu.' : ''; if (loi) { UD.bao(loi, true); return; }
      if (moi) m.id = maTu(m.so + ' ' + m.ngay.slice(0, 4));
      if (await chay(t, function () { return QT.luu('vanban', m, moi); }, m.trangThai === 'dang' ? 'Đã đăng văn bản.' : 'Đã lưu bản nháp, người xem không thấy.')) sauLuu('#/quan-tri/van-ban');
    });
  }

  /* ---- Thông báo, người dùng, nhật ký, dữ liệu ---- */
  function veTB(nd) {
    nd.innerHTML = '<form id="sua" class="qt-luoi">' + o('Dòng thông báo đầu trang', ta('thongBao', T.chung.thongBao, 3, 'maxlength="600"'), '', 'để trống thì không hiện') + o('Liên hệ ở chân trang', ip('lienHe', T.chung.lienHe, 'type="text" maxlength="300"'), '', 'để trống thì ghi tên Ban Xây dựng Đảng') + '<div><button class="nut nut-do" type="submit">Lưu</button></div></form>';
    $('#sua').onsubmit = async function (e) { e.preventDefault(); var c = {}; $$('[data-k]', this).forEach(function (i) { c[i.dataset.k] = i.value.trim(); }); if (await chay($('button', this), function () { return QT.luuChung(c); }, 'Đã lưu thông báo.')) sauLuu(location.hash); };
  }
  async function veNguoi(nd) {
    var ds = await chay(null, QT.nguoi); if (!ds) { nd.innerHTML = '<p class="loi-dong">Chưa đọc được danh sách người dùng.</p>'; return; }
    nd.innerHTML = '<table class="bang"><thead><tr><th>Họ và tên</th><th>Email</th><th>Vai trò</th><th></th></tr></thead><tbody>' + ds.map(function (n) { return '<tr><td><b>' + h(n.ten) + '</b></td><td>' + h(n.email) + '</td><td>' + (n.vai === 'quantri' ? 'Quản trị' : 'Biên tập') + (n.khoa ? ' <span class="nhan">Đã khóa</span>' : '') + '</td><td>' + (n.id === toi.uid ? '<span class="nhat">Tài khoản đang dùng</span>' : '<button type="button" class="nut" data-khoa="' + h(n.id) + '">' + (n.khoa ? 'Mở khóa' : 'Khóa') + '</button>') + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<form id="them" class="qt-luoi"><fieldset><legend>Thêm người dùng</legend><p class="nhat">Người được thêm nhận thư để tự đặt mật khẩu. Biên tập viên soạn, đăng nội dung; quản trị viên có thêm quyền xóa và quản lý người dùng.</p></fieldset>' + o('Họ và tên', '<input id="t-ten" type="text" maxlength="100" required>', 'r2') + o('Email', '<input id="t-email" type="email" required autocomplete="off">', 'r2') + o('Vai trò', '<select id="t-vai"><option value="bientap">Biên tập</option><option value="quantri">Quản trị</option></select>', 'r2') + '<div><button class="nut nut-do" type="submit">Thêm và gửi thư</button></div></form>';
    $('#them').onsubmit = async function (e) { e.preventDefault(); if (await chay($('button', this), function () { return QT.themNguoi($('#t-ten').value, $('#t-email').value, $('#t-vai').value); }, 'Đã thêm người dùng và gửi thư đặt mật khẩu.')) veNguoi(nd); };
    $$('[data-khoa]', nd).forEach(function (b) { b.onclick = async function () { var n = ds.find(function (x) { return x.id === b.dataset.khoa; }); if (!n.khoa && !(await UD.hoi('Khóa tài khoản của ' + n.ten + '? Người này sẽ không đăng nhập được cho đến khi mở khóa.', 'Khóa', true))) return; if (await chay(b, function () { return QT.khoaNguoi(n, !n.khoa); }, n.khoa ? 'Đã mở khóa.' : 'Đã khóa tài khoản.')) veNguoi(nd); }; });
  }
  async function veNK(nd) {
    var ds = await chay(null, QT.nhatKy); if (!ds) { nd.innerHTML = '<p class="loi-dong">Chưa đọc được nhật ký.</p>'; return; }
    nd.innerHTML = '<p class="nhat">100 thao tác gần nhất. Nhật ký chỉ ghi thêm, không sửa, xóa được từ trang này.</p><table class="bang"><thead><tr><th>Thời gian</th><th>Người thực hiện</th><th>Việc</th><th>Nội dung</th></tr></thead><tbody>' + ds.map(function (x) { return '<tr><td class="c-ng">' + UD.ngayGio(x.t) + '</td><td>' + h(x.ten) + '</td><td>' + h(x.viec) + '</td><td>' + h(x.muc) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function boGon() { return { loai: 'huong-dan-nghiep-vu', luc: new Date().toISOString(), nghiepvu: T.nghiepvu, vanban: T.vanban }; }
  function kiemBo(d) {
    if (!d || !Array.isArray(d.nghiepvu) || !Array.isArray(d.vanban)) return 'Tệp không đúng dạng bản sao lưu của trang này.';
    var sai = d.nghiepvu.concat(d.vanban).find(function (x) { return !x || !/^[a-z0-9-]{2,80}$/.test(x.id || '') || !(x.ten || x.so); }); return sai ? 'Tệp có mục thiếu mã, tên hoặc số văn bản.' : d.nghiepvu.length + d.vanban.length > 400 ? 'Tệp có quá nhiều mục.' : '';
  }
  function veDL(nd) {
    var qt = toi.vai === 'quantri', trong = !T.nghiepvu.length;
    nd.innerHTML = '<div class="qt-khoi"><h2>Đang có trong cơ sở dữ liệu</h2><p>' + T.nghiepvu.length + ' nghiệp vụ, ' + T.vanban.length + ' văn bản.</p></div>' +
      (trong ? '<div class="qt-khoi"><h2>Nạp nội dung ban đầu</h2><p>Đưa ' + window.DU_LIEU_DAU.nghiepvu.length + ' nghiệp vụ và ' + window.DU_LIEU_DAU.vanban.length + ' văn bản đi kèm trang vào cơ sở dữ liệu và đăng ngay.</p><button type="button" class="nut nut-do" id="d-nap">Nạp nội dung ban đầu</button></div>' : '<div class="qt-khoi"><h2>Tải bản sao lưu</h2><p>Lưu toàn bộ nghiệp vụ, văn bản, kể cả bản nháp, thành một tệp trên máy này.</p><button type="button" class="nut nut-do" id="d-tai">Tải bản sao lưu</button></div>') +
      (qt ? '<div class="qt-khoi"><h2>Khôi phục từ bản sao lưu</h2><p>Mục trùng mã được ghi đè bằng nội dung trong tệp. Mục không có trong tệp giữ nguyên.</p><input type="file" id="d-tep" accept=".json,application/json" hidden><button type="button" class="nut" id="d-khoi">Chọn tệp sao lưu</button></div>' : '');
    if ($('#d-nap')) $('#d-nap').onclick = async function () { if (await chay(this, function () { return QT.napBo(KHO.tuTep(), 'Nạp nội dung ban đầu'); }, 'Đã nạp nội dung ban đầu.')) sauLuu(location.hash); };
    if ($('#d-tai')) $('#d-tai').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(boGon(), null, 1)], { type: 'application/json' })); a.download = 'sao-luu-huong-dan-nghiep-vu-' + UD.homNay() + '.json'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); };
    if ($('#d-khoi')) {
      $('#d-khoi').onclick = function () { $('#d-tep').click(); };
      $('#d-tep').onchange = async function () {
        var tep = this.files[0], d = null; this.value = ''; if (!tep) return;
        try { d = JSON.parse(await tep.text()); } catch (e) { /* báo ở dưới */ }
        var loi = kiemBo(d); if (loi) { UD.bao(loi, true); return; }
        if (await UD.hoi('Khôi phục ' + d.nghiepvu.length + ' nghiệp vụ và ' + d.vanban.length + ' văn bản từ tệp "' + tep.name + '"? Mục trùng mã sẽ bị ghi đè.', 'Khôi phục', true)) { if (await chay($('#d-khoi'), function () { return QT.napBo(d, 'Khôi phục bản sao lưu'); }, 'Đã khôi phục.')) sauLuu(location.hash); }
      };
    }
  }

  /* Đang sửa dở mà rời trang thì hỏi trước. */
  window.addEventListener('beforeunload', function (e) { if (doiChua) { e.preventDefault(); e.returnValue = ''; } });
  document.addEventListener('click', async function (e) {
    var a = e.target.closest('a[href^="#/"]'); if (!a || !doiChua) return;
    e.preventDefault(); e.stopPropagation();
    if (await UD.hoi('Nội dung đang sửa chưa lưu. Rời trang này và bỏ phần đã sửa?', 'Rời trang', true)) { doiChua = false; location.hash = a.getAttribute('href'); }
  }, true);

  window.QUAN_TRI = { ve: ve };
})();
