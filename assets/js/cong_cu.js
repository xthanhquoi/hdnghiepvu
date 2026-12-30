/* cong_cu.js – công cụ trong hai bài Đánh giá, xếp loại: tính điểm KPI, tự xác định mức xếp loại, chọn mẫu, tự kiểm tra hồ sơ.
   Mọi số liệu nhập vào chỉ nằm trên máy của người dùng, không gửi đi đâu. */
(function () {
  'use strict';
  var TEN = ['', 'Không hoàn thành nhiệm vụ', 'Hoàn thành nhiệm vụ', 'Hoàn thành tốt nhiệm vụ', 'Hoàn thành xuất sắc nhiệm vụ'];
  var XS = '“Hoàn thành xuất sắc nhiệm vụ”', T = '“Hoàn thành tốt nhiệm vụ”', H = '“Hoàn thành nhiệm vụ”', K = '“Không hoàn thành nhiệm vụ”';
  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function so(x) { return (Math.round(x * 100) / 100).toString().replace('.', ','); }
  function doc(v) { var x = parseFloat(String(v == null ? '' : v).trim().replace(',', '.')); return isNaN(x) ? null : x; }
  function luu(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* trình duyệt chặn lưu */ } }
  function lay(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }

  /* ---------- Phép tính ---------- */
  /* Theo Phụ lục 2, Hướng dẫn số 15-HD/ĐU. ds: [{ h: hệ số quy đổi, kh, tt: số lượng, cl, td, ld: hệ số }]; tc: điểm tiêu chí chung. */
  function tinhKPI(ds, tc) {
    var tong = 0, A = 0, B = 0, C = 0, D = 0, vuot = 0, thieu = [];
    ds.forEach(function (r, i) {
      var hs = r.h || 0, kh = r.kh || 0, tt = r.tt || 0, ks = kh > 0 ? Math.round(tt / kh * 100) / 100 : 0;
      if (ks > 1) { vuot += Math.round((ks - 1) * 100) / 100; ks = 1; }
      if (kh > 0 && tt < kh) thieu.push(i + 1);
      tong += hs; A += ks * hs; B += r.cl * hs; C += r.td * hs; D += r.ld * hs;
    });
    if (!ds.length || tong <= 0) return null;
    var pa = A / tong * 100, pb = B / tong * 100, pc = C / tong * 100, pd = D / tong * 100, k = (pa + pb + pc + pd) / 4;
    var chung = Math.min(30, Math.max(0, tc || 0)), diem = k / 100 * 70, t = Math.round((chung + diem) * 1e6) / 1e6;
    return { H: tong, a: pa, b: pb, c: pc, d: pd, kpi: k, diem: diem, chung: chung, tong: t, muc: t >= 90 ? 4 : t >= 70 ? 3 : t >= 50 ? 2 : 1, vuot: vuot, thieu: thieu };
  }
  function xepCaNhan(d, o) {
    var m = d >= 90 ? 4 : d >= 70 ? 3 : d >= 50 ? 2 : 1, ly = [];
    if (m === 4) {
      var t = [];
      if (!o.du) t.push('chưa hoàn thành 100% nhiệm vụ');
      if (!o.vuot) t.push('chưa có từ 30% nhiệm vụ vượt mức yêu cầu');
      if (!o.khacPhuc) t.push('chưa khắc phục 100% hạn chế kỳ trước');
      if (o.quyKem) t.push('có quý xếp loại ' + K);
      if (t.length) { m = 3; ly.push('Đạt từ 90 điểm nhưng ' + t.join('; ') + ' nên chưa đủ điều kiện ' + XS + '.'); }
      else ly.push('Đủ điểm và điều kiện. Số lượng ' + XS + ' không vượt quá 20% số được xếp loại ' + T + ' (trường hợp đặc biệt tối đa 25%), làm tròn từ 0,5 trở lên thành 1; không lấy tỷ lệ tối đa để xếp cho đủ số lượng.');
    }
    if (m === 3 && !o.du) { m = 2; ly.push('Chưa hoàn thành 100% nhiệm vụ được giao, đúng hạn nên chưa đủ điều kiện ' + T + '.'); }
    if (m === 2 && (o.cham || 0) > 20) { m = 1; ly.push('Tỷ lệ nhiệm vụ chưa bảo đảm tiến độ vượt quá 20% nên không đủ điều kiện ' + H + '.'); }
    if (d < 50) ly.push('Tổng điểm dưới 50 điểm.');
    return { muc: m, ly: ly };
  }
  function xepChiBo(n, tot, kem, kyLuat) {
    var pt = function (x) { return (Math.round(x * 1000 / n) / 10).toString().replace('.', ',') + '%'; }, m, ly = [], ph = [];
    if (kem > 0) ph.push(pt(kem) + ' đảng viên ' + K);
    if (kyLuat > 0) ph.push(pt(kyLuat) + ' đảng viên bị kỷ luật');
    if (kem / n >= 0.2 || kyLuat / n >= 0.2) { m = 1; ly.push('Có ' + ph.join(' và ') + ' (từ 20% trở lên).'); }
    else if (kem > 0 || kyLuat > 0) { m = 2; ly.push('Có ' + ph.join(' và ') + ' (dưới 20%).'); }
    else if (tot / n >= 0.8) { m = 4; ly.push('100% đảng viên ' + H + ' trở lên, trong đó ' + pt(tot) + ' ' + T + ' trở lên (từ 80%); không có đảng viên bị kỷ luật.'); }
    else { m = 3; ly.push('100% đảng viên ' + H + ' trở lên nhưng chỉ ' + pt(tot) + ' ' + T + ' trở lên (dưới 80%); không có đảng viên bị kỷ luật.'); }
    ly.push('Mức xếp loại chính thức còn căn cứ điểm đánh giá theo khung tiêu chí và do Đảng ủy xã xem xét, quyết định.');
    return { muc: m, ly: ly };
  }

  /* ---------- Khung hiển thị ---------- */
  var COT = [['h', 'Hệ số quy đổi'], ['kh', 'Kế hoạch'], ['tt', 'Thực tế'], ['cl', 'Chất lượng'], ['td', 'Tiến độ'], ['ld', 'Lãnh đạo, chỉ đạo']];
  var VI_DU = [['Báo cáo Lãnh đạo Ban kết quả thực hiện nhiệm vụ hằng tháng', 1, 3, 3, .9, .9, 1], ['Báo cáo kết quả thực hiện nhiệm vụ quý của Ban', 1, 1, 1, .9, 1, .9], ['Báo cáo tình hình tổ chức cơ sở đảng, đảng viên quý', 1.2, 1, 1, .8, .9, .9], ['Tờ trình ban hành kế hoạch thí điểm mô hình tổ chức đảng', 1.5, 1, 1, 1, 1, 1], ['Tham mưu kết nạp đảng viên mới', 1.2, 20, 22, 1, 1, 1]];
  function dongKPI(r) {
    r = r || ['', '', '', '', 1, 1, 1];
    return '<div class="kpi-r"><label class="kpi-ten"><span>Nhiệm vụ, sản phẩm</span><input data-c="t" type="text" autocomplete="off" value="' + h(r[0]) + '"></label>' + COT.map(function (c, i) {
      var v = r[i + 1];
      return '<label><span>' + c[1] + '</span>' + (i < 3 ? '<input data-c="' + c[0] + '" type="text" inputmode="decimal" autocomplete="off" value="' + h(String(v).replace('.', ',')) + '">'
        : '<select data-c="' + c[0] + '">' + [1, .9, .8, .7].map(function (x) { return '<option value="' + x + '"' + (x === +v ? ' selected' : '') + '>' + String(x).replace('.', ',') + '</option>'; }).join('') + '</select>') + '</label>';
    }).join('') + '<button type="button" class="kpi-xoa" data-cc="xoa-dong" title="Xóa dòng" aria-label="Xóa dòng">×</button></div>';
  }
  function oSo(nhan, ten, gt) { return '<label class="cc-dong"><span>' + nhan + '</span><input data-o="' + ten + '" type="text" inputmode="decimal" autocomplete="off" value="' + (gt == null ? '' : gt) + '"></label>'; }
  function oDanh(nhan, ten) { return '<label class="cc-danh"><input data-o="' + ten + '" type="checkbox"><span>' + nhan + '</span></label>'; }
  var KHUNG = {
    kpi: function () {
      return '<div class="cc khong-in" id="cc-kpi"><div class="kpi-dau" aria-hidden="true"><span>Nhiệm vụ, sản phẩm</span>' + COT.map(function (c) { return '<span>' + c[1] + '</span>'; }).join('') + '</div><div class="kpi-ds"></div>' +
        '<div class="cc-nut"><button type="button" class="nut nut-nho" data-cc="them">Thêm nhiệm vụ</button><button type="button" class="nut nut-nho" data-cc="vi-du">Xem ví dụ</button><button type="button" class="nut-chu" data-cc="xoa-het">Xóa hết</button></div>' +
        oSo('Điểm tiêu chí chung (tối đa 30)', 'chung', '') + '<div class="cc-kq" role="status"></div></div>' +
        '<p class="nhat khong-in">Công cụ dùng để tự tính trước khi lập Mẫu 4, Mẫu 5. Kết quả xếp loại do cấp có thẩm quyền quyết định. Số liệu chỉ lưu trên máy này.</p>';
    },
    xepLoai: function () {
      return '<div class="cc khong-in" id="cc-xl"><div class="cc-the" role="group" aria-label="Chọn đối tượng"><button type="button" data-cc="the" data-the="cn" aria-pressed="true">Cá nhân</button><button type="button" data-cc="the" data-the="cb" aria-pressed="false">Chi bộ</button></div>' +
        '<div data-khung="cn">' + oSo('Tổng điểm tự chấm (thang 100 điểm)', 'diem') + oDanh('Hoàn thành 100% nhiệm vụ được giao, đúng hạn, bảo đảm chất lượng, hiệu quả', 'du') + oDanh('Có từ 30% nhiệm vụ trở lên vượt mức yêu cầu', 'vuot') +
        oDanh('Đã khắc phục 100% hạn chế được chỉ ra ở kỳ trước, hoặc không có hạn chế phải khắc phục', 'khacPhuc') + oDanh('Có quý trong năm xếp loại ' + K, 'quyKem') + oSo('Tỷ lệ nhiệm vụ chưa bảo đảm tiến độ (%)', 'cham', '0') + '<div class="cc-kq" role="status"></div></div>' +
        '<div data-khung="cb" hidden><p class="nhat">Xét theo điều kiện về đảng viên của chi bộ.</p>' + oSo('Số đảng viên được đánh giá, xếp loại', 'n') + oSo('Trong đó, số đảng viên ' + T + ' trở lên', 'tot') + oSo('Số đảng viên ' + K, 'kem', '0') + oSo('Số đảng viên bị kỷ luật trong năm', 'kyLuat', '0') + '<div class="cc-kq" role="status"></div></div></div>';
    },
    kiemTra: function (n, cd) {
      return '<p class="nhat khong-in">Đánh dấu mục đã xong. Trình duyệt trên máy này tự ghi nhớ, không gửi đi đâu.</p><div class="kt" data-id="' + h(n) + '">' + cd.kiemTra.map(function (g) {
        return '<section><h3 class="nho">' + g.ten + '<span class="kt-d khong-in"></span></h3><ul class="hs-o">' + g.muc.map(function (m) { return '<li><label><input type="checkbox" value="' + m[0] + '"><span>' + m[1] + '</span></label></li>'; }).join('') + '</ul></section>';
      }).join('') + '<button type="button" class="nut-chu khong-in" data-cc="bo-dau">Bỏ đánh dấu tất cả</button></div>';
    },
    xemNhanh: function () {
      return '<div class="xem khong-in"><figure><video controls preload="none" playsinline poster="assets/img/video_kiem_diem_2026.jpg" src="assets/video/kiem_diem_2026.mp4" width="1280" height="720"></video><figcaption>Video 3 phút, có phụ đề, xem được khi không bật âm thanh.</figcaption></figure>' +
        '<figure class="xem-anh"><a href="assets/img/kiem_diem_2026.jpg" target="_blank" rel="noopener"><img src="assets/img/kiem_diem_2026_nho.jpg" width="880" height="1245" loading="lazy" alt="Infographic những điều cần nắm về kiểm điểm, đánh giá, xếp loại chất lượng năm 2026"></a><figcaption>Infographic một trang A4. <a href="assets/img/kiem_diem_2026.jpg" target="_blank" rel="noopener">Mở cỡ lớn</a> hoặc <a href="assets/img/kiem_diem_2026.jpg" download="Infographic_kiem_diem_2026.jpg">tải về để in</a>.</figcaption></figure></div>';
    }
  };

  /* ---------- Gắn vào trang ---------- */
  function hienMuc(o, dau, kq) { o.innerHTML = '<p class="cc-muc m' + kq.muc + '"><span>' + dau + '</span><b>' + TEN[kq.muc] + '</b></p>' + kq.ly.map(function (x) { return '<p>' + x + '</p>'; }).join(''); }
  function ganKPI(g) {
    var ds = g.querySelector('.kpi-ds'), kq = g.querySelector('.cc-kq'), chung = g.querySelector('[data-o="chung"]');
    function dong() { return [].map.call(ds.children, function (r) { var v = {}; [].forEach.call(r.querySelectorAll('[data-c]'), function (e) { v[e.dataset.c] = e.value; }); return v; }); }
    function ve() {
      var a = dong(), r = tinhKPI(a.map(function (x) { return { h: doc(x.h), kh: doc(x.kh), tt: doc(x.tt), cl: +x.cl, td: +x.td, ld: +x.ld }; }), doc(chung.value));
      luu('hdnv_kpi', { ds: a.map(function (x) { return [x.t, x.h, x.kh, x.tt, +x.cl, +x.td, +x.ld]; }), chung: chung.value });
      if (!r) { kq.innerHTML = '<p>Nhập hệ số quy đổi, số lượng kế hoạch và thực tế của ít nhất một nhiệm vụ để xem điểm.</p>'; return; }
      hienMuc(kq, so(r.tong) + ' điểm, theo điểm là', { muc: r.muc, ly: [] });
      var dl = [['Tổng hệ số quy đổi', so(r.H)], ['A, số lượng', so(r.a) + '%'], ['B, chất lượng', so(r.b) + '%'], ['C, tiến độ', so(r.c) + '%'], ['D, lãnh đạo, chỉ đạo', so(r.d) + '%'], ['KPI', so(r.kpi) + '%'], ['Điểm kết quả (KPI × 70)', so(r.diem)], ['Điểm tiêu chí chung', so(r.chung)]];
      if (r.vuot > 0) dl.push(['Hệ số số lượng vượt (ghi nhận)', '+' + so(r.vuot)]);
      kq.innerHTML += '<dl>' + dl.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' +
        (chung.value.trim() ? '' : '<p>Chưa nhập điểm tiêu chí chung nên tổng điểm mới gồm phần kết quả thực hiện nhiệm vụ.</p>') +
        (r.thieu.length ? '<p class="cc-canh">Nhiệm vụ số ' + r.thieu.join(', ') + ' chưa đạt số lượng kế hoạch. Theo Mục IV.2, Hướng dẫn số 15-HD/ĐU, hoàn thành dưới 100% nhiệm vụ được giao trong quý thì xếp loại ' + K + ', trừ lý do khách quan, bất khả kháng được cấp có thẩm quyền xác nhận.</p>' : '');
    }
    function nap(d) { ds.innerHTML = d.ds.map(dongKPI).join(''); chung.value = d.chung; ve(); }
    var cu = lay('hdnv_kpi'); nap(cu && cu.ds && cu.ds.length ? { ds: cu.ds, chung: cu.chung || '' } : { ds: [undefined], chung: '' });
    g.addEventListener('input', ve); g.addEventListener('change', ve);
    g.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cc]'); if (!b) return;
      if (b.dataset.cc === 'them') { ds.insertAdjacentHTML('beforeend', dongKPI()); ds.lastElementChild.querySelector('input').focus(); ve(); }
      if (b.dataset.cc === 'xoa-dong') { b.parentNode.remove(); if (!ds.children.length) ds.innerHTML = dongKPI(); ve(); }
      if (b.dataset.cc === 'xoa-het') nap({ ds: [undefined], chung: '' });
      if (b.dataset.cc === 'vi-du') nap({ ds: VI_DU, chung: '28' });
    });
  }
  function ganXepLoai(g) {
    function o(k, ten) { return k.querySelector('[data-o="' + ten + '"]'); }
    function ve() {
      var c = g.querySelector('[data-khung="cn"]'), k = c.querySelector('.cc-kq'), d = doc(o(c, 'diem').value);
      if (d === null) k.innerHTML = '<p>Nhập tổng điểm để xem mức xếp loại dự kiến.</p>';
      else if (d < 0 || d > 100) k.innerHTML = '<p>Tổng điểm phải từ 0 đến 100.</p>';
      else hienMuc(k, 'Mức dự kiến', xepCaNhan(d, { du: o(c, 'du').checked, vuot: o(c, 'vuot').checked, khacPhuc: o(c, 'khacPhuc').checked, quyKem: o(c, 'quyKem').checked, cham: doc(o(c, 'cham').value) }));
      c = g.querySelector('[data-khung="cb"]'); k = c.querySelector('.cc-kq');
      var n = doc(o(c, 'n').value), t = doc(o(c, 'tot').value) || 0, x = doc(o(c, 'kem').value) || 0, l = doc(o(c, 'kyLuat').value) || 0;
      if (!n || n < 1) k.innerHTML = '<p>Nhập số liệu để xem mức cao nhất chi bộ có thể được xếp loại.</p>';
      else if (t < 0 || x < 0 || l < 0 || t + x > n || l > n) k.innerHTML = '<p>Số liệu chưa hợp lệ: số đảng viên ở từng mức không được vượt tổng số.</p>';
      else hienMuc(k, 'Mức cao nhất xét theo điều kiện về đảng viên', xepChiBo(n, t, x, l));
    }
    g.addEventListener('input', ve); g.addEventListener('change', ve); ve();
    g.addEventListener('click', function (e) {
      var b = e.target.closest('[data-the]'); if (!b) return;
      [].forEach.call(g.querySelectorAll('[data-the]'), function (x) { x.setAttribute('aria-pressed', x === b); });
      [].forEach.call(g.querySelectorAll('[data-khung]'), function (x) { x.hidden = x.dataset.khung !== b.dataset.the; });
    });
  }
  function ganKiemTra(g) {
    var khoa = 'hdnv_kt_' + g.dataset.id, o = [].slice.call(g.querySelectorAll('input')), da = lay(khoa) || [];
    function dem() { [].forEach.call(g.querySelectorAll('section'), function (s) { var t = s.querySelectorAll('input').length, c = s.querySelectorAll('input:checked').length; s.querySelector('.kt-d').textContent = c === t ? 'Đã đủ' : c + '/' + t; }); }
    function ghi() { luu(khoa, o.filter(function (x) { return x.checked; }).map(function (x) { return x.value; })); dem(); }
    o.forEach(function (x) { x.checked = da.indexOf(x.value) >= 0; }); dem();
    g.addEventListener('change', ghi);
    g.addEventListener('click', function (e) { if (!e.target.closest('[data-cc="bo-dau"]')) return; o.forEach(function (x) { x.checked = false; }); ghi(); });
  }
  function ganChonMau(s) {
    var k = [].slice.call(s.closest('section').querySelectorAll('.kq-mau'));
    function ve() { k.forEach(function (x) { x.hidden = x.dataset.who !== s.value; }); }
    s.addEventListener('change', ve); ve();
  }
  function ganLocHD(o, boDau) {
    var ds = [].slice.call(o.closest('section').querySelectorAll('details')), dem = o.closest('section').querySelector('.hd-dem');
    o.addEventListener('input', function () {
      var tu = boDau(o.value).trim().split(/\s+/).filter(Boolean), c = 0;
      ds.forEach(function (d) { var k = boDau(d.textContent), co = tu.every(function (t) { return k.indexOf(t) >= 0; }); d.hidden = !co; if (co) c++; });
      dem.textContent = !tu.length ? '' : c ? c + ' câu phù hợp.' : 'Không có câu phù hợp. Thử từ ngắn hơn.';
    });
  }
  function gan(g, tienIch) {
    var a = g.querySelector('#cc-kpi'), b = g.querySelector('#cc-xl'), c = g.querySelector('.kt'), d = g.querySelector('[data-cc="chon-mau"]'), e = g.querySelector('#loc-hd');
    if (a) ganKPI(a); if (b) ganXepLoai(b); if (c) ganKiemTra(c); if (d) ganChonMau(d); if (e) ganLocHD(e, tienIch.boDau);
    [].forEach.call(g.querySelectorAll('.moc.dai li[data-d]'), function (l) { l.classList.add(tienIch.conNgay(l.dataset.d) < 0 ? 'qua' : 'toi'); });
  }
  window.CONG_CU = { tinhKPI: tinhKPI, xepCaNhan: xepCaNhan, xepChiBo: xepChiBo, KHUNG: KHUNG, TEN: TEN, gan: gan };
})();
