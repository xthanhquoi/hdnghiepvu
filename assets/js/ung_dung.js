/* ung_dung.js – giao diện trang xem: trang chủ, nghiệp vụ, việc theo chức trách, văn bản, tìm kiếm. */
(function () {
  'use strict';
  var $ = function (s, g) { return (g || document).querySelector(s); };
  var $$ = function (s, g) { return Array.prototype.slice.call((g || document).querySelectorAll(s)); };
  var D = null, dangVe = '', PHIEN_BAN = '1.2';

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
  function ic(d) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  var KINH = ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'), MUI = ic('<path d="M9 5.5l6.5 6.5L9 18.5"/>'),
    IN = ic('<path d="M7 8V3.5h10V8M7 17H4V8h16v9h-3M7 14h10v6.5H7z"/>'), CHEP = ic('<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>');
  /* Trang xem chỉ cần ngày; giờ, phút chỉ hiện trong mục Quản trị. */
  function ngayCua(iso) { return ngayGio(iso).split(', ')[1] || ''; }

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
      var cd = chuyenDe(n); if (!cd) return;
      hoiDapThem(n, cd).forEach(function (x) { them('hoi-dap', x.h, boThe(x.d), 3); });
      cd.muc.forEach(function (m) { them(m.ma, m.ten, boThe(m.html), 4); (m.khoi || []).forEach(function (k) { them(k.ma, k.ten, boThe(k.html), 2); }); });
      Object.keys(cd.them).forEach(function (m) { cd.them[m].forEach(function (k) { them(k.ma, k.ten, boThe(k.html), 2); }); });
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
    var nhom = NHOM.concat(D.nghiepvu.map(function (n) { return n.nhom; })).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    var mucLuc = nhom.map(function (g) {
      var ds = D.nghiepvu.filter(function (n) { return n.nhom === g; }); if (!ds.length) return '';
      return '<section class="nhom"><h3>' + h(g) + '</h3><ul class="ml">' + ds.map(function (n) { return '<li><a href="' + lkNV(n.id) + '"><b>' + h(n.ten) + '</b><span>' + h(n.tomTat) + '</span>' + MUI + '</a></li>'; }).join('') + '</ul></section>';
    }).join('');
    var sap = []; D.nghiepvu.forEach(function (n) { n.moc.forEach(function (m) { if (conNgay(m.d) >= 0) sap.push({ d: m.d, nd: m.nd, n: n }); }); });
    sap.sort(function (a, b) { return a.d < b.d ? -1 : 1; }); sap = sap.slice(0, 4);
    var vbMoi = D.vanban.slice(-6).reverse();
    return '<section class="mo-dau"><div class="khung mo-dau-k' + (sap.length ? '' : ' mot-cot') + '"><div><h1 tabindex="-1">Hướng dẫn nghiệp vụ tổ chức xây dựng Đảng</h1>' +
      '<p class="mo-ta">Hướng dẫn từng việc theo văn bản của Đảng ủy xã Thạnh Quới từ ngày 01/01/2026: làm gì, ai làm, hồ sơ nào, trước ngày nào. Nội dung được bổ sung khi có văn bản mới.</p>' +
      '<div class="tim-hop"><form class="o-tim" role="search" data-tim><label class="an-chu" for="q-chinh">Tìm trong hướng dẫn và văn bản</label>' + KINH +
      '<input id="q-chinh" type="search" autocomplete="off" placeholder="Nhập việc cần tìm" enterkeyhint="search"><button type="submit" class="nut nut-vang">Tìm</button></form>' +
      '<div class="kq-nhanh" id="kq-nhanh" hidden></div></div></div>' +
      (sap.length ? '<aside class="md-moc" aria-labelledby="h-moc"><h2 id="h-moc">Mốc thời gian sắp tới</h2><ul class="sap">' + sap.map(function (m) { return '<li><a href="' + lkNV(m.n.id, 'moc') + '"><span class="sap-d">' + ngay(m.d) + '</span><span class="sap-con">' + chuCon(m.d) + '</span><span class="sap-nd">' + h(m.nd) + '</span></a></li>'; }).join('') + '</ul></aside>' : '') + '</div></section>' +
      '<div class="khung">' +
      '<section class="khoi" aria-labelledby="h-vai"><h2 id="h-vai">Xem việc theo chức trách</h2><ul class="o-vai">' + VAI.filter(function (v) { return demVai(v[0]); }).map(function (v) { return '<li><a href="#/chuc-trach/' + v[0] + '">' + h(v[1]) + MUI + '</a></li>'; }).join('') + '</ul></section>' +
      veCongCu() +
      '<section class="khoi" aria-labelledby="h-ml"><h2 id="h-ml">Hướng dẫn theo nghiệp vụ</h2>' + mucLuc + '</section>' +
      (vbMoi.length ? '<section class="khoi" aria-labelledby="h-vb"><div class="dau-khoi"><h2 id="h-vb">Văn bản mới</h2><a href="#/van-ban">Xem tất cả văn bản</a></div><table class="bang"><thead><tr><th>Số, ký hiệu</th><th>Ngày</th><th>Trích yếu</th></tr></thead><tbody>' + vbMoi.map(function (v) {
        return '<tr><td class="c-so"><a href="#/van-ban/' + h(v.id) + '"><b>' + h(v.so) + '</b></a><small>' + h(v.loai) + ', ' + h(v.cq) + '</small></td><td class="c-ng">' + ngay(v.ngay) + '</td><td>' + h(v.ty) + '</td></tr>';
      }).join('') + '</tbody></table></section>' : '') + '</div>';
  }
  function demVai(v) { var c = 0; D.nghiepvu.forEach(function (n) { n.buoc.forEach(function (b) { if ((b.ai || []).indexOf(v) >= 0) c++; }); }); return c; }

  /* ---------- Phần chuyên đề: công cụ, nội dung chi tiết kèm theo một số bài ---------- */
  function chuyenDe(n) { return window.CONG_CU && window.CHUYEN_DE ? window.CHUYEN_DE[n.id] : null; }
  function boThe(s) { return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([,.;:)])/g, '$1').trim(); }
  /* Câu hỏi đã có trong cơ sở dữ liệu thì không nhắc lại. */
  function hoiDapThem(n, cd) { var gon = function (s) { return boDau(s).replace(/[^a-z0-9 ]/g, '').trim(); }, da = n.hoiDap.map(function (x) { return gon(x.h); }); return cd.hoiDap.filter(function (x) { var k = gon(x.h); return !da.some(function (d) { return d && k.indexOf(d) === 0; }); }); }
  function khoiMo(ds) { return ds && ds.length ? '<div class="hd mo-ds">' + ds.map(function (k) { return '<details id="m-' + k.ma + '"><summary>' + h(k.ten) + '</summary><div class="nd">' + k.html + '</div></details>'; }).join('') + '</div>' : ''; }
  var CONG_CU_CHU = [
    ['danh-gia-hang-quy', 'kpi', 'Tính điểm KPI hằng quý', 'Nhập nhiệm vụ, tự ra điểm và mức xếp loại theo điểm'],
    ['kiem-diem-cuoi-nam', 'tu-xep-loai', 'Tự xác định mức xếp loại năm', 'Dùng cho cá nhân và chi bộ'],
    ['kiem-diem-cuoi-nam', 'chon-mau', 'Chọn mẫu bản kiểm điểm', 'Chọn đối tượng để biết mẫu phải lập'],
    ['kiem-diem-cuoi-nam', 'tu-kiem-tra', 'Tự kiểm tra hồ sơ cuối năm', 'Đánh dấu từng mục trước khi nộp'],
    ['danh-gia-hang-quy', 'tu-kiem-tra', 'Tự kiểm tra hồ sơ quý', 'Hồ sơ đầu quý và cuối quý'],
    ['kiem-diem-cuoi-nam', 'xem-nhanh', 'Video, infographic', 'Kiểm điểm, xếp loại năm 2026 trong 3 phút']
  ];
  function veCongCu() {
    var ds = CONG_CU_CHU.filter(function (c) { var n = tim1(c[0]); return n && chuyenDe(n); });
    return ds.length ? '<section class="khoi" aria-labelledby="h-cc"><h2 id="h-cc">Công cụ</h2><ul class="o-vai o-cc">' + ds.map(function (c) { return '<li><a href="' + lkNV(c[0], c[1]) + '"><span><b>' + h(c[2]) + '</b><small>' + h(c[3]) + '</small></span>' + MUI + '</a></li>'; }).join('') + '</ul></section>' : '';
  }

  /* ---------- Trang nghiệp vụ ---------- */
  function dsHoSoDaCo(id) { try { return JSON.parse(localStorage.getItem('hdnv_hs_' + id) || '[]'); } catch (e) { return []; } }
  function veNghiepVu(n, xemThu) {
    var vb = D.vanban.filter(function (v) { return v.nv.indexOf(n.id) >= 0; }), da = xemThu ? [] : dsHoSoDaCo(n.id);
    var cd = xemThu ? null : chuyenDe(n), them = cd ? cd.them : {}, hdThem = cd ? hoiDapThem(n, cd) : [];
    var i = D.nghiepvu.findIndex(function (x) { return x.id === n.id; }), tr = D.nghiepvu[i - 1], sau = D.nghiepvu[i + 1], phan = [];
    /* Mỗi phần: mã, tên ở thanh bên, tiêu đề, nội dung. */
    function dat(ma, nhan, ten, nd) { if (nd) phan.push([ma, nhan, ten, nd]); }
    dat('buoc', 'Các bước', 'Các bước thực hiện', n.buoc.length ? '<ol class="buoc">' + n.buoc.map(function (b) {
      return '<li><h3>' + h(b.t) + '</h3><div class="buoc-nd">' + doan(b.nd) + '</div><p class="buoc-ai">' + ((b.ai || []).length ? '<span><i>Thực hiện</i>' + chipVai(b.ai) + '</span>' : '') + (b.han ? '<span><i>Thời hạn</i><b class="han">' + h(b.han) + '</b></span>' : '') + '</p></li>';
    }).join('') + '</ol>' : '');
    /* Bài có bảng tự kiểm tra riêng thì danh sách này chỉ để xem, không đánh dấu hai nơi. */
    dat('ho-so', 'Hồ sơ, biểu mẫu', 'Hồ sơ, biểu mẫu', (!n.hoSo.length ? '' : cd ? '<ul class="hs hs-xem">' + n.hoSo.map(function (x) { return '<li><b>' + h(x.t) + '</b>' + (x.gc ? '<small>' + h(x.gc) + '</small>' : '') + '</li>'; }).join('') + '</ul>'
      : '<p class="nhat khong-in">Đánh dấu mục đã chuẩn bị. Trình duyệt trên máy này tự ghi nhớ, không gửi đi đâu.</p><ul class="hs" data-id="' + h(n.id) + '">' + n.hoSo.map(function (x) {
        return '<li><label><input type="checkbox" value="' + h(x.t) + '"' + (da.indexOf(x.t) >= 0 ? ' checked' : '') + '><span><b>' + h(x.t) + '</b>' + (x.gc ? '<small>' + h(x.gc) + '</small>' : '') + '</span></label></li>';
      }).join('') + '</ul><p class="hs-dem khong-in" id="hs-dem"></p>') + khoiMo(them['ho-so']));
    dat('moc', 'Mốc thời gian', 'Mốc thời gian', (n.moc.length ? '<ul class="moc">' + n.moc.map(function (m) { var q = conNgay(m.d) < 0; return '<li class="' + (q ? 'qua' : 'toi') + '"><span class="moc-d">' + ngay(m.d) + '</span><span class="moc-nd">' + h(m.nd) + '</span><span class="moc-con">' + chuCon(m.d) + '</span></li>'; }).join('') + '</ul>' : '') + khoiMo(them.moc));
    dat('luu-y', 'Lưu ý', 'Lưu ý', (n.luuY.length ? '<ul class="ly">' + n.luuY.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul>' : '') + khoiMo(them['luu-y']));
    dat('hoi-dap', 'Hỏi đáp', 'Hỏi đáp', n.hoiDap.length + hdThem.length ? (n.hoiDap.length + hdThem.length > 8 ? '<label class="loc-hd khong-in"><span class="an-chu">Tìm trong phần hỏi đáp</span>' + KINH + '<input id="loc-hd" type="search" autocomplete="off" placeholder="Tìm câu hỏi"></label><p class="nhat hd-dem khong-in" role="status"></p>' : '') +
      '<div class="hd">' + n.hoiDap.map(function (x) { return '<details><summary>' + h(x.h) + '</summary><div>' + doan(x.d) + '</div></details>'; }).join('') + hdThem.map(function (x) { return '<details><summary>' + x.h + '</summary><div class="nd"><p>' + x.d + '</p></div></details>'; }).join('') + '</div>' : '');
    dat('van-ban', 'Văn bản', 'Văn bản', (vb.length ? '<h3 class="nho">Văn bản của Đảng bộ xã</h3><ul class="vb-ds">' + vb.map(function (v) { return '<li><a href="#/van-ban/' + h(v.id) + '">' + h(v.loai) + ' số ' + h(v.so) + '</a> ngày ' + ngay(v.ngay) + '<span>' + h(v.ty) + '</span></li>'; }).join('') + '</ul>' : '') +
      (n.canCu.length ? '<h3 class="nho">Văn bản của cấp trên</h3><ul class="vb-ds">' + n.canCu.map(function (x) { return '<li>' + h(x) + '</li>'; }).join('') + '</ul>' : '') + khoiMo(them['van-ban']));
    if (cd) cd.muc.forEach(function (m) {
      var vt = phan.findIndex(function (p) { return p[0] === m.sau; });
      phan.splice(vt < 0 ? phan.length : vt + 1, 0, [m.ma, m.nhan, m.ten, (m.html || '') + (m.cc ? window.CONG_CU.KHUNG[m.cc](n.id, cd) : '') + khoiMo(m.khoi), m.cc === 'xemNhanh' || m.cc === 'xepLoai' || !(m.cc || m.html)]);
    });
    return '<article class="khung bai"><header class="bai-dau">' + (xemThu ? '' : '<div class="duong"><a href="#/">Trang chủ</a><span aria-hidden="true">/</span><span>' + h(n.nhom) + '</span><span class="bai-nut"><button type="button" class="nut nut-nho" data-viec="in" title="In hướng dẫn">' + IN + '<span>In hướng dẫn</span></button><button type="button" class="nut nut-nho" data-viec="chep" title="Chép đường dẫn">' + CHEP + '<span>Chép đường dẫn</span></button></span></div>') +
      '<h1 tabindex="-1">' + h(n.ten) + '</h1><p class="mo-ta">' + h(n.tomTat) + '</p>' +
      '<dl class="tt"><div><dt>Áp dụng đối với</dt><dd>' + h(n.apDung) + '</dd></div><div><dt>Triển khai từ</dt><dd>' + ngay(n.tuNgay) + '</dd></div>' + (n.capNhat ? '<div><dt>Cập nhật</dt><dd>' + ngayCua(n.capNhat) + '</dd></div>' : '') + '</dl></header>' +
      '<div class="bai-than"><nav class="muc" aria-label="Các phần của bài">' + phan.map(function (p) { return '<a href="' + lkNV(n.id, p[0]) + '" data-muc="' + p[0] + '">' + p[1] + '</a>'; }).join('') + '</nav><div class="bai-nd">' +
      (cd && cd.chu ? '<p class="chu-y">' + h(cd.chu) + '</p>' : '') + phan.map(function (p) { return '<section id="m-' + p[0] + '"' + (p[4] ? ' class="chi-mo"' : '') + '><h2>' + p[2] + '</h2>' + p[3] + '</section>'; }).join('') +
      '</div></div>' + (xemThu ? '' : '<nav class="truoc-sau" aria-label="Nghiệp vụ khác">' + (tr ? '<a href="' + lkNV(tr.id) + '"><small>Nghiệp vụ trước</small>' + h(tr.ten) + '</a>' : '<span></span>') + (sau ? '<a class="phai" href="' + lkNV(sau.id) + '"><small>Nghiệp vụ tiếp theo</small>' + h(sau.ten) + '</a>' : '<span></span>') + '</nav>') + '</article>';
  }
  function demHS() { var g = $('.hs[data-id]'); if (!g) return; var a = $$('input', g), c = a.filter(function (x) { return x.checked; }).length; $('#hs-dem').textContent = 'Đã chuẩn bị ' + c + '/' + a.length + ' mục.'; }

  /* ---------- Việc theo chức trách ---------- */
  function veChucTrach(v) {
    if (!TEN_VAI[v]) v = 'chibo';
    var ds = D.nghiepvu.map(function (n) { return { n: n, b: n.buoc.map(function (b, i) { return { b: b, i: i }; }).filter(function (x) { return (x.b.ai || []).indexOf(v) >= 0; }) }; }).filter(function (x) { return x.b.length; });
    return '<div class="khung bai"><header class="bai-dau"><h1 tabindex="-1">Việc của ' + h(TEN_THUONG[v] || TEN_VAI[v]) + '</h1><p class="mo-ta">Các bước ' + h(TEN_THUONG[v] || TEN_VAI[v]) + ' thực hiện trong từng nghiệp vụ. Bấm vào tên bước để xem cách làm.</p></header>' +
      '<div class="bai-than"><nav class="muc" aria-label="Chọn chức trách">' + VAI.filter(function (x) { return demVai(x[0]); }).map(function (x) { return '<a href="#/chuc-trach/' + x[0] + '"' + (x[0] === v ? ' aria-current="page"' : '') + '>' + h(x[1]) + '</a>'; }).join('') + '</nav>' +
      '<div class="ct">' + ds.map(function (x) {
        return '<section><h2><a href="' + lkNV(x.n.id) + '">' + h(x.n.ten) + '</a></h2><ul>' + x.b.map(function (y) { return '<li><a href="' + lkNV(x.n.id, 'buoc-' + (y.i + 1)) + '"><b>' + h(y.b.t) + '</b></a>' + (y.b.han ? '<span class="han">' + h(y.b.han) + '</span>' : '') + '</li>'; }).join('') + '</ul></section>';
      }).join('') + '</div></div></div>';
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
    $('#loc-dem').textContent = ds.length ? (ds.length < D.vanban.length ? 'Tìm được ' + ds.length + ' văn bản, mới nhất xếp trước.' : 'Văn bản mới nhất xếp trước.') : 'Không có văn bản phù hợp. Bỏ bớt điều kiện lọc để xem thêm.';
    $('#loc-kq').innerHTML = ds.length ? '<table class="bang"><thead><tr><th>Số, ký hiệu</th><th>Ngày</th><th>Trích yếu</th><th>Nghiệp vụ</th></tr></thead><tbody>' + ds.map(function (v) {
      return '<tr id="vb-' + h(v.id) + '"><td class="c-so"><b>' + h(v.so) + '</b><small>' + h(v.loai) + ', ' + h(v.cq) + '</small></td><td class="c-ng">' + ngay(v.ngay) + '</td><td>' + h(v.ty) + '</td><td class="c-nv">' + v.nv.map(function (i) { var n = tim1(i); return n ? '<a href="' + lkNV(i) + '">' + h(n.ten) + '</a>' : ''; }).join('') + '</td></tr>';
    }).join('') + '</tbody></table>' : '';
  }

  /* ---------- Kết quả tìm ---------- */
  function veTim(q) {
    var kq = timKiem(q), coQ = boDau(q).trim().length > 1;
    return '<div class="khung bai"><header class="bai-dau"><h1 tabindex="-1">Tìm kiếm</h1></header><form class="o-tim o-tim-2" role="search" data-tim><label class="an-chu" for="q-chinh">Từ khóa</label>' + KINH + '<input id="q-chinh" type="search" autocomplete="off" value="' + h(q) + '" enterkeyhint="search"><button class="nut nut-do" type="submit">Tìm</button></form>' +
      '<p class="nhat" role="status">' + (!coQ ? 'Nhập tên việc, tên hồ sơ hoặc số văn bản. Có dấu hoặc không dấu đều được.' : kq.length ? kq.length + ' kết quả' + (kq.length > 60 ? ', hiện 60 kết quả đầu.' : '.') : 'Không tìm thấy nội dung phù hợp. Thử từ ngắn hơn, có dấu hoặc không dấu đều được.') + '</p><ul class="kq">' + kq.slice(0, 60).map(function (x) { return dongKQ(x, q); }).join('') + '</ul></div>';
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
      if (trang === 'nghiep-vu') { var n = tim1(p[1]); if (n) { g.innerHTML = veNghiepVu(n); document.title = n.ten + ' – Hướng dẫn nghiệp vụ'; demHS(); if (window.CONG_CU) window.CONG_CU.gan(g, { boDau: boDau, conNgay: conNgay }); } else g.innerHTML = khongCo(); }
      else if (trang === 'chuc-trach') { g.innerHTML = veChucTrach(p[1]); document.title = 'Việc theo chức trách – Hướng dẫn nghiệp vụ'; }
      else if (trang === 'van-ban') { if (p[1]) LOC = { q: '', loai: '', cq: '', nv: '' }; g.innerHTML = veVanBan(); locVB(); document.title = 'Văn bản triển khai – Hướng dẫn nghiệp vụ'; }
      else if (trang === 'tim') { g.innerHTML = veTim(p.slice(1).join('/')); document.title = 'Tìm kiếm – Hướng dẫn nghiệp vụ'; }
      else if (!trang) { g.innerHTML = veTrangChu(); document.title = tieuDe; }
      else g.innerHTML = khongCo();
    }
    var dau = dangVe === ''; dangVe = khoa;
    var chon = $('.muc a[aria-current]', g); if (chon) chon.parentNode.scrollLeft = chon.offsetLeft - 40;
    var dich = trang === 'nghiep-vu' && p[2] ? (/^buoc-\d+$/.test(p[2]) ? $$('.buoc > li')[+p[2].slice(5) - 1] : $('#m-' + CSS.escape(p[2]))) : trang === 'van-ban' && p[1] ? document.getElementById('vb-' + p[1]) : null;
    if (trang === 'van-ban' && p[1] && !dich) { LOC = { q: '', loai: '', cq: '', nv: '' }; g.innerHTML = veVanBan(); locVB(); dich = document.getElementById('vb-' + p[1]); }
    if (giuCho) window.scrollTo(0, y);
    else if (dich) { var hop = dich.closest('details'); if (hop) hop.open = true; cuonToi(dich); }
    else { window.scrollTo(0, 0); var h1 = $('h1', g); if (trang === 'tim' && !p[1]) $('#q-chinh').focus(); else if (h1 && !dau) h1.focus({ preventScroll: true }); }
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
  /* Đánh dấu phần đang đọc ở thanh bên. */
  var phan = [], choVe = false;
  function theoDoiMuc() { phan = $('.muc a[data-muc]') ? $$('.bai-nd > section') : []; danhDauMuc(); }
  function danhDauMuc() {
    if (!phan.length) return;
    var dang = phan[0], cuoi = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    phan.forEach(function (s) { if (cuoi || s.getBoundingClientRect().top <= window.innerHeight * .3) dang = s; });
    $$('.muc a[data-muc]').forEach(function (a) {
      var d = 'm-' + a.dataset.muc === dang.id, cu = a.classList.contains('dang'); a.classList.toggle('dang', d);
      if (d && !cu) a.parentNode.scrollLeft = a.offsetLeft - a.parentNode.offsetLeft - 40;
    });
  }
  window.addEventListener('scroll', function () { if (choVe || !phan.length) return; choVe = true; requestAnimationFrame(function () { choVe = false; danhDauMuc(); }); }, { passive: true });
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
  document.addEventListener('submit', function (e) { if (e.target.id === 'loc') e.preventDefault(); if (!e.target.hasAttribute('data-tim')) return; e.preventDefault(); var o = $('input', e.target), q = o.value.trim(); if (!q) { o.focus(); return; } if (o.id === 'q-dau') o.value = ''; location.hash = '#/tim/' + encodeURIComponent(q); });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'q-chinh' && $('#kq-nhanh')) { var o = $('#kq-nhanh'), q = t.value, kq = timKiem(q); o.hidden = boDau(q).trim().length < 2; o.innerHTML = kq.length ? '<ul class="kq">' + kq.slice(0, 6).map(function (x) { return dongKQ(x, q); }).join('') + '</ul>' + (kq.length > 6 ? '<a class="kq-het" href="#/tim/' + encodeURIComponent(q.trim()) + '">Xem cả ' + kq.length + ' kết quả</a>' : '') : '<p class="nhat">Không tìm thấy nội dung phù hợp.</p>'; }
    if (t.closest && t.closest('#loc')) { LOC = { q: $('#l-q').value, loai: $('#l-loai').value, cq: $('#l-cq').value, nv: $('#l-nv').value }; locVB(); }
  });
  document.addEventListener('change', function (e) {
    var g = e.target.closest && e.target.closest('.hs[data-id]'); if (!g) return;
    try { localStorage.setItem('hdnv_hs_' + g.dataset.id, JSON.stringify($$('input:checked', g).map(function (x) { return x.value; }))); } catch (x) { /* trình duyệt chặn lưu */ }
    demHS();
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); ve(); }
    var b = e.target.closest('[data-viec]'); if (!b) return;
    if (b.dataset.viec === 'in') window.print();
    if (b.dataset.viec === 'chep') { var lk = location.href.split('#')[0] + '#/nghiep-vu/' + duongDan()[1]; (navigator.clipboard ? navigator.clipboard.writeText(lk) : Promise.reject()).then(function () { bao('Đã chép đường dẫn.'); }, function () { bao('Trình duyệt không cho chép. Chép địa chỉ trên thanh trình duyệt.', true); }); }
  });
  document.addEventListener('pointerdown', function (e) { var o = $('#kq-nhanh'); if (o && !e.target.closest('.tim-hop')) o.hidden = true; });
  document.addEventListener('focusin', function (e) { var o = $('#kq-nhanh'); if (!o) return; if (!e.target.closest('.tim-hop')) o.hidden = true; else if (e.target.id === 'q-chinh' && o.innerHTML && boDau(e.target.value).trim().length > 1) o.hidden = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#kq-nhanh')) $('#kq-nhanh').hidden = true; });
  window.addEventListener('hashchange', function () { ve(); });
  window.addEventListener('beforeprint', function () { $$('.hd:not(.mo-ds) > details').forEach(function (d) { d.open = true; }); });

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
    $('#chan-cn').textContent = 'Cập nhật ngày ' + (moi ? ngayCua(moi) : ngay(d.luc)) + '.';
    if (duongDan()[0] === 'quan-tri' && !lan) return;
    if (doi) ve(!lan);
  }
  window.UD = { h: h, $: $, $$: $$, ngay: ngay, ngayGio: ngayGio, boDau: boDau, bao: bao, hoi: hoi, veNghiepVu: veNghiepVu, VAI: VAI, NHOM: NHOM, homNay: homNay, D: null, nhan: nhan, taiLai: function () { dangVe = ''; return window.KHO.tai(nhan); } };
  window.KHO.tai(nhan);
})();
