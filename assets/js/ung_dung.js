/* ung_dung.js – giao diện trang xem: trang chủ, nghiệp vụ, việc theo chức trách, văn bản, tìm kiếm. */
(function () {
  'use strict';
  var $ = function (s, g) { return (g || document).querySelector(s); };
  var $$ = function (s, g) { return Array.prototype.slice.call((g || document).querySelectorAll(s)); };
  var D = null, dangVe = '', PHIEN_BAN = '1.0';

  var VAI = [
    ['chibo', 'Chi ủy, chi bộ'], ['danguy', 'Đảng ủy trực thuộc'], ['dangvien', 'Đảng viên'], ['quanchung', 'Người vào Đảng'],
    ['canbo', 'Cán bộ, công chức'], ['coquan', 'Cơ quan, đơn vị'], ['duv', 'Đảng ủy viên'], ['vpdu', 'Văn phòng Đảng ủy'], ['bxdd', 'Ban Xây dựng Đảng']
  ];
  var TEN_VAI = {}; VAI.forEach(function (v) { TEN_VAI[v[0]] = v[1]; });
  var TEN_THUONG = { chibo: 'chi ủy, chi bộ', dangvien: 'đảng viên', quanchung: 'người vào Đảng', canbo: 'cán bộ, công chức', coquan: 'cơ quan, đơn vị' };
  var NHOM = ['Đảng viên', 'Hồ sơ, dữ liệu', 'Tổ chức đảng', 'Đánh giá, xếp loại'];

  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function boDau(s) {
    return Array.from(String(s || '').normalize('NFC')).map(function (c) { var x = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase(); return x.length === 1 ? x : (x.charAt(0) || ' '); }).join('');
  }
  /* Cách viết ngày theo thể thức văn bản: ngày dưới 10, tháng 1 và 2 có số 0 đứng trước. */
  function ngay(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); return m ? m[3] + '/' + (+m[2] < 3 ? m[2] : +m[2]) + '/' + m[1] : ''; }
  function ngayGio(iso) { var d = new Date(iso); if (isNaN(d)) return ''; var p = function (n) { return ('0' + n).slice(-2); }; return p(d.getHours()) + ':' + p(d.getMinutes()) + ', ' + ngay(d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())); }
  function homNay() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function conNgay(iso) { return Math.round((Date.parse(iso) - Date.parse(homNay())) / 864e5); }
  function chuCon(iso) { var n = conNgay(iso); return n < 0 ? 'Đã qua' : n === 0 ? 'Hôm nay' : 'Còn ' + n + ' ngày'; }
  function doan(nd) {
    var ra = '', ds = [];
    function xa() { if (ds.length) { ra += '<ul>' + ds.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul>'; ds = []; } }
    String(nd || '').split('\n').forEach(function (d) { d = d.trim(); if (!d) return; if (d.indexOf('- ') === 0) ds.push(d.slice(2)); else { xa(); ra += '<p>' + h(d) + '</p>'; } });
    xa(); return ra;
  }
  function lkNV(id, muc) { return '#/nghiep-vu/' + encodeURIComponent(id) + (muc ? '/' + muc : ''); }
  function tim1(id) { return D.nghiepvu.find(function (x) { return x.id === id; }); }
  function chipVai(ai) { return (ai || []).map(function (a) { return '<a class="vai" href="#/chuc-trach/' + h(a) + '">' + h(TEN_VAI[a] || a) + '</a>'; }).join(''); }
  function so2(n) { return ('0' + n).slice(-2); }
  var KINH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';

  /* ---------- Tìm kiếm ---------- */
  var TEN_MUC = { buoc: 'các bước', 'ho-so': 'hồ sơ, biểu mẫu', moc: 'mốc thời gian, thời hạn', 'luu-y': 'lưu ý', 'hoi-dap': 'hỏi đáp' };
  function lapChiMuc() {
    var ds = [];
    D.nghiepvu.forEach(function (n) {
      var them = function (muc, tieuDe, chu, diem) { ds.push({ lk: lkNV(n.id, muc), nv: n.ten, tieuDe: tieuDe, chu: chu || '', kr: boDau(tieuDe + ' ' + (chu || '')), k: boDau(tieuDe + ' ' + (chu || '') + ' ' + (TEN_MUC[muc] || '') + ' ' + n.ten), kt: boDau(tieuDe), diem: diem }); };
      them('', n.ten, n.tomTat, 6);
      n.buoc.forEach(function (b, i) { them('buoc', 'Bước ' + (i + 1) + '. ' + b.t, b.nd.replace(/\n-? ?/g, '; '), 3); });
      n.hoSo.forEach(function (x) { them('ho-so', x.t, x.gc, 2); });
      n.moc.forEach(function (x) { them('moc', ngay(x.d) + ' – ' + x.nd, '', 1); });
      n.luuY.forEach(function (x) { them('luu-y', x, '', 1); });
      n.hoiDap.forEach(function (x) { them('hoi-dap', x.h, x.d, 3); });
    });
    D.vanban.forEach(function (v) { ds.push({ lk: '#/van-ban/' + encodeURIComponent(v.id), nv: 'Văn bản', tieuDe: v.loai + ' số ' + v.so + ' ngày ' + ngay(v.ngay), chu: v.ty, kr: '', k: boDau(v.loai + ' ' + v.so + ' ' + ngay(v.ngay) + ' ' + v.ty), kt: boDau(v.so + ' ' + v.ty), diem: 2 }); });
    D.chiMuc = ds;
  }
  function timKiem(q) {
    var k = boDau(q).trim().replace(/\s+/g, ' '); if (k.length < 2) return [];
    var tu = k.split(' ');
    return D.chiMuc.map(function (x) {
      if (!tu.every(function (t) { return x.k.indexOf(t) >= 0; })) return null;
      var d = x.diem; if (x.kt.indexOf(k) >= 0) d += 8; else if (x.kr.indexOf(k) >= 0) d += 4; else if (tu.every(function (t) { return x.kt.indexOf(t) >= 0; })) d += 2;
      return { x: x, d: d };
    }).filter(Boolean).sort(function (a, b) { return b.d - a.d; }).map(function (r) { return r.x; });
  }
  function danhDau(s, q) {
    s = String(s || '').normalize('NFC'); var kyTu = Array.from(s), k = boDau(s), vach = [];
    boDau(q).trim().split(/\s+/).forEach(function (t) { if (t.length < 2) return; var i = -1; while ((i = k.indexOf(t, i + 1)) >= 0) for (var j = i; j < i + t.length; j++) vach[j] = 1; });
    var ra = '', mo = false;
    kyTu.forEach(function (c, i) { if (vach[i] && !mo) { ra += '<mark>'; mo = true; } if (!vach[i] && mo) { ra += '</mark>'; mo = false; } ra += h(c); });
    return ra + (mo ? '</mark>' : '');
  }
  function dongKQ(x, q) { return '<li><a href="' + h(x.lk) + '"><span class="kq-nv">' + h(x.nv) + '</span><span class="kq-td">' + danhDau(x.tieuDe, q) + '</span>' + (x.chu ? '<span class="kq-chu">' + danhDau(x.chu.length > 170 ? x.chu.slice(0, 170) + '…' : x.chu, q) + '</span>' : '') + '</a></li>'; }

  /* ---------- Trang chủ ---------- */
  function veTrangChu() {
    var nam = D.vanban.length ? D.vanban[D.vanban.length - 1].ngay.slice(0, 4) : '2026';
    var nhom = NHOM.concat(D.nghiepvu.map(function (n) { return n.nhom; })).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    var mucLuc = nhom.map(function (g) {
      var ds = D.nghiepvu.filter(function (n) { return n.nhom === g; }); if (!ds.length) return '';
      return '<section class="nhom"><h3>' + h(g) + '</h3><ol class="ml">' + ds.map(function (n) {
        return '<li><a href="' + lkNV(n.id) + '"><span class="ml-so">' + n.stt + '</span><span class="ml-c"><b>' + h(n.ten) + '</b><span>' + h(n.tomTat) + '</span></span></a></li>';
      }).join('') + '</ol></section>';
    }).join('');
    var sap = []; D.nghiepvu.forEach(function (n) { n.moc.forEach(function (m) { if (conNgay(m.d) >= 0) sap.push({ d: m.d, nd: m.nd, n: n }); }); });
    sap.sort(function (a, b) { return a.d < b.d ? -1 : 1; }); sap = sap.slice(0, 5);
    var thang = [];
    for (var t = 1; t <= 12; t++) {
      var ds = D.vanban.filter(function (v) { return v.ngay.slice(0, 7) === nam + '-' + so2(t); });
      thang.push('<li class="' + (ds.length ? '' : 'trong') + '"><span class="th">Tháng ' + t + '</span><span class="th-ds">' + (ds.length ? ds.map(function (v) { return '<a href="#/van-ban/' + h(v.id) + '" title="' + h(v.loai + ' số ' + v.so + ' ngày ' + ngay(v.ngay) + ': ' + v.ty) + '">' + h(v.so) + '</a>'; }).join('') : '<span class="th-0" aria-label="Không có văn bản">–</span>') + '</span></li>');
    }
    return '<section class="mo-dau"><div class="khung"><h1 tabindex="-1">Hướng dẫn nghiệp vụ tổ chức xây dựng Đảng</h1>' +
      '<p class="mo-ta">' + D.nghiepvu.length + ' nghiệp vụ Đảng ủy xã Thạnh Quới triển khai từ ngày 01/01/2026: làm gì, ai làm, hồ sơ nào, trước ngày nào.</p>' +
      '<form class="o-tim" role="search" id="tim-chinh"><label class="an-chu" for="q-chinh">Tìm trong hướng dẫn và văn bản</label>' + KINH +
      '<input id="q-chinh" type="search" autocomplete="off" placeholder="Nhập việc cần tìm" enterkeyhint="search"><button type="submit" class="nut nut-vang">Tìm</button></form>' +
      '<div class="kq-nhanh" id="kq-nhanh" hidden></div></div></section>' +
      '<div class="khung">' +
      '<section class="khoi" aria-labelledby="h-vai"><h2 id="h-vai">Xem việc theo chức trách</h2><div class="day-vai">' + VAI.filter(function (v) { return demVai(v[0]); }).map(function (v) { return '<a href="#/chuc-trach/' + v[0] + '">' + h(v[1]) + '</a>'; }).join('') + '</div></section>' +
      '<div class="hai-cot"><section class="khoi" aria-labelledby="h-ml"><h2 id="h-ml">Các nghiệp vụ</h2>' + mucLuc + '</section>' +
      '<aside class="khoi" aria-labelledby="h-moc"><h2 id="h-moc">Mốc thời gian sắp tới</h2>' + (sap.length ? '<ul class="sap">' + sap.map(function (m) { return '<li><a href="' + lkNV(m.n.id, 'moc') + '"><span class="sap-d">' + ngay(m.d) + '</span><span class="sap-con">' + chuCon(m.d) + '</span><span class="sap-nd">' + h(m.nd) + '</span></a></li>'; }).join('') + '</ul>' : '<p class="nhat">Chưa có mốc mới. Các mốc đã qua xem trong từng nghiệp vụ.</p>') + '</aside></div>' +
      '<section class="khoi" aria-labelledby="h-nam"><div class="dau-khoi"><h2 id="h-nam">Văn bản triển khai trong năm ' + nam + '</h2><a href="#/van-ban">Xem cả ' + D.vanban.length + ' văn bản</a></div><ol class="nam">' + thang.join('') + '</ol></section></div>';
  }
  function demVai(v) { var c = 0; D.nghiepvu.forEach(function (n) { n.buoc.forEach(function (b) { if ((b.ai || []).indexOf(v) >= 0) c++; }); }); return c; }

  /* ---------- Trang nghiệp vụ ---------- */
  function dsHoSoDaCo(id) { try { return JSON.parse(localStorage.getItem('hdnv_hs_' + id) || '[]'); } catch (e) { return []; } }
  function veNghiepVu(n, xemThu) {
    var vb = D.vanban.filter(function (v) { return v.nv.indexOf(n.id) >= 0; }), da = xemThu ? [] : dsHoSoDaCo(n.id);
    var muc = [['buoc', 'Các bước', n.buoc.length], ['ho-so', 'Hồ sơ, biểu mẫu', n.hoSo.length], ['moc', 'Mốc thời gian', n.moc.length], ['luu-y', 'Lưu ý', n.luuY.length], ['hoi-dap', 'Hỏi đáp', n.hoiDap.length], ['van-ban', 'Văn bản', vb.length + n.canCu.length]].filter(function (m) { return m[2]; });
    var i = D.nghiepvu.findIndex(function (x) { return x.id === n.id; }), tr = D.nghiepvu[i - 1], sau = D.nghiepvu[i + 1];
    var nhomHS = {}; n.hoSo.forEach(function (x) { nhomHS[x.gc || ''] = 1; });
    return '<article class="khung bai">' + (xemThu ? '' : '<nav class="duong" aria-label="Vị trí"><a href="#/">Trang chủ</a><span aria-hidden="true">/</span><span>' + h(n.nhom) + '</span></nav>') +
      '<header class="bai-dau"><h1 tabindex="-1">' + h(n.ten) + '</h1><p class="mo-ta">' + h(n.tomTat) + '</p>' +
      '<dl class="tt"><div><dt>Áp dụng đối với</dt><dd>' + h(n.apDung) + '</dd></div><div><dt>Triển khai từ</dt><dd>' + ngay(n.tuNgay) + '</dd></div>' + (n.capNhat ? '<div><dt>Cập nhật</dt><dd>' + ngayGio(n.capNhat) + '</dd></div>' : '') + '</dl></header>' +
      '<div class="bai-than"><nav class="muc" aria-label="Các phần của bài">' + muc.map(function (m) { return '<a href="' + lkNV(n.id, m[0]) + '" data-muc="' + m[0] + '">' + m[1] + '</a>'; }).join('') +
      (xemThu ? '' : '<span class="muc-nut"><button type="button" class="nut-chu" data-viec="in">In hướng dẫn</button><button type="button" class="nut-chu" data-viec="chep">Chép đường dẫn</button></span>') + '</nav><div class="bai-nd">' +
      (n.buoc.length ? '<section id="m-buoc"><h2>Các bước thực hiện</h2><ol class="buoc">' + n.buoc.map(function (b) {
        return '<li><h3>' + h(b.t) + '</h3><div class="buoc-nd">' + doan(b.nd) + '</div><p class="buoc-ai">' + chipVai(b.ai) + (b.han ? '<span class="han">' + h(b.han) + '</span>' : '') + '</p></li>';
      }).join('') + '</ol></section>' : '') +
      (n.hoSo.length ? '<section id="m-ho-so"><h2>Hồ sơ, biểu mẫu</h2><p class="nhat khong-in">Đánh dấu mục đã chuẩn bị. Trình duyệt trên máy này tự ghi nhớ, không gửi đi đâu.</p><ul class="hs" data-id="' + h(n.id) + '">' + n.hoSo.map(function (x, j) {
        return '<li><label><input type="checkbox" value="' + h(x.t) + '"' + (da.indexOf(x.t) >= 0 ? ' checked' : '') + '><span><b>' + h(x.t) + '</b>' + (x.gc ? '<small>' + h(x.gc) + '</small>' : '') + '</span></label></li>';
      }).join('') + '</ul><p class="hs-dem khong-in" id="hs-dem"></p></section>' : '') +
      (n.moc.length ? '<section id="m-moc"><h2>Mốc thời gian</h2><ul class="moc">' + n.moc.map(function (m) { var q = conNgay(m.d) < 0; return '<li class="' + (q ? 'qua' : 'toi') + '"><span class="moc-d">' + ngay(m.d) + '</span><span class="moc-nd">' + h(m.nd) + '</span><span class="moc-con">' + chuCon(m.d) + '</span></li>'; }).join('') + '</ul></section>' : '') +
      (n.luuY.length ? '<section id="m-luu-y"><h2>Lưu ý</h2><ul class="ly">' + n.luuY.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul></section>' : '') +
      (n.hoiDap.length ? '<section id="m-hoi-dap"><h2>Hỏi đáp</h2><div class="hd">' + n.hoiDap.map(function (x) { return '<details><summary>' + h(x.h) + '</summary><div>' + doan(x.d) + '</div></details>'; }).join('') + '</div></section>' : '') +
      (vb.length || n.canCu.length ? '<section id="m-van-ban"><h2>Văn bản</h2>' + (vb.length ? '<h3 class="nho">Văn bản của Đảng bộ xã</h3><ul class="vb-ds">' + vb.map(function (v) { return '<li><a href="#/van-ban/' + h(v.id) + '">' + h(v.loai) + ' số ' + h(v.so) + '</a> ngày ' + ngay(v.ngay) + '<span>' + h(v.ty) + '</span></li>'; }).join('') + '</ul>' : '') +
        (n.canCu.length ? '<h3 class="nho">Văn bản của cấp trên</h3><ul class="vb-ds">' + n.canCu.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul>' : '') + '</section>' : '') +
      '</div></div>' + (xemThu ? '' : '<nav class="truoc-sau" aria-label="Nghiệp vụ khác">' + (tr ? '<a href="' + lkNV(tr.id) + '"><small>Nghiệp vụ trước</small>' + h(tr.ten) + '</a>' : '<span></span>') + (sau ? '<a class="phai" href="' + lkNV(sau.id) + '"><small>Nghiệp vụ tiếp theo</small>' + h(sau.ten) + '</a>' : '<span></span>') + '</nav>') + '</article>';
  }
  function demHS() { var g = $('.hs'); if (!g) return; var a = $$('input', g), c = a.filter(function (x) { return x.checked; }).length; $('#hs-dem').textContent = 'Đã chuẩn bị ' + c + '/' + a.length + ' mục.'; }

  /* ---------- Việc theo chức trách ---------- */
  function veChucTrach(v) {
    if (!TEN_VAI[v]) v = 'chibo';
    var ds = D.nghiepvu.map(function (n) { return { n: n, b: n.buoc.map(function (b, i) { return { b: b, i: i }; }).filter(function (x) { return (x.b.ai || []).indexOf(v) >= 0; }) }; }).filter(function (x) { return x.b.length; });
    return '<div class="khung bai"><header class="bai-dau"><h1 tabindex="-1">Việc của ' + h(TEN_THUONG[v] || TEN_VAI[v]) + '</h1></header>' +
      '<nav class="day-vai" aria-label="Chọn chức trách">' + VAI.filter(function (x) { return demVai(x[0]); }).map(function (x) { return '<a href="#/chuc-trach/' + x[0] + '"' + (x[0] === v ? ' aria-current="page"' : '') + '>' + h(x[1]) + '</a>'; }).join('') + '</nav>' +
      '<div class="ct">' + ds.map(function (x) {
        return '<section><h2><a href="' + lkNV(x.n.id) + '">' + h(x.n.ten) + '</a></h2><ul>' + x.b.map(function (y) { return '<li><a href="' + lkNV(x.n.id, 'buoc-' + (y.i + 1)) + '"><b>' + h(y.b.t) + '</b></a>' + (y.b.han ? '<span class="han">' + h(y.b.han) + '</span>' : '') + '</li>'; }).join('') + '</ul></section>';
      }).join('') + '</div></div>';
  }

  /* ---------- Văn bản ---------- */
  var LOC = { q: '', loai: '', cq: '', nv: '' };
  function khac(k) { return D.vanban.map(function (v) { return v[k]; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).sort(); }
  function chonO(id, nhan, ds, gt) { return '<label class="loc-o"><span>' + nhan + '</span><select id="' + id + '"><option value="">Tất cả</option>' + ds.map(function (x) { return '<option value="' + h(x[0]) + '"' + (x[0] === gt ? ' selected' : '') + '>' + h(x[1]) + '</option>'; }).join('') + '</select></label>'; }
  function veVanBan() {
    var cap = function (x) { return [x, x]; };
    return '<div class="khung bai"><header class="bai-dau"><h1 tabindex="-1">Văn bản triển khai</h1><p class="mo-ta">Số, ngày và trích yếu văn bản của Đảng ủy xã, Ban Xây dựng Đảng. Toàn văn tra cứu trên hệ thống văn bản của cơ quan.</p></header>' +
      '<form class="loc" id="loc"><label class="loc-o rong"><span>Từ khóa</span><input id="l-q" type="search" value="' + h(LOC.q) + '" autocomplete="off"></label>' + chonO('l-loai', 'Loại văn bản', khac('loai').map(cap), LOC.loai) + chonO('l-cq', 'Cơ quan ban hành', khac('cq').map(cap), LOC.cq) + chonO('l-nv', 'Nghiệp vụ', D.nghiepvu.map(function (n) { return [n.id, n.ten]; }), LOC.nv) + '</form>' +
      '<p class="nhat" id="loc-dem" role="status"></p><div id="loc-kq"></div></div>';
  }
  function locVB() {
    var tu = boDau(LOC.q).trim().split(/\s+/).filter(Boolean);
    var ds = D.vanban.filter(function (v) { var k = boDau(v.loai + ' ' + v.so + ' ' + ngay(v.ngay) + ' ' + v.ty); return (!LOC.loai || v.loai === LOC.loai) && (!LOC.cq || v.cq === LOC.cq) && (!LOC.nv || v.nv.indexOf(LOC.nv) >= 0) && tu.every(function (t) { return k.indexOf(t) >= 0; }); }).slice().reverse();
    $('#loc-dem').textContent = ds.length ? ds.length + ' văn bản, mới nhất xếp trước.' : 'Không có văn bản phù hợp. Bỏ bớt điều kiện lọc để xem thêm.';
    $('#loc-kq').innerHTML = ds.length ? '<table class="bang"><thead><tr><th>Số, ký hiệu</th><th>Ngày</th><th>Trích yếu</th><th>Nghiệp vụ</th></tr></thead><tbody>' + ds.map(function (v) {
      return '<tr id="vb-' + h(v.id) + '"><td class="c-so"><b>' + h(v.so) + '</b><small>' + h(v.loai) + ', ' + h(v.cq) + '</small></td><td class="c-ng">' + ngay(v.ngay) + '</td><td>' + h(v.ty) + '</td><td class="c-nv">' + v.nv.map(function (i) { var n = tim1(i); return n ? '<a href="' + lkNV(i) + '">' + h(n.ten) + '</a>' : ''; }).join('') + '</td></tr>';
    }).join('') + '</tbody></table>' : '';
  }

  /* ---------- Kết quả tìm ---------- */
  function veTim(q) {
    var kq = timKiem(q);
    return '<div class="khung bai"><header class="bai-dau"><h1 tabindex="-1">Tìm kiếm</h1></header><form class="o-tim o-tim-2" role="search" id="tim-chinh"><label class="an-chu" for="q-chinh">Từ khóa</label>' + KINH + '<input id="q-chinh" type="search" autocomplete="off" value="' + h(q) + '" enterkeyhint="search"><button class="nut nut-do" type="submit">Tìm</button></form>' +
      '<p class="nhat" role="status">' + (kq.length ? kq.length + ' kết quả' + (kq.length > 60 ? ', hiện 60 kết quả đầu.' : '.') : 'Không tìm thấy nội dung phù hợp. Thử từ ngắn hơn, có dấu hoặc không dấu đều được.') + '</p><ul class="kq">' + kq.slice(0, 60).map(function (x) { return dongKQ(x, q); }).join('') + '</ul></div>';
  }

  /* ---------- Điều hướng ---------- */
  function duongDan() { return location.hash.replace(/^#\/?/, '').split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } }); }
  function cuonToi(el) { if (!el) return; el.scrollIntoView({ block: 'start' }); el.classList.add('nhay'); setTimeout(function () { el.classList.remove('nhay'); }, 1600); }
  function ve(giuCho) {
    if (!D) return;
    var p = duongDan(), g = $('#noi-dung'), tieuDe = 'Hướng dẫn nghiệp vụ tổ chức xây dựng Đảng', trang = p[0] || '';
    var khoa = trang + '/' + (trang === 'van-ban' ? '' : p[1] || ''), cungTrang = khoa === dangVe && !giuCho, y = window.scrollY;
    document.body.dataset.trang = trang || 'chu';
    $$('.dh a').forEach(function (a) { var m = a.dataset.t; if ((m === 'chu' && (!trang || trang === 'nghiep-vu')) || m === trang) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (trang === 'quan-tri') { document.title = 'Quản trị – ' + tieuDe; dangVe = khoa; moQuanTri(g, p); return; }
    if (!cungTrang) {
      if (trang === 'nghiep-vu') { var n = tim1(p[1]); if (n) { g.innerHTML = veNghiepVu(n); document.title = n.ten + ' – Hướng dẫn nghiệp vụ'; demHS(); } else g.innerHTML = khongCo(); }
      else if (trang === 'chuc-trach') { g.innerHTML = veChucTrach(p[1]); document.title = 'Việc theo chức trách – Hướng dẫn nghiệp vụ'; }
      else if (trang === 'van-ban') { if (p[1]) LOC = { q: '', loai: '', cq: '', nv: '' }; g.innerHTML = veVanBan(); locVB(); document.title = 'Văn bản triển khai – Hướng dẫn nghiệp vụ'; }
      else if (trang === 'tim') { g.innerHTML = veTim(p.slice(1).join('/')); document.title = 'Tìm kiếm – Hướng dẫn nghiệp vụ'; }
      else if (!trang) { g.innerHTML = veTrangChu(); document.title = tieuDe; }
      else g.innerHTML = khongCo();
    }
    var dau = dangVe === ''; dangVe = khoa;
    var dich = trang === 'nghiep-vu' && p[2] ? (/^buoc-\d+$/.test(p[2]) ? $$('.buoc > li')[+p[2].slice(5) - 1] : $('#m-' + CSS.escape(p[2]))) : trang === 'van-ban' && p[1] ? document.getElementById('vb-' + p[1]) : null;
    if (trang === 'van-ban' && p[1] && !dich) { LOC = { q: '', loai: '', cq: '', nv: '' }; g.innerHTML = veVanBan(); locVB(); dich = document.getElementById('vb-' + p[1]); }
    if (giuCho) window.scrollTo(0, y);
    else if (dich) cuonToi(dich);
    else { window.scrollTo(0, 0); var h1 = $('h1', g); if (h1 && !dau) h1.focus({ preventScroll: true }); }
    theoDoiMuc();
  }
  function khongCo() { return '<div class="khung bai"><h1 tabindex="-1">Không có trang này</h1><p>Nội dung có thể đã được đổi tên hoặc chưa đăng. <a href="#/">Về trang chủ</a> để xem danh sách nghiệp vụ.</p></div>'; }
  function moQuanTri(g, p) {
    if (window.QUAN_TRI) { window.QUAN_TRI.ve(g, p); return; }
    g.innerHTML = '<div class="khung bai"><p class="nhat" role="status">Đang mở mục quản trị…</p></div>';
    var s = document.createElement('script'); s.src = 'assets/js/quan_tri.js?v=' + PHIEN_BAN;
    s.onload = function () { window.QUAN_TRI.ve(g, duongDan()); };
    s.onerror = function () { s.remove(); g.innerHTML = '<div class="khung bai"><h1>Chưa mở được mục quản trị</h1><p>Kiểm tra kết nối mạng rồi tải lại trang.</p></div>'; };
    document.head.appendChild(s);
  }
  var nhin = null;
  function theoDoiMuc() {
    if (nhin) { nhin.disconnect(); nhin = null; }
    var a = $$('.muc a'); if (!a.length || !window.IntersectionObserver) return;
    nhin = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) a.forEach(function (x) { x.classList.toggle('dang', 'm-' + x.dataset.muc === e.target.id); }); }); }, { rootMargin: '-15% 0px -70% 0px' });
    $$('.bai-nd > section').forEach(function (s) { nhin.observe(s); });
  }

  /* ---------- Thông báo nhỏ, hộp hỏi ---------- */
  var henT; function bao(s, loi) { var t = $('#bao'); t.textContent = s; t.className = 'bao' + (loi ? ' loi' : ''); t.hidden = false; clearTimeout(henT); henT = setTimeout(function () { t.hidden = true; }, loi ? 7000 : 3500); }
  function hoi(cau, nut, nguyHiem) {
    return new Promise(function (ok) {
      var d = document.createElement('dialog'); d.className = 'hop';
      d.innerHTML = '<p>' + h(cau) + '</p><div class="hop-nut"><button type="button" class="nut" data-r="">Hủy</button><button type="button" class="nut ' + (nguyHiem ? 'nut-nguy' : 'nut-do') + '" data-r="1">' + h(nut) + '</button></div>';
      document.body.appendChild(d); d.showModal();
      d.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) d.close(b.dataset.r); });
      d.addEventListener('close', function () { d.remove(); ok(d.returnValue === '1'); });
    });
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener('submit', function (e) { if (e.target.id === 'loc') e.preventDefault(); if (e.target.id !== 'tim-chinh') return; e.preventDefault(); var q = $('#q-chinh').value.trim(); if (q) location.hash = '#/tim/' + encodeURIComponent(q); });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'q-chinh' && $('#kq-nhanh')) { var o = $('#kq-nhanh'), q = t.value, kq = timKiem(q); o.hidden = boDau(q).trim().length < 2; o.innerHTML = kq.length ? '<ul class="kq">' + kq.slice(0, 6).map(function (x) { return dongKQ(x, q); }).join('') + '</ul>' + (kq.length > 6 ? '<a class="kq-het" href="#/tim/' + encodeURIComponent(q.trim()) + '">Xem cả ' + kq.length + ' kết quả</a>' : '') : '<p class="nhat">Không tìm thấy nội dung phù hợp.</p>'; }
    if (t.closest && t.closest('#loc')) { LOC = { q: $('#l-q').value, loai: $('#l-loai').value, cq: $('#l-cq').value, nv: $('#l-nv').value }; locVB(); }
  });
  document.addEventListener('change', function (e) {
    var g = e.target.closest && e.target.closest('.hs'); if (!g) return;
    try { localStorage.setItem('hdnv_hs_' + g.dataset.id, JSON.stringify($$('input:checked', g).map(function (x) { return x.value; }))); } catch (x) { /* trình duyệt chặn lưu */ }
    demHS();
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); ve(); }
    var b = e.target.closest('[data-viec]'); if (!b) return;
    if (b.dataset.viec === 'in') window.print();
    if (b.dataset.viec === 'chep') { var lk = location.href.split('#')[0] + '#/nghiep-vu/' + duongDan()[1]; (navigator.clipboard ? navigator.clipboard.writeText(lk) : Promise.reject()).then(function () { bao('Đã chép đường dẫn.'); }, function () { bao('Trình duyệt không cho chép. Chép địa chỉ trên thanh trình duyệt.', true); }); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#kq-nhanh')) $('#kq-nhanh').hidden = true; });
  window.addEventListener('hashchange', function () { ve(); });
  window.addEventListener('beforeprint', function () { $$('details').forEach(function (d) { d.open = true; }); });

  var CO = ['', 'lon', 'rat-lon'];
  function datCo(c) { document.documentElement.dataset.co = c; try { localStorage.setItem('hdnv_co', c); } catch (e) { /* bỏ qua */ } }
  function datNen(n) { document.documentElement.dataset.nen = n; try { localStorage.setItem('hdnv_nen', n); } catch (e) { /* bỏ qua */ } $('#nut-nen').setAttribute('aria-pressed', n === 'toi'); }
  $('#nut-co').addEventListener('click', function () { var i = (CO.indexOf(document.documentElement.dataset.co || '') + 1) % 3; datCo(CO[i]); bao(['Cỡ chữ thường.', 'Cỡ chữ lớn.', 'Cỡ chữ rất lớn.'][i]); });
  $('#nut-nen').addEventListener('click', function () { datNen(document.documentElement.dataset.nen === 'toi' ? 'sang' : 'toi'); });
  $('#nut-nen').setAttribute('aria-pressed', document.documentElement.dataset.nen === 'toi');

  function nhan(d) {
    var doi = !D || JSON.stringify([D.nghiepvu, D.vanban, D.chung]) !== JSON.stringify([d.nghiepvu, d.vanban, d.chung]), lan = !D;
    d.chiMuc = D && !doi ? D.chiMuc : null; D = d; window.UD.D = d; if (!d.chiMuc) lapChiMuc();
    var tb = $('#thong-bao'), c = [];
    if (d.chung && d.chung.thongBao) c.push(d.chung.thongBao);
    if (d.loi) c.push('Chưa kết nối được cơ sở dữ liệu. Trang đang hiển thị nội dung lưu kèm ngày ' + ngay(d.luc) + '.');
    tb.hidden = !c.length; tb.innerHTML = '<div class="khung">' + c.map(function (x) { return '<p>' + h(x) + '</p>'; }).join('') + '</div>';
    $('#chan-lh').textContent = (d.chung && d.chung.lienHe) || 'Ban Xây dựng Đảng, Đảng ủy xã Thạnh Quới, thành phố Cần Thơ';
    var moi = d.nghiepvu.concat(d.vanban).map(function (x) { return x.capNhat || ''; }).sort().pop();
    $('#chan-cn').textContent = 'Nội dung cập nhật ' + (moi ? ngayGio(moi) : 'ngày ' + ngay(d.luc)) + '.';
    if (duongDan()[0] === 'quan-tri' && !lan) return;
    if (doi) ve(!lan);
  }
  window.UD = { h: h, $: $, $$: $$, ngay: ngay, ngayGio: ngayGio, boDau: boDau, bao: bao, hoi: hoi, veNghiepVu: veNghiepVu, VAI: VAI, NHOM: NHOM, homNay: homNay, D: null, nhan: nhan, taiLai: function () { dangVe = ''; return window.KHO.tai(nhan); } };
  window.KHO.tai(nhan);
})();
