/* du_lieu_dau.js – nội dung ban đầu của trang "Hướng dẫn nghiệp vụ tổ chức xây dựng Đảng" (Đảng bộ xã Thạnh Quới).
   Dùng để: (1) nạp vào cơ sở dữ liệu lần đầu (Quản trị > Dữ liệu); (2) bản đọc dự phòng khi chưa kết nối được cơ sở dữ liệu.
   Nội dung tóm lược từ văn bản đã ban hành năm 2026 của Đảng ủy xã, Ban Xây dựng Đảng và Hướng dẫn số 02-HD/TW.
   KHÔNG đưa vào tệp này: thông tin cá nhân đảng viên, số điện thoại, tài khoản, mật khẩu, nội dung mật. */
window.DU_LIEU_DAU = {
  ban: '2026-12-30',
  nghiepvu: [
    {
      id: 'so-tay-dang-vien', stt: 1, trangThai: 'dang', nhom: 'Đảng viên',
      ten: 'Sử dụng Sổ tay đảng viên điện tử',
      tomTat: 'Chi bộ tổ chức sinh hoạt trên ứng dụng; đảng viên cài đặt, sử dụng và tự cập nhật thông tin của mình.',
      tuNgay: '2026-01-28',
      apDung: 'Đảng viên trong toàn Đảng bộ xã, trừ đảng viên được miễn công tác, miễn sinh hoạt đảng.',
      buoc: [
        { t: 'Phân quyền tài khoản quản trị', nd: 'Ban Xây dựng Đảng phân quyền tài khoản quản trị ứng dụng cho các chi bộ, đảng bộ trực thuộc. Cấp ủy viên được phân quyền, nhất là người đứng đầu cấp ủy, chịu trách nhiệm trực tiếp về việc triển khai tại đơn vị mình.', ai: ['bxdd', 'chibo', 'danguy'] },
        { t: 'Cài đặt và đăng nhập', nd: 'Đảng viên cài đặt ứng dụng, đăng nhập bằng tài khoản của mình. Chi bộ phân công cấp ủy viên hoặc đảng viên giúp người cao tuổi, sức khỏe yếu, người không có điều kiện sử dụng thiết bị số.', ai: ['dangvien', 'chibo'] },
        { t: 'Kiểm tra, cập nhật thông tin cá nhân', nd: 'Đảng viên đối chiếu thông tin trên ứng dụng với hồ sơ của mình, bổ sung mục còn thiếu, sửa mục chưa đúng và cập nhật khi có thay đổi.', ai: ['dangvien'] },
        { t: 'Tổ chức sinh hoạt chi bộ trên ứng dụng', nd: 'Thực hiện đủ quy trình cho mỗi kỳ sinh hoạt thường kỳ:\n- Đăng ký ngày sinh hoạt\n- Mời họp\n- Gửi tài liệu\n- Điểm danh\n- Tổ chức họp, kết luận\n- Gửi báo cáo về cấp ủy cấp trên', ai: ['chibo'], han: 'Hằng tháng' },
        { t: 'Báo thay đổi nơi sinh hoạt đảng', nd: 'Chi bộ thông tin kịp thời về Ban Xây dựng Đảng. Ban cập nhật trên phần mềm Cơ sở dữ liệu đảng viên để dữ liệu đồng bộ sang ứng dụng.', ai: ['chibo', 'bxdd'], han: 'Khi có thay đổi' }
      ],
      hoSo: [],
      moc: [
        { d: '2026-02-01', nd: 'Thống nhất sử dụng ứng dụng trong toàn Đảng bộ xã' },
        { d: '2026-06-10', nd: 'Hạn đạt 100% đảng viên cài đặt, sử dụng ứng dụng (trừ đảng viên miễn công tác, miễn sinh hoạt)' }
      ],
      luuY: [
        'Kết quả sử dụng ứng dụng là cơ sở đánh giá, xếp loại tổ chức đảng.',
        'Quản lý, sử dụng tài khoản quản trị an toàn, đúng thẩm quyền; không đưa tài liệu có nội dung mật lên ứng dụng.',
        'Tăng cường tài liệu điện tử, từng bước giảm tài liệu giấy trong sinh hoạt cấp ủy, sinh hoạt chi bộ.'
      ],
      hoiDap: [
        { h: 'Đảng viên được miễn sinh hoạt có phải cài đặt ứng dụng không?', d: 'Chỉ tiêu 100% đảng viên cài đặt, sử dụng không tính đảng viên được miễn công tác, miễn sinh hoạt đảng.' },
        { h: 'Đảng viên cao tuổi, không có điện thoại thông minh thì làm thế nào?', d: 'Chi bộ phân công cấp ủy viên hoặc đảng viên hỗ trợ kê khai, cập nhật thông tin trên ứng dụng.' }
      ],
      canCu: ['Công văn số 215-CV/TU ngày 26/01/2026 của Ban Thường vụ Thành ủy', 'Công văn số 1129-CV/BTCTU ngày 22/5/2026 của Ban Tổ chức Thành ủy']
    },
    {
      id: 'so-hoa-ho-so-dang-vien', stt: 4, trangThai: 'dang', nhom: 'Hồ sơ, dữ liệu',
      ten: 'Số hóa hồ sơ đảng viên',
      tomTat: 'Tám bước chuyển hồ sơ giấy thành hồ sơ điện tử, kiểm tra, ký số và cập nhật lên Cơ sở dữ liệu đảng viên 4.0.',
      tuNgay: '2026-07-13',
      apDung: 'Hồ sơ của đảng viên trong toàn Đảng bộ xã.',
      buoc: [
        { t: 'Xây dựng kế hoạch số hóa', nd: 'Ban Xây dựng Đảng chủ trì, xác định lộ trình, thứ tự ưu tiên và lịch làm việc với từng tổ chức đảng.', ai: ['bxdd'] },
        { t: 'Rà soát, phân loại hồ sơ', nd: 'Đảng ủy, chi bộ trực thuộc rà soát, kiểm kê, phân loại hồ sơ đảng viên thuộc phạm vi quản lý; lập danh mục hồ sơ cần số hóa.', ai: ['danguy', 'chibo'] },
        { t: 'Chuẩn bị hồ sơ', nd: 'Chỉnh lý, sắp xếp tài liệu theo mục lục hồ sơ đảng viên. Giao, nhận hồ sơ phải lập biên bản, bảo đảm đầy đủ, nguyên trạng.', ai: ['danguy', 'chibo'] },
        { t: 'Thực hiện số hóa', nd: 'Quét từ hồ sơ giấy gốc, đủ thành phần tài liệu, đủ số trang, đúng trình tự; không làm thay đổi nội dung. Số hóa nhóm tài liệu Phụ lục số 01 trước, Phụ lục số 02 sau.', ai: ['bxdd', 'danguy', 'chibo'] },
        { t: 'Kiểm tra chất lượng', nd: 'Đối chiếu bản số hóa với hồ sơ giấy gốc; xác nhận tính đầy đủ, chính xác. Tài liệu chưa đạt thì số hóa lại.', ai: ['bxdd', 'danguy', 'chibo'] },
        { t: 'Ký số xác nhận hồ sơ điện tử', nd: 'Ban Xây dựng Đảng ký số xác nhận hồ sơ đã đạt yêu cầu.', ai: ['bxdd'] },
        { t: 'Cập nhật vào Cơ sở dữ liệu đảng viên 4.0', nd: 'Gắn hồ sơ điện tử đúng với đảng viên và tổ chức đảng quản lý; mỗi đảng viên có một hồ sơ điện tử.', ai: ['bxdd'] },
        { t: 'Kiểm tra, đôn đốc', nd: 'Các cơ quan chuyên trách tham mưu, giúp việc Đảng ủy kiểm tra, đôn đốc tiến độ, chất lượng thực hiện.', ai: ['coquan'] }
      ],
      hoSo: [
        { t: 'Danh mục hồ sơ đảng viên đưa vào số hóa', gc: 'Đảng ủy, chi bộ trực thuộc lập' },
        { t: 'Biên bản giao, nhận và hoàn trả hồ sơ giấy', gc: 'Lập trước, trong và sau khi số hóa' },
        { t: 'Hồ sơ đảng viên đã chỉnh lý, có mục lục', gc: 'Tài liệu nhóm Phụ lục số 01 và số 02 kèm Kế hoạch số 91-KH/ĐU' }
      ],
      moc: [
        { d: '2026-07-15', nd: 'Hoàn thành số hóa hồ sơ các đồng chí Ủy viên Ban Chấp hành Đảng bộ xã' },
        { d: '2026-07-31', nd: 'Rà soát, đối chiếu thông tin theo mục lục hồ sơ đảng viên' },
        { d: '2026-08-31', nd: 'Số hóa tài liệu thuộc Phụ lục số 01' },
        { d: '2026-09-30', nd: 'Số hóa tài liệu thuộc Phụ lục số 02' }
      ],
      luuY: [
        'Chỉ quét, xử lý, cập nhật hồ sơ trên máy tính, thiết bị và mạng thuộc phạm vi quản lý của cơ quan, tổ chức đảng.',
        'Không gửi hồ sơ đảng viên qua thư điện tử, ứng dụng tin nhắn hoặc dịch vụ lưu trữ đám mây.',
        'Kiểm tra mã độc toàn bộ tệp trước khi tải lên hệ thống. Không dùng chung tài khoản, không chia sẻ mật khẩu.',
        'Phát hiện dấu hiệu lộ, mất dữ liệu: cô lập, giữ nguyên hiện trạng, không tự xóa dữ liệu và báo cáo ngay cấp có thẩm quyền.',
        'Hồ sơ có nội dung mật thực hiện theo quy định riêng về bảo vệ bí mật nhà nước.'
      ],
      hoiDap: [
        { h: 'Số hóa xong có hủy hồ sơ giấy không?', d: 'Không. Số hóa không thay đổi giá trị pháp lý, giá trị lưu trữ của hồ sơ giấy; hồ sơ giấy được hoàn trả đầy đủ, nguyên trạng và tiếp tục quản lý theo quy định.' },
        { h: 'Chi bộ cần cử ai phối hợp?', d: 'Mỗi tổ chức đảng cử 02 đồng chí; đối với chi bộ ấp là bí thư hoặc phó bí thư và 01 chi ủy viên.' }
      ],
      canCu: ['Kế hoạch số 113-KH/TU ngày 09/7/2026 của Ban Thường vụ Thành ủy', 'Hướng dẫn số 10-HD/BTCTU ngày 10/7/2026 của Ban Tổ chức Thành ủy', 'Công văn số 2660-CV/VPTU ngày 04/9/2026 của Văn phòng Thành ủy']
    },
    {
      id: 'lam-sach-du-lieu', stt: 5, trangThai: 'dang', nhom: 'Hồ sơ, dữ liệu',
      ten: 'Rà soát, làm sạch dữ liệu tổ chức đảng, đảng viên',
      tomTat: 'Đảng viên tự khai trên Sổ tay, chi bộ đối chiếu, xác nhận, Đảng ủy thẩm định và phê duyệt để dữ liệu đúng, đủ, sạch, sống.',
      tuNgay: '2026-09-24',
      apDung: 'Các tổ chức đảng trực thuộc và đảng viên. Chi bộ Quân sự, Đảng ủy Công an xã thực hiện theo kế hoạch của cấp trên trong ngành.',
      buoc: [
        { t: 'Rà soát dữ liệu tổ chức đảng', nd: 'Kiểm tra tên gọi, loại hình, phân loại, mã định danh, quan hệ trực thuộc trên phần mềm Cơ sở dữ liệu đảng viên, phù hợp mô hình tổ chức theo Quy định số 208-QĐ/TW.', ai: ['bxdd', 'danguy'] },
        { t: 'Phân nhóm đảng viên', nd: 'Cấp ủy nơi quản lý hồ sơ rà soát, phân nhóm đối tượng trên phần mềm trước khi chuẩn hóa, làm cơ sở xác định nội dung cần khai.', ai: ['bxdd', 'danguy'] },
        { t: 'Đảng viên khai, bổ sung thông tin', nd: 'Khai trên Ứng dụng Sổ tay đảng viên điện tử theo các trường thông tin đã mở. Đảng viên chịu trách nhiệm về tính trung thực, chính xác của nội dung đã khai.', ai: ['dangvien'] },
        { t: 'Chi bộ đối chiếu, xác nhận', nd: 'Kiểm tra thông tin với hồ sơ đảng viên, phiếu đảng viên và tài liệu liên quan; xác nhận trên ứng dụng để gửi lên Đảng ủy xã. Không tự điều chỉnh dữ liệu khi chưa đủ căn cứ.', ai: ['chibo'] },
        { t: 'Thẩm định, phê duyệt', nd: 'Đảng ủy xã thẩm định thông tin trước khi phê duyệt, cập nhật vào phần mềm Cơ sở dữ liệu đảng viên.', ai: ['bxdd', 'danguy'] },
        { t: 'Đối soát, xử lý dữ liệu lỗi', nd: 'Tìm và xử lý dữ liệu thiếu, sai, trùng, không thống nhất. Trường hợp chưa đủ căn cứ thì lập danh sách theo dõi, đề nghị hướng dẫn.', ai: ['bxdd', 'chibo', 'danguy'] },
        { t: 'Báo cáo kết quả', nd: 'Báo cáo kết quả, nội dung chưa hoàn thành và nguyên nhân về Ban Xây dựng Đảng để tổng hợp.', ai: ['chibo', 'danguy'] }
      ],
      hoSo: [
        { t: 'Danh sách trường hợp vướng mắc, thiếu thông tin', gc: 'Chi bộ lập để theo dõi, đề nghị hướng dẫn' },
        { t: 'Báo cáo kết quả rà soát', gc: 'Gửi Ban Xây dựng Đảng' }
      ],
      moc: [
        { d: '2026-11-15', nd: 'Xử lý xong các trường hợp còn thiếu hoặc chưa thống nhất' },
        { d: '2026-11-20', nd: 'Tối thiểu 98% dữ liệu tổ chức đảng, đảng viên được làm sạch, chuẩn hóa' }
      ],
      luuY: [
        'Đảng viên mới kết nạp, chưa có dữ liệu: cấp ủy nơi quản lý hồ sơ khai lần đầu trên phần mềm Cơ sở dữ liệu đảng viên.',
        'Bí thư chi bộ, đảng bộ trực tiếp chỉ đạo và chịu trách nhiệm về tiến độ, chất lượng dữ liệu của đơn vị.',
        'Quản lý chặt tài khoản; không cung cấp, sử dụng dữ liệu đảng viên sai mục đích, không đúng thẩm quyền.'
      ],
      hoiDap: [
        { h: 'Đảng viên thấy thông tin của mình bị sai thì sửa ở đâu?', d: 'Sửa trên Ứng dụng Sổ tay đảng viên điện tử nếu trường thông tin đó đã mở. Trường chưa mở thì báo chi bộ để đối chiếu hồ sơ và đề nghị Ban Xây dựng Đảng xử lý.' },
        { h: 'Sau tháng 11/2026 có còn phải cập nhật không?', d: 'Có. Dữ liệu phải "sống": đảng viên cập nhật khi có thay đổi, chi bộ kiểm tra, xác nhận thường xuyên.' }
      ],
      canCu: ['Quy định số 208-QĐ/TW ngày 26/7/2026 của Ban Chấp hành Trung ương', 'Kế hoạch số 150-KH/TU ngày 16/9/2026 của Ban Thường vụ Thành ủy', 'Công văn số 870-CV/TU ngày 20/10/2026 của Ban Thường vụ Thành ủy']
    },
    {
      id: 'ket-nap-dang-vien', stt: 2, trangThai: 'dang', nhom: 'Đảng viên',
      ten: 'Kết nạp đảng viên và công nhận chính thức',
      tomTat: 'Từ tạo nguồn, học lớp nhận thức về Đảng đến lễ kết nạp, theo dõi đảng viên dự bị và xét công nhận chính thức.',
      tuNgay: '2026-01-30',
      apDung: 'Chi bộ, đảng bộ trực thuộc; quần chúng ưu tú được giới thiệu; đảng viên dự bị.',
      buoc: [
        { t: 'Tạo nguồn, phân công người giúp đỡ', nd: 'Chi bộ rà soát quần chúng ưu tú tại cơ quan, đơn vị, địa bàn ấp; giao nhiệm vụ phù hợp để rèn luyện và phân công đảng viên chính thức theo dõi, giúp đỡ.', ai: ['chibo', 'danguy'] },
        { t: 'Học lớp bồi dưỡng nhận thức về Đảng', nd: 'Người vào Đảng phải học và có giấy chứng nhận theo mẫu của Ban Tổ chức Trung ương.', ai: ['quanchung', 'chibo'] },
        { t: 'Viết đơn, khai lý lịch', nd: 'Tự làm đơn xin vào Đảng, trình bày nhận thức về mục đích, lý tưởng của Đảng và động cơ xin vào Đảng. Khai lý lịch đầy đủ, rõ ràng, trung thực và chịu trách nhiệm về nội dung đã khai; báo cáo chi bộ những vấn đề chưa rõ, không nhớ chính xác.', ai: ['quanchung'] },
        { t: 'Thẩm tra lý lịch', nd: 'Thẩm tra đối với người vào Đảng và người thân theo quy định; nội dung nào chưa rõ thì thẩm tra nội dung đó. Nơi được yêu cầu xác nhận trả lời không quá 30 ngày làm việc (ở trong nước), 90 ngày làm việc (ở ngoài nước) kể từ khi nhận được công văn.', ai: ['chibo', 'danguy', 'bxdd'], han: '30 ngày làm việc' },
        { t: 'Lấy ý kiến nhận xét', nd: 'Chi ủy lấy ý kiến đoàn thể chính trị - xã hội mà người vào Đảng là thành viên (nếu có) và chi ủy hoặc chi bộ nơi cư trú; tổng hợp thành văn bản báo cáo chi bộ.', ai: ['chibo'] },
        { t: 'Chi bộ xét, ra nghị quyết', nd: 'Chi bộ xem xét đơn, lý lịch, văn bản giới thiệu, nghị quyết giới thiệu của đoàn thể và bản tổng hợp ý kiến nhận xét. Được từ hai phần ba số đảng viên chính thức trở lên đồng ý thì ra nghị quyết đề nghị cấp ủy cấp trên xem xét.', ai: ['chibo'] },
        { t: 'Cấp ủy có thẩm quyền quyết định', nd: 'Đảng ủy trực thuộc cơ sở họp xét: cần ít nhất hai phần ba tổng số đảng ủy viên đồng ý. Nơi không có đảng ủy trực thuộc cơ sở, ban thường vụ cấp ủy họp xét: cần trên một nửa số thành viên đồng ý.', ai: ['danguy', 'bxdd'] },
        { t: 'Tổ chức lễ kết nạp', nd: 'Tổ chức trang nghiêm, kết nạp từng người một. Chương trình:\n- Chào cờ (hát Quốc ca, Quốc tế ca)\n- Tuyên bố lý do, giới thiệu đại biểu\n- Đọc quyết định kết nạp\n- Đảng viên mới đọc lời tuyên thệ\n- Nói rõ nhiệm vụ, quyền hạn đảng viên, phân công đảng viên chính thức giúp đỡ\n- Cấp ủy cấp trên phát biểu (nếu có)\n- Bế mạc (hát Quốc ca, Quốc tế ca)', ai: ['chibo'] },
        { t: 'Theo dõi, giúp đỡ đảng viên dự bị', nd: 'Đảng viên dự bị học lớp bồi dưỡng đảng viên mới và có giấy chứng nhận. Đảng viên được phân công tiếp tục theo dõi, giúp đỡ.', ai: ['dangvien', 'chibo'], han: '12 tháng dự bị' },
        { t: 'Xét công nhận chính thức', nd: 'Sau 12 tháng kể từ ngày chi bộ kết nạp, đảng viên dự bị viết bản tự kiểm điểm. Chi bộ xét, cấp ủy có thẩm quyền quyết định như khi kết nạp; công bố quyết định trong kỳ sinh hoạt chi bộ gần nhất.', ai: ['dangvien', 'chibo', 'danguy'] }
      ],
      hoSo: [
        { t: 'Giấy chứng nhận học lớp bồi dưỡng nhận thức về Đảng', gc: 'Hồ sơ kết nạp' },
        { t: 'Đơn xin vào Đảng', gc: 'Hồ sơ kết nạp' },
        { t: 'Lý lịch của người vào Đảng đã thẩm tra, chứng nhận', gc: 'Hồ sơ kết nạp' },
        { t: 'Văn bản giới thiệu của đảng viên chính thức', gc: 'Hồ sơ kết nạp' },
        { t: 'Nghị quyết giới thiệu của Đoàn Thanh niên hoặc công đoàn cơ sở (nếu có)', gc: 'Hồ sơ kết nạp' },
        { t: 'Bản tổng hợp ý kiến nhận xét nơi sinh hoạt và nơi cư trú', gc: 'Hồ sơ kết nạp' },
        { t: 'Nghị quyết của chi bộ', gc: 'Hồ sơ kết nạp; hồ sơ công nhận chính thức' },
        { t: 'Giấy chứng nhận học lớp bồi dưỡng đảng viên mới', gc: 'Hồ sơ công nhận chính thức' },
        { t: 'Bản tự kiểm điểm của đảng viên dự bị', gc: 'Hồ sơ công nhận chính thức' },
        { t: 'Bản nhận xét của đảng viên được phân công giúp đỡ', gc: 'Hồ sơ công nhận chính thức' },
        { t: 'Bản tổng hợp nhận xét của đoàn thể nơi làm việc và chi ủy nơi cư trú', gc: 'Hồ sơ công nhận chính thức' }
      ],
      moc: [
        { d: '2026-11-10', nd: 'Hạn phấn đấu hoàn thành chỉ tiêu kết nạp đảng viên năm 2026 đối với chi bộ chưa đạt' }
      ],
      luuY: [
        'Không chạy theo số lượng, không hạ thấp tiêu chuẩn; kiên quyết không kết nạp người không đủ tiêu chuẩn chính trị, động cơ không đúng đắn.',
        'Biểu quyết bằng phiếu kín hoặc thẻ đảng viên do hội nghị quyết định. Không đủ tỷ lệ thì phải báo cáo đầy đủ kết quả biểu quyết lên cấp ủy có thẩm quyền.',
        'Tuổi đảng tính từ ngày cấp có thẩm quyền ký quyết định kết nạp.',
        'Kết quả kết nạp đảng viên là một tiêu chí đánh giá, xếp loại tổ chức đảng hằng năm.'
      ],
      hoiDap: [
        { h: 'Khi nào không phải thẩm tra lý lịch?', d: 'Khi cha, mẹ đẻ, người trực tiếp nuôi dưỡng, anh, chị, em ruột hoặc con đẻ của người vào Đảng đang là đảng viên, trong lý lịch của người đó đã khai đầy đủ, rõ ràng, trung thực và có xác nhận của cấp ủy quản lý hồ sơ đảng viên.' },
        { h: 'Người trên 60 tuổi có được xem xét kết nạp không?', d: 'Chỉ xem xét khi đủ điều kiện: có sức khỏe và uy tín; đang công tác, cư trú ở cơ sở chưa có tổ chức đảng, chưa có đảng viên hoặc do yêu cầu đặc biệt; được ban thường vụ cấp ủy trực thuộc Trung ương đồng ý bằng văn bản trước khi ra quyết định.' }
      ],
      canCu: ['Quy định số 208-QĐ/TW ngày 26/7/2026 của Ban Chấp hành Trung ương', 'Hướng dẫn số 02-HD/TW ngày 07/8/2026 (Mục 3, 4, 5)', 'Nghị quyết số 10-NQ/TU ngày 03/3/2026 của Thành ủy', 'Công văn số 816-CV/TU ngày 25/9/2026 của Ban Thường vụ Thành ủy']
    },
    {
      id: 'huy-hieu-dang', stt: 3, trangThai: 'dang', nhom: 'Đảng viên',
      ten: 'Đề nghị tặng, truy tặng Huy hiệu Đảng',
      tomTat: 'Rà soát tuổi đảng, lập hồ sơ theo từng đợt trao tặng 03/02, 19/5, 02/9, 07/11 và các trường hợp xét sớm.',
      tuNgay: '2026-06-09',
      apDung: 'Đảng viên đủ 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95 năm tuổi đảng.',
      buoc: [
        { t: 'Rà soát đảng viên đủ điều kiện', nd: 'Chi bộ đối chiếu ngày vào Đảng, tuổi đảng của từng đảng viên với đợt trao tặng gần nhất. Lưu ý trường hợp bệnh nặng, từ trần để đề nghị xét sớm.', ai: ['chibo', 'danguy'] },
        { t: 'Đảng viên viết tờ khai', nd: 'Kê khai tờ khai đề nghị tặng Huy hiệu Đảng; kèm bản sao thẻ đảng viên.', ai: ['dangvien'] },
        { t: 'Chi bộ, đảng bộ xét', nd: 'Họp xét, ra nghị quyết đề nghị tặng, truy tặng kèm danh sách đảng viên.', ai: ['chibo', 'danguy'] },
        { t: 'Gửi hồ sơ về Ban Xây dựng Đảng', nd: 'Gửi đủ thành phần hồ sơ đúng thời hạn của từng đợt. Ban tổng hợp, tham mưu Đảng ủy xã đề nghị Ban Thường vụ Thành ủy.', ai: ['chibo', 'danguy', 'bxdd'], han: 'Theo thông báo từng đợt' },
        { t: 'Tổ chức trao tặng', nd: 'Trao tặng kịp thời tại tổ chức cơ sở đảng vào dịp kỷ niệm các ngày lễ lớn.', ai: ['danguy', 'chibo', 'bxdd'] }
      ],
      hoSo: [
        { t: 'Tờ trình đề nghị tặng Huy hiệu Đảng', gc: 'Cấp ủy lập' },
        { t: 'Tờ khai đề nghị tặng Huy hiệu Đảng', gc: 'Đảng viên kê khai' },
        { t: 'Trích nghị quyết xét đề nghị, kèm danh sách đảng viên', gc: 'Chi bộ, đảng bộ' },
        { t: 'Bản sao thẻ đảng viên', gc: '' },
        { t: 'Phiếu đảng viên (bản gốc)', gc: 'Nhận tại Ban Xây dựng Đảng' },
        { t: 'Quyết định tính tuổi đảng hoặc quyết định tặng Huy hiệu Đảng loại trước đó', gc: 'Đối với đảng viên kết nạp 02 lần' }
      ],
      moc: [
        { d: '2026-06-16', nd: 'Hạn gửi hồ sơ đợt 02/9/2026' },
        { d: '2026-09-24', nd: 'Hạn gửi hồ sơ đợt 07/11/2026' },
        { d: '2027-02-03', nd: 'Đợt trao tặng 03/02/2027 (thời hạn gửi hồ sơ theo thông báo của Ban Xây dựng Đảng)' }
      ],
      luuY: [
        'Đảng viên bệnh nặng được xét sớm: Huy hiệu 30 đến 65 năm không quá 12 tháng, Huy hiệu 70 đến 95 năm không quá 24 tháng so với thời gian quy định.',
        'Đảng viên từ trần được xét truy tặng sớm không quá 12 tháng so với thời gian quy định.',
        'Không tặng, truy tặng Huy hiệu 35 năm đối với đảng viên đã nhận hoặc đang đề nghị Huy hiệu 40 năm tuổi Đảng.'
      ],
      hoiDap: [
        { h: 'Đủ cả tiêu chuẩn Huy hiệu 35 năm và 40 năm tại đợt 07/11/2026 thì xét thế nào?', d: 'Xét tặng Huy hiệu 35 năm tại đợt 07/11/2026, sau đó xét tặng Huy hiệu 40 năm tại đợt 03/02/2027.' },
        { h: 'Đảng viên làm mất Huy hiệu Đảng có được cấp lại không?', d: 'Có lý do chính đáng thì được xét cấp lại. Chi bộ báo cáo, đề nghị cấp ủy cấp trên.' }
      ],
      canCu: ['Quy định số 208-QĐ/TW ngày 26/7/2026 của Ban Chấp hành Trung ương', 'Hướng dẫn số 02-HD/TW ngày 07/8/2026 (Mục 19)']
    },
    {
      id: 'sinh-hoat-chi-bo', stt: 8, trangThai: 'dang', nhom: 'Tổ chức đảng',
      ten: 'Sinh hoạt chi bộ và dự sinh hoạt chi bộ',
      tomTat: 'Chuẩn bị nội dung, điều hành, ra nghị quyết, báo cáo sau sinh hoạt; trách nhiệm của Đảng ủy viên được phân công dự.',
      tuNgay: '2026-08-14',
      apDung: 'Các chi bộ trực thuộc, nhất là chi bộ ấp; các đồng chí Ủy viên Ban Chấp hành Đảng bộ xã được phân công dự sinh hoạt.',
      buoc: [
        { t: 'Đăng ký lịch sinh hoạt', nd: 'Chi bộ đăng ký lịch định kỳ với Ban Xây dựng Đảng và Văn phòng Đảng ủy; báo kịp thời khi thay đổi thời gian, địa điểm.', ai: ['chibo'] },
        { t: 'Chuẩn bị nội dung', nd: 'Chi ủy chuẩn bị chương trình, dự thảo nội dung hoặc dự thảo nghị quyết; khai thác Bản tin Sinh hoạt chi bộ hằng tháng, tài liệu do Ban Xây dựng Đảng cung cấp. Chọn vấn đề thiết thực, sát địa bàn.', ai: ['chibo', 'bxdd'] },
        { t: 'Tổ chức sinh hoạt', nd: 'Thực hiện đủ nội dung, trình tự; phát huy dân chủ, tự phê bình và phê bình; dành thời gian cho đảng viên thảo luận. Không thay sinh hoạt chi bộ bằng họp chuyên môn.', ai: ['chibo', 'dangvien'], han: 'Hằng tháng' },
        { t: 'Sinh hoạt chuyên đề', nd: 'Tối thiểu mỗi quý một lần, thiết thực, ngắn gọn, sát nhiệm vụ của ấp, cơ quan, đơn vị.', ai: ['chibo'], han: 'Mỗi quý một lần' },
        { t: 'Ra nghị quyết, phân công thực hiện', nd: 'Nghị quyết nêu rõ việc, người thực hiện, thời hạn. Ghi biên bản đầy đủ và kiểm tra kết quả ở kỳ sau.', ai: ['chibo'] },
        { t: 'Báo cáo sau khi dự sinh hoạt', nd: 'Đảng ủy viên được phân công dự báo cáo Ban Thường vụ Đảng ủy (qua Ban Xây dựng Đảng) theo mẫu; vấn đề cấp thiết, phức tạp báo cáo ngay.', ai: ['duv'], han: 'Chậm nhất 03 ngày sau ngày sinh hoạt' },
        { t: 'Tổng hợp, xử lý kiến nghị', nd: 'Kiến nghị được phân loại theo thẩm quyền, chuyển cơ quan có trách nhiệm giải quyết, theo dõi và thông tin kết quả đến chi bộ.', ai: ['bxdd', 'vpdu'] }
      ],
      hoSo: [
        { t: 'Sổ nghị quyết, biên bản sinh hoạt chi bộ', gc: 'Ghi đủ số có mặt, vắng, ý kiến thảo luận, kết luận' },
        { t: 'Danh sách đảng viên, bảng phân công nhiệm vụ', gc: 'Rà soát định kỳ' },
        { t: 'Tài liệu sinh hoạt chuyên đề', gc: '' },
        { t: 'Báo cáo tình hình sinh hoạt chi bộ của Đảng ủy viên dự', gc: 'Theo mẫu kèm Kế hoạch số 109-KH/ĐU' }
      ],
      moc: [
        { d: '2026-10-09', nd: 'Chi bộ ấp báo cáo kết quả tự rà soát, khắc phục sau khi thành lập, kiện toàn' }
      ],
      luuY: [
        'Không thay đổi bất hợp lý thời gian, nội dung, thành phần sinh hoạt vì có cán bộ cấp trên đến dự; không tổ chức đón tiếp phô trương, hình thức.',
        'Bí thư chi bộ báo cáo trung thực tình hình, không che giấu khuyết điểm.',
        'Nội dung thường xuyên gồm tự phê bình và phê bình, học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh.'
      ],
      hoiDap: [
        { h: 'Khi có đồng chí Thành ủy viên đến dự, chi bộ chuẩn bị gì?', d: 'Chương trình sinh hoạt; dự thảo nội dung hoặc nghị quyết; báo cáo khái quát tình hình chi bộ, đảng viên; tình hình thực hiện nhiệm vụ tại địa bàn; khó khăn, vướng mắc và tổng hợp ý kiến, kiến nghị. Văn phòng Đảng ủy chủ trì phối hợp với chi bộ.' }
      ],
      canCu: ['Chỉ thị số 50-CT/TW ngày 23/7/2025 của Ban Bí thư', 'Hướng dẫn số 42-HD/BTCTW ngày 28/10/2025 của Ban Tổ chức Trung ương', 'Quy định số 896-QĐ/TU ngày 24/7/2026 của Ban Thường vụ Thành ủy']
    },
    {
      id: 'danh-gia-hang-quy', stt: 9, trangThai: 'dang', nhom: 'Đánh giá, xếp loại',
      ten: 'Đánh giá, xếp loại cán bộ lãnh đạo, quản lý hằng quý',
      tomTat: 'Đăng ký sản phẩm đầu quý, tự chấm điểm cuối quý, thẩm định và quyết định mức xếp loại theo 06 trục kết quả.',
      tuNgay: '2026-03-16',
      apDung: 'Cán bộ lãnh đạo, quản lý trong hệ thống chính trị xã.',
      buoc: [
        { t: 'Xác định nhiệm vụ, sản phẩm của quý', nd: 'Tập thể lập chương trình công tác quý (Mẫu 1). Cá nhân đăng ký mục tiêu, nhiệm vụ, sản phẩm cần đạt (Mẫu 3).', ai: ['coquan', 'canbo'], han: 'Trước ngày 12 của tháng đầu quý' },
        { t: 'Cá nhân tự chấm điểm', nd: 'Tự nhận xét, tính điểm KPI (Mẫu 4), tự chấm theo tiêu chí và đề xuất mức xếp loại (Mẫu 5).', ai: ['canbo'], han: 'Cuối mỗi quý' },
        { t: 'Nhận xét, thẩm định, đề xuất', nd: 'Cơ quan, đơn vị gửi kết quả của tập thể (Mẫu 2) và hồ sơ đề xuất (Mẫu 4, 5, 6, 7, 8). Ban Xây dựng Đảng tổng hợp, thẩm định theo tiến độ, chất lượng sản phẩm, mức độ khó và phạm vi tác động.', ai: ['coquan', 'bxdd'], han: 'Mẫu 2 trước ngày 14, hồ sơ đề xuất trước ngày 16 của tháng cuối quý' },
        { t: 'Quyết định mức xếp loại', nd: 'Cấp có thẩm quyền quản lý cán bộ quyết định theo 04 mức: Hoàn thành xuất sắc nhiệm vụ, Hoàn thành tốt nhiệm vụ, Hoàn thành nhiệm vụ, Không hoàn thành nhiệm vụ.', ai: ['bxdd'] },
        { t: 'Thông báo, lưu trữ', nd: 'Thông báo công khai kết quả; lưu hồ sơ làm căn cứ xếp loại cuối năm và công tác cán bộ.', ai: ['bxdd', 'coquan'] }
      ],
      hoSo: [
        { t: 'Mẫu 1', gc: 'Chương trình, kế hoạch công tác quý của tập thể' },
        { t: 'Mẫu 2', gc: 'Kết quả thực hiện nhiệm vụ quý của tập thể' },
        { t: 'Mẫu 3', gc: 'Danh mục sản phẩm, công việc của cá nhân' },
        { t: 'Mẫu 4', gc: 'Kết quả thực hiện nhiệm vụ, tính điểm KPI của cá nhân' },
        { t: 'Mẫu 5', gc: 'Bản tự đánh giá, xếp loại của cá nhân' },
        { t: 'Mẫu 6', gc: 'Tổng hợp, đề xuất mức xếp loại' },
        { t: 'Mẫu 7, Mẫu 8', gc: 'Báo cáo kết quả đánh giá cán bộ hằng quý' }
      ],
      moc: [
        { d: '2027-01-12', nd: 'Gửi chương trình công tác và danh mục sản phẩm quý I/2027 (trước ngày 12)' }
      ],
      luuY: [
        'Sáu trục kết quả: kinh tế - xã hội và nhiệm vụ chính trị; thể chế, phân cấp, phân quyền gắn với kiểm tra, giám sát; khoa học, công nghệ, đổi mới sáng tạo, chuyển đổi số; xây dựng Đảng và hệ thống chính trị; văn hóa, con người, an sinh xã hội; quốc phòng, an ninh, đối ngoại.',
        'Hoàn thành dưới 100% nhiệm vụ được giao trong quý thì xếp loại "Không hoàn thành nhiệm vụ", trừ lý do khách quan, bất khả kháng được cấp có thẩm quyền xác nhận.',
        'Có 01 quý "Không hoàn thành nhiệm vụ" thì không xếp loại "Hoàn thành xuất sắc nhiệm vụ" cả năm; từ 02 quý liên tiếp trở lên thì xem xét thay thế.',
        'Quý IV/2026 không xếp loại riêng, kết hợp vào xếp loại cuối năm nhưng vẫn gửi hồ sơ kết quả thực hiện nhiệm vụ.'
      ],
      hoiDap: [
        { h: 'Trường hợp nào chưa đánh giá trong quý?', d: 'Đi đào tạo tập trung, nghỉ ốm hoặc nghỉ thai sản từ 02 tháng trở lên trong quý; lần đầu bổ nhiệm lãnh đạo, quản lý dưới 01 tháng; đang trong thời gian kiểm tra dấu hiệu vi phạm. Kết quả phần thời gian còn lại xem xét sang quý sau.' }
      ],
      canCu: ['Hướng dẫn số 02-HD/BTCTW ngày 22/5/2026 của Ban Tổ chức Trung ương', 'Kế hoạch số 96-KH/TU ngày 06/6/2026 của Ban Thường vụ Thành ủy', 'Hướng dẫn số 07-HD/BTCTU ngày 09/6/2026 của Ban Tổ chức Thành ủy', 'Quy định số 61-QĐ/ĐU ngày 05/11/2025 của Ban Thường vụ Đảng ủy xã']
    },
    {
      id: 'kiem-diem-cuoi-nam', stt: 10, trangThai: 'dang', nhom: 'Đánh giá, xếp loại',
      ten: 'Kiểm điểm, đánh giá, xếp loại chất lượng cuối năm',
      tomTat: 'Đối tượng, trình tự, biểu mẫu theo từng nhóm đảng viên, tập thể và điều kiện của từng mức xếp loại năm 2026.',
      tuNgay: '2026-11-10',
      apDung: 'Tổ chức đảng, đảng viên; tập thể, cá nhân cán bộ lãnh đạo, quản lý; công chức, viên chức.',
      buoc: [
        { t: 'Chuẩn bị, gửi dự thảo báo cáo', nd: 'Xác định đối tượng, nơi kiểm điểm, thời gian. Gửi dự thảo báo cáo kiểm điểm đến thành viên dự hội nghị trước ít nhất 03 ngày làm việc.', ai: ['chibo', 'danguy', 'coquan'], han: '03 ngày làm việc trước hội nghị' },
        { t: 'Viết bản kiểm điểm cá nhân', nd: 'Chọn đúng mẫu theo nhóm:\n- Giữ chức vụ lãnh đạo, quản lý: Mẫu 02A, 6A, 7\n- Cán bộ, công chức, viên chức, người lao động không giữ chức vụ: Mẫu 02B, 6B, 7\n- Không làm việc trong hệ thống chính trị: Mẫu 02C, 6C\n- Công chức, viên chức chưa là đảng viên: Mẫu 2D, 7', ai: ['dangvien', 'canbo'] },
        { t: 'Hội nghị kiểm điểm', nd: 'Tập thể trước, cá nhân sau; người đứng đầu trước, cấp phó và thành viên sau. Cán bộ lãnh đạo, quản lý kiểm điểm ở chi bộ trước, ở tập thể lãnh đạo, quản lý sau.', ai: ['chibo', 'danguy', 'coquan'] },
        { t: 'Đánh giá, đề xuất mức xếp loại', nd: 'Công chức, viên chức trước, đảng viên sau; đảng viên trước, tổ chức đảng sau. Chi bộ thảo luận mức xếp loại do chi ủy đề xuất, bỏ phiếu và báo cáo kết quả.', ai: ['chibo', 'coquan'] },
        { t: 'Gửi hồ sơ về Đảng ủy xã', nd: 'Gồm 01 bộ bản giấy đủ chữ ký, đóng dấu và hồ sơ điện tử (bản PDF đã ký, đóng dấu và tệp Excel các biểu mẫu), kèm hồ sơ kết quả nhiệm vụ quý IV.', ai: ['chibo', 'danguy', 'coquan'], han: 'Trong ngày 28/11/2026' },
        { t: 'Thẩm định, quyết định', nd: 'Ban Xây dựng Đảng thẩm định, tham mưu; cấp có thẩm quyền quyết định mức xếp loại, thông báo, công khai kết quả.', ai: ['bxdd'] },
        { t: 'Khắc phục sau kiểm điểm', nd: 'Mỗi tập thể, cá nhân lập kế hoạch khắc phục hạn chế, khuyết điểm: rõ nội dung, biện pháp, người phụ trách, thời hạn.', ai: ['chibo', 'danguy', 'coquan', 'dangvien'] }
      ],
      hoSo: [
        { t: 'Mẫu 01', gc: 'Báo cáo kiểm điểm, tự đánh giá, xếp loại của tập thể' },
        { t: 'Mẫu 7', gc: 'Thống kê kết quả thực hiện nhiệm vụ' },
        { t: 'Mẫu 5A', gc: 'Phiếu đánh giá chất lượng tổ chức đảng' },
        { t: 'Mẫu 5B', gc: 'Phiếu đánh giá tổ chức, cơ quan, đơn vị' },
        { t: 'Mẫu 5C', gc: 'Phiếu đánh giá cấp ủy, tập thể lãnh đạo, quản lý' },
        { t: 'Mẫu 02A, 02B, 02C, 2D', gc: 'Bản kiểm điểm cá nhân theo từng đối tượng' },
        { t: 'Mẫu 6A, 6B, 6C', gc: 'Phiếu đánh giá cá nhân tương ứng' },
        { t: 'Biên bản hội nghị kiểm điểm, biên bản kiểm phiếu', gc: 'Kèm danh sách đề xuất mức xếp loại đảng viên' },
        { t: 'Kế hoạch khắc phục hạn chế, khuyết điểm', gc: '' }
      ],
      moc: [
        { d: '2026-11-27', nd: 'Hoàn thành kiểm điểm ở các chi bộ, đảng bộ, cơ quan, đơn vị' },
        { d: '2026-11-28', nd: 'Gửi hồ sơ về Đảng ủy xã (qua Ban Xây dựng Đảng)' },
        { d: '2027-01-05', nd: 'Hạn gửi hồ sơ bổ sung của đơn vị có tính chất đặc thù, chưa tổng kết vào dịp cuối năm' }
      ],
      luuY: [
        'Mẫu 01, 02A, 02B, 02C dùng mẫu mới kèm Công văn số 961-CV/TU.',
        'Mức xếp loại theo thang 100: từ 90 điểm là Hoàn thành xuất sắc nhiệm vụ; 70 đến dưới 90 là Hoàn thành tốt nhiệm vụ; 50 đến dưới 70 là Hoàn thành nhiệm vụ; dưới 50 là Không hoàn thành nhiệm vụ. Ngoài điểm số còn phải đáp ứng điều kiện của từng mức.',
        'Số được xếp loại xuất sắc không vượt 20% số được xếp loại "Hoàn thành tốt nhiệm vụ"; trường hợp đặc biệt do cấp có thẩm quyền quyết định, tối đa 25%.',
        'Mức xếp loại của người đứng đầu không cao hơn mức xếp loại của tập thể do mình đứng đầu.'
      ],
      hoiDap: [
        { h: 'Đảng viên nào không thực hiện kiểm điểm?', d: 'Đảng viên được miễn công tác và sinh hoạt đảng; đảng viên bị đình chỉ sinh hoạt đảng; đảng viên mới kết nạp chưa đủ 06 tháng.' },
        { h: 'Đảng viên sinh hoạt tạm thời kiểm điểm ở đâu?', d: 'Kiểm điểm, xếp loại ở nơi sinh hoạt chính thức, có nhận xét của chi bộ nơi sinh hoạt tạm thời.' }
      ],
      canCu: ['Kế hoạch số 178-KH/TU ngày 06/11/2026 của Ban Thường vụ Thành ủy', 'Công văn số 961-CV/TU ngày 18/11/2026 của Ban Thường vụ Thành ủy', 'Quy định số 61-QĐ/ĐU ngày 05/11/2025 của Ban Thường vụ Đảng ủy xã']
    },
    {
      id: 'quan-ly-ho-so-can-bo', stt: 6, trangThai: 'dang', nhom: 'Hồ sơ, dữ liệu',
      ten: 'Lập và quản lý hồ sơ cán bộ',
      tomTat: 'Kê khai lý lịch theo mẫu mới của Trung ương, thẩm tra, xác nhận, sắp xếp, bảo quản và bổ sung hồ sơ hằng năm.',
      tuNgay: '2026-09-23',
      apDung: 'Cán bộ, công chức, viên chức, người làm việc trong hệ thống chính trị xã.',
      buoc: [
        { t: 'Rà soát thành phần hồ sơ', nd: 'Đối chiếu từng hồ sơ với các loại tài liệu tại Khoản 1 đến Khoản 11, Điều 4 Quy định số 211-QĐ/TW; lập Mục lục tài liệu (Mẫu ML-TW/2026).', ai: ['coquan', 'bxdd'] },
        { t: 'Kê khai lý lịch theo mẫu mới', nd: 'Kê khai Quyển lý lịch cán bộ (Mẫu LLCB-2a/TW-2026) và Sơ yếu lý lịch (Mẫu SYLL-2c/TW-2026):\n- Đánh máy, khai trung thực, đầy đủ\n- Không bỏ trống mục; mục nào không có thì ghi chữ "không"\n- Ảnh màu 4x6 cm, nền xanh hoặc trắng, chụp trong 12 tháng', ai: ['canbo'] },
        { t: 'Thẩm tra, xác nhận', nd: 'Nơi cán bộ trực tiếp công tác thẩm tra, ghi rõ địa điểm, ngày, tháng, năm; ký tên, đóng dấu, đóng dấu giáp lai các trang và ảnh.', ai: ['coquan'] },
        { t: 'Xử lý hồ sơ không đầy đủ', nd: 'Hồ sơ thất lạc, hư hỏng thì lập lại. Tài liệu trùng thì giữ mỗi loại một bản. Thông tin không thống nhất thì căn cứ hồ sơ đảng viên; người chưa là đảng viên thì căn cứ hồ sơ lập lần đầu khi tuyển dụng.', ai: ['coquan', 'bxdd'] },
        { t: 'Chuyển, tiếp nhận hồ sơ', nd: 'Lập Phiếu chuyển hồ sơ cán bộ (Mẫu P01-TW/2026) và chuyển về Ban Xây dựng Đảng là đầu mối tiếp nhận, lưu trữ hồ sơ cán bộ do Đảng ủy xã quản lý.', ai: ['coquan', 'bxdd'] },
        { t: 'Sắp xếp, bảo quản', nd: 'Xếp tài liệu theo nhóm, theo thời gian, để trong một bì hồ sơ (Mẫu B01-TW/2026); xếp hồ sơ theo vần tên hoặc theo đơn vị để dễ tìm, dễ bảo quản.', ai: ['bxdd'] },
        { t: 'Bổ sung hồ sơ hằng năm', nd: 'Từ năm 2027, cán bộ khai Phiếu bổ sung lý lịch (Mẫu BSLL-2d/TW-2026). Cơ quan, đơn vị gửi bổ sung quyết định nhân sự, bản kiểm điểm, kết quả xếp loại, bản kê khai tài sản, văn bằng, chứng chỉ.', ai: ['canbo', 'coquan', 'bxdd'], han: 'Hằng năm' }
      ],
      hoSo: [
        { t: 'Mẫu LLCB-2a/TW-2026', gc: 'Quyển lý lịch cán bộ' },
        { t: 'Mẫu SYLL-2c/TW-2026', gc: 'Sơ yếu lý lịch' },
        { t: 'Mẫu BSLL-2d/TW-2026', gc: 'Phiếu bổ sung lý lịch, dùng từ năm 2027' },
        { t: 'Mẫu ML-TW/2026', gc: 'Mục lục tài liệu trong hồ sơ' },
        { t: 'Mẫu P01-TW/2026', gc: 'Phiếu chuyển hồ sơ cán bộ' },
        { t: 'Mẫu P03-TW/2026', gc: 'Phiếu bổ sung thành phần tài liệu' },
        { t: 'Mẫu B01-TW/2026', gc: 'Bì hồ sơ' }
      ],
      moc: [
        { d: '2026-09-30', nd: 'Hoàn thành kê khai, thẩm tra, xác nhận và thiết lập thành phần hồ sơ' },
        { d: '2026-10-31', nd: 'Ban Xây dựng Đảng hoàn thành tiếp nhận, kiểm tra, sắp xếp hồ sơ do Đảng ủy xã quản lý' }
      ],
      luuY: [
        'Chấm dứt sử dụng các biểu mẫu theo quy định cũ.',
        'Mỗi cán bộ chỉ có một bộ hồ sơ đầy đủ, dùng chung trong toàn hệ thống chính trị.',
        'Không yêu cầu cán bộ khám sức khỏe chỉ để bổ sung giấy chứng nhận sức khỏe.',
        'Nghiêm cấm truy cập, sao chụp, cung cấp, chỉnh sửa, hủy hồ sơ trái thẩm quyền.'
      ],
      hoiDap: [
        { h: 'Cán bộ chuyển công tác thì hồ sơ chuyển thế nào?', d: 'Thực hiện theo Điều 11, Điều 12 Quy định số 211-QĐ/TW; lập Phiếu chuyển hồ sơ cán bộ (Mẫu P01-TW/2026) và giao, nhận đầy đủ.' }
      ],
      canCu: ['Quy định số 211-QĐ/TW ngày 07/8/2026 của Ban Bí thư', 'Kế hoạch số 147-KH/TU ngày 14/9/2026 của Ban Thường vụ Thành ủy']
    },
    {
      id: 'so-hoa-ho-so-can-bo', stt: 7, trangThai: 'dang', nhom: 'Hồ sơ, dữ liệu',
      ten: 'Số hóa hồ sơ cán bộ',
      tomTat: 'Quy cách quét, đặt tên tệp, kiểm tra và cập nhật hồ sơ cán bộ lên hệ thống của ngành Tổ chức xây dựng Đảng.',
      tuNgay: '2026-09-22',
      apDung: 'Cơ quan, đơn vị quản lý hồ sơ cán bộ trong hệ thống chính trị xã; cán bộ, công chức cập nhật hồ sơ của mình.',
      buoc: [
        { t: 'Kiểm kê, phân loại, xác định độ mật', nd: 'Rà soát từng hồ sơ, xác định độ mật trước khi số hóa; chỉnh lý, sắp xếp đúng trình tự thành phần. Hồ sơ có độ mật Tối mật, Tuyệt mật không thuộc phạm vi số hóa này.', ai: ['bxdd', 'coquan'] },
        { t: 'Quét tài liệu đúng quy cách', nd: 'Quét từ hồ sơ giấy gốc:\n- Tệp PDF hoặc PDF/A, tỷ lệ 100%\n- Từ 300 dpi; 600 dpi với giấy nhỏ hơn A4 hoặc cỡ chữ dưới 8\n- Tài liệu có màu quét màu 24 bit; tài liệu không màu quét thang xám 8 bit\n- Đủ trang, đúng chiều, không cắt ghép, tẩy xóa', ai: ['coquan', 'bxdd'] },
        { t: 'Đặt tên thư mục, tệp', nd: 'Mỗi cán bộ một thư mục, mỗi tài liệu một tệp:\n- Thư mục: [Số căn cước] [Họ và tên viết liền, không dấu]\n- Tệp: [Số thứ tự thành phần theo Điều 4].[Tên tài liệu không dấu].[Số thứ tự tài liệu cùng loại].pdf', ai: ['coquan', 'bxdd'] },
        { t: 'Kiểm tra chất lượng', nd: 'Kiểm tra đủ thành phần, đủ trang, hình ảnh rõ, đúng tên thư mục, tên tệp. Không đạt thì số hóa lại.', ai: ['bxdd', 'coquan'] },
        { t: 'Ký số, bàn giao', nd: 'Đơn vị quản lý hồ sơ ký số xác nhận và chịu trách nhiệm về tính chính xác, toàn vẹn. Bàn giao hồ sơ giấy, tệp số hóa và danh mục về Ban Xây dựng Đảng.', ai: ['coquan', 'bxdd'] },
        { t: 'Cán bộ tự cập nhật hồ sơ trên hệ thống', nd: 'Đăng nhập Hệ thống thông tin lĩnh vực Tổ chức xây dựng Đảng bằng tài khoản được cấp, kiểm tra đúng cơ quan và hồ sơ của mình; bổ sung đủ các trường, chọn "Lưu thông tin" rồi "Chuyển duyệt".', ai: ['canbo'] },
        { t: 'Kiểm tra, phê duyệt dữ liệu', nd: 'Thủ trưởng cơ quan rà soát từng hồ sơ đã chuyển duyệt. Hồ sơ chưa đạt thì từ chối, ghi rõ lý do để cá nhân chỉnh sửa.', ai: ['coquan', 'bxdd'] }
      ],
      hoSo: [
        { t: 'Hồ sơ giấy đã rà soát, bổ sung đủ thành phần', gc: 'Theo Điều 4 Quy định số 211-QĐ/TW' },
        { t: 'Thư mục tệp số hóa của từng cán bộ', gc: 'Đặt tên đúng quy cách' },
        { t: 'Danh mục hồ sơ đã số hóa', gc: 'Bàn giao kèm hồ sơ' }
      ],
      moc: [
        { d: '2026-10-22', nd: 'Hoàn thành số hóa, bàn giao hồ sơ về Ban Xây dựng Đảng' },
        { d: '2026-10-27', nd: 'Cán bộ, công chức khai, bổ sung và chuyển duyệt trên hệ thống' },
        { d: '2026-10-29', nd: 'Thủ trưởng cơ quan kiểm tra, phê duyệt dữ liệu' },
        { d: '2026-12-31', nd: 'Hoàn thành số hóa hồ sơ cán bộ trong năm 2026' }
      ],
      luuY: [
        'Không cập nhật tài liệu, thông tin thuộc bí mật nhà nước lên hệ thống Internet.',
        'Chỉ lưu dữ liệu trên thiết bị, hệ thống của cơ quan; sao lưu định kỳ; không dùng dịch vụ lưu trữ ngoài phạm vi được phê duyệt.',
        'Tự bảo quản tài khoản, mật khẩu; không đưa tài khoản cho người khác khai thay.',
        'Hồ sơ giấy gốc tiếp tục được quản lý, bảo quản sau khi số hóa.'
      ],
      hoiDap: [
        { h: 'Không đăng nhập được hệ thống thì làm gì?', d: 'Báo ngay cán bộ quản trị hệ thống của Ban Xây dựng Đảng để phối hợp xử lý.' },
        { h: 'Ưu tiên số hóa hồ sơ nào trước?', d: 'Hồ sơ cán bộ diện Ban Thường vụ Thành ủy, Ban Thường vụ Đảng ủy quản lý; tiếp đến cán bộ lãnh đạo, quản lý và cán bộ trong quy hoạch; hồ sơ đang dùng thường xuyên; sau cùng là các hồ sơ còn lại.' }
      ],
      canCu: ['Quy định số 211-QĐ/TW ngày 07/8/2026 của Ban Bí thư', 'Công văn số 1981-CV/BTCTW ngày 28/8/2026 của Ban Tổ chức Trung ương', 'Kế hoạch số 148-KH/TU ngày 15/9/2026 của Ban Thường vụ Thành ủy', 'Công văn số 2414-CV/BTCTU ngày 13/10/2026 của Ban Tổ chức Thành ủy']
    }
  ],
  vanban: [
    { id: 'cv-123-du', so: '123-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-01-28', ty: 'Triển khai thực hiện ứng dụng Sổ tay đảng viên điện tử', nv: ['so-tay-dang-vien'] },
    { id: 'kh-34-du', so: '34-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-01-30', ty: 'Kết nạp đảng viên giai đoạn 2026 - 2030', nv: ['ket-nap-dang-vien'] },
    { id: 'kh-47-du', so: '47-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-03-16', ty: 'Đánh giá, xếp loại hằng quý đối với cán bộ lãnh đạo, quản lý trong hệ thống chính trị xã', nv: ['danh-gia-hang-quy'] },
    { id: 'kh-52-du', so: '52-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-03-24', ty: 'Tiếp tục đẩy mạnh và nâng cao chất lượng công tác kết nạp đảng viên, nhiệm kỳ 2025 - 2030', nv: ['ket-nap-dang-vien'] },
    { id: 'tb-28-du', so: '28-TB/ĐU', loai: 'Thông báo', cq: 'Đảng ủy xã', ngay: '2026-04-17', ty: 'Chỉ tiêu kết nạp đảng viên giai đoạn 2026 - 2030 đối với các tổ chức đảng trực thuộc Đảng ủy', nv: ['ket-nap-dang-vien'] },
    { id: 'cv-225-du', so: '225-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-05-27', ty: 'Tăng cường triển khai thực hiện ứng dụng Sổ tay đảng viên điện tử', nv: ['so-tay-dang-vien'] },
    { id: 'cv-154-bxdd', so: '154-CV/BXDĐ', loai: 'Công văn', cq: 'Ban Xây dựng Đảng', ngay: '2026-06-09', ty: 'Tặng, truy tặng Huy hiệu Đảng đợt 02/9/2026', nv: ['huy-hieu-dang'] },
    { id: 'hd-15-du', so: '15-HD/ĐU', loai: 'Hướng dẫn', cq: 'Đảng ủy xã', ngay: '2026-06-17', ty: 'Một số nội dung về đánh giá định kỳ hằng quý đối với cán bộ lãnh đạo, quản lý trong hệ thống chính trị xã', nv: ['danh-gia-hang-quy'] },
    { id: 'kh-91-du', so: '91-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-07-13', ty: 'Thực hiện 100 ngày đêm số hóa hồ sơ đảng viên', nv: ['so-hoa-ho-so-dang-vien'] },
    { id: 'cv-283-du', so: '283-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-07-15', ty: 'Hướng dẫn số hóa, tạo lập dữ liệu đảng viên, hồ sơ đảng viên điện tử', nv: ['so-hoa-ho-so-dang-vien'] },
    { id: 'cv-291-du', so: '291-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-07-24', ty: 'Đánh giá cán bộ lãnh đạo, quản lý hằng quý', nv: ['danh-gia-hang-quy'] },
    { id: 'cv-199-bxdd', so: '199-CV/BXDĐ', loai: 'Công văn', cq: 'Ban Xây dựng Đảng', ngay: '2026-08-03', ty: 'Triển khai lịch số hóa, tạo lập dữ liệu đảng viên, hồ sơ đảng viên điện tử', nv: ['so-hoa-ho-so-dang-vien'] },
    { id: 'kh-109-du', so: '109-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-08-14', ty: 'Triển khai thực hiện Quy định số 896-QĐ/TU của Ban Thường vụ Thành ủy về dự sinh hoạt chi bộ', nv: ['sinh-hoat-chi-bo'] },
    { id: 'cv-342-du', so: '342-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-08-25', ty: 'Triển khai thực hiện Hướng dẫn số 02-HD/TW của Ban Chấp hành Trung ương', nv: ['ket-nap-dang-vien', 'huy-hieu-dang'] },
    { id: 'kh-05-bxdd', so: '5-KH/BXDĐ', loai: 'Kế hoạch', cq: 'Ban Xây dựng Đảng', ngay: '2026-09-10', ty: 'Kiểm tra công tác tổ chức xây dựng Đảng tại các chi bộ năm 2026', nv: ['sinh-hoat-chi-bo'] },
    { id: 'cv-371-du', so: '371-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-09-11', ty: 'Khẩn trương nộp hồ sơ đánh giá, xếp loại Quý II và Quý III năm 2026', nv: ['danh-gia-hang-quy'] },
    { id: 'cv-375-du', so: '375-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-09-14', ty: 'Triển khai đảm bảo an ninh mạng, an ninh dữ liệu khi số hóa hồ sơ đảng viên', nv: ['so-hoa-ho-so-dang-vien'] },
    { id: 'cv-259-bxdd', so: '259-CV/BXDĐ', loai: 'Công văn', cq: 'Ban Xây dựng Đảng', ngay: '2026-09-16', ty: 'Tặng, truy tặng Huy hiệu Đảng đợt 07/11/2026', nv: ['huy-hieu-dang'] },
    { id: 'kh-121-du', so: '121-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-09-22', ty: 'Số hóa hồ sơ cán bộ (trích yếu rút gọn)', nv: ['so-hoa-ho-so-can-bo'] },
    { id: 'kh-123-du', so: '123-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-09-23', ty: 'Triển khai thực hiện Quy định số 211-QĐ/TW của Ban Bí thư về quản lý hồ sơ cán bộ', nv: ['quan-ly-ho-so-can-bo', 'so-hoa-ho-so-can-bo'] },
    { id: 'cv-387-du', so: '387-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-09-23', ty: 'Lập hồ sơ và số hóa hồ sơ cán bộ (trích yếu rút gọn)', nv: ['quan-ly-ho-so-can-bo', 'so-hoa-ho-so-can-bo'] },
    { id: 'kh-124-du', so: '124-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-09-24', ty: 'Rà soát, làm sạch, chuẩn hóa, đối soát dữ liệu tổ chức đảng, đảng viên', nv: ['lam-sach-du-lieu', 'so-tay-dang-vien'] },
    { id: 'cv-388-du', so: '388-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-09-24', ty: 'Chấn chỉnh, củng cố và nâng cao chất lượng công tác xây dựng Đảng tại các chi bộ ấp sau khi thành lập, kiện toàn', nv: ['sinh-hoat-chi-bo'] },
    { id: 'cv-392-du', so: '392-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-09-30', ty: 'Đôn đốc, nhắc nhở thực hiện công tác kết nạp đảng viên năm 2026', nv: ['ket-nap-dang-vien'] },
    { id: 'cv-271-bxdd', so: '271-CV/BXDĐ', loai: 'Công văn', cq: 'Ban Xây dựng Đảng', ngay: '2026-09-30', ty: 'Gửi Bản tin Sinh hoạt chi bộ tháng 10/2026', nv: ['sinh-hoat-chi-bo'] },
    { id: 'cv-405-du', so: '405-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-10-14', ty: 'Đôn đốc, nhắc nhở việc lập và số hóa hồ sơ cán bộ', nv: ['so-hoa-ho-so-can-bo', 'quan-ly-ho-so-can-bo'] },
    { id: 'cv-426-du', so: '426-CV/ĐU', loai: 'Công văn', cq: 'Đảng ủy xã', ngay: '2026-10-23', ty: 'Khẩn trương rà soát, làm sạch dữ liệu tổ chức đảng, đảng viên', nv: ['lam-sach-du-lieu'] },
    { id: 'cv-283-bxdd', so: '283-CV/BXDĐ', loai: 'Công văn', cq: 'Ban Xây dựng Đảng', ngay: '2026-10-25', ty: 'Triển khai hồ sơ cán bộ trên Hệ thống thông tin lĩnh vực Tổ chức xây dựng Đảng', nv: ['so-hoa-ho-so-can-bo'] },
    { id: 'kh-146-du', so: '146-KH/ĐU', loai: 'Kế hoạch', cq: 'Đảng ủy xã', ngay: '2026-11-10', ty: 'Kiểm điểm và đánh giá, xếp loại chất lượng đối với tổ chức đảng, đảng viên và tập thể, cá nhân cán bộ lãnh đạo, quản lý; công chức, viên chức năm 2026', nv: ['kiem-diem-cuoi-nam'] }
  ].map(function (x) { x.trangThai = 'dang'; return x; })
};
