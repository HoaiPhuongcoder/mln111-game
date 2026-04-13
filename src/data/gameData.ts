import type { Stage1Question, Stage2Item, Stage3Question } from '../types';

export const stage1Questions: Stage1Question[] = [
  {
    id: 1,
    phenomenon: 'Khi trời lạnh, người ta run rẩy và da nổi gai ốc',
    icon: '🥶',
    choices: [
      'Cơ thể điều tiết nhiệt độ bằng cách tăng sinh nhiệt khi môi trường lạnh',
      'Người đó đang bị bệnh thần kinh',
      'Trời lạnh làm cho cơ thể yếu đi',
      'Da người phản ứng với ánh sáng mặt trời',
    ],
    correctIndex: 0,
    explanation:
      'Run rẩy và nổi gai ốc là HIỆN TƯỢNG bên ngoài. BẢN CHẤT là cơ chế sinh học: cơ co giật để sinh nhiệt, lông dựng lên để giữ ấm — đây là phản xạ điều hòa nhiệt độ của cơ thể.',
  },
  {
    id: 2,
    phenomenon: 'Một thương nhân luôn tươi cười, niềm nở với khách hàng',
    icon: '😊',
    choices: [
      'Người này có tính cách vui vẻ bẩm sinh',
      'Hành vi nhằm tạo thiện cảm để thúc đẩy mua bán, sinh lời',
      'Khách hàng luôn đúng nên phải cư xử lịch sự',
      'Nụ cười là biểu hiện của sức khỏe tốt',
    ],
    correctIndex: 1,
    explanation:
      'Nụ cười và sự niềm nở là HIỆN TƯỢNG. BẢN CHẤT ẩn sau là lợi ích kinh tế — xây dựng mối quan hệ khách hàng để thu lợi nhuận. Bản chất không luôn trùng khớp với hiện tượng bề ngoài.',
  },
  {
    id: 3,
    phenomenon: 'Mặt trời mọc ở phía Đông và lặn ở phía Tây mỗi ngày',
    icon: '🌅',
    choices: [
      'Mặt trời chuyển động quanh Trái Đất từ Đông sang Tây',
      'Trái Đất tự quay quanh trục từ Tây sang Đông',
      'Ánh sáng mặt trời bị phản xạ bởi khí quyển',
      'Trái Đất chuyển động quanh Mặt Trời theo hình elip',
    ],
    correctIndex: 1,
    explanation:
      'Mặt trời mọc và lặn là HIỆN TƯỢNG mà mắt thường quan sát. BẢN CHẤT thực sự là Trái Đất tự quay quanh trục từ Tây sang Đông — hiện tượng có thể che giấu bản chất thật.',
  },
  {
    id: 4,
    phenomenon: 'Một học sinh hay giúp đỡ bạn bè trong lớp',
    icon: '🤝',
    choices: [
      'Học sinh đó muốn được thầy cô khen thưởng',
      'Học sinh này có lòng nhân ái và tinh thần tập thể cao',
      'Hành vi này phụ thuộc vào hoàn cảnh cụ thể từng lúc',
      'Việc giúp đỡ là quy định bắt buộc của nhà trường',
    ],
    correctIndex: 2,
    explanation:
      'Hành vi giúp đỡ là HIỆN TƯỢNG. BẢN CHẤT có thể là lòng tốt thực sự, hoặc động cơ khác — phải xem xét nhiều trường hợp mới biết. Bản chất ổn định hơn, hiện tượng phong phú và đa dạng hơn.',
  },
  {
    id: 5,
    phenomenon: 'Nước đang sôi sùng sục và bốc hơi mạnh ở 100°C',
    icon: '♨️',
    choices: [
      'Nước bị ô nhiễm nên bốc mùi và sủi bọt',
      'Nhiệt độ cao làm hỏng cấu trúc phân tử nước',
      'Phân tử nước đạt đủ năng lượng để thoát khỏi lực liên kết bề mặt chuyển thành hơi',
      'Áp suất khí quyển ép nước sôi ở nhiệt độ cố định',
    ],
    correctIndex: 2,
    explanation:
      'Sôi sùng sục là HIỆN TƯỢNG quan sát được. BẢN CHẤT là quá trình vật lý: phân tử nước nhận đủ năng lượng nhiệt để thắng lực liên kết, chuyển pha từ lỏng sang khí.',
  },
];

export const stage2Items: Stage2Item[] = [
  {
    id: 1,
    text: 'Bạn Nam học đều đặn mỗi ngày 3 tiếng, điểm thi thử đạt 27/30 — bạn bè và thầy cô đều tin Nam sẽ đậu đại học Y.',
    icon: '📚',
    category: 'kha-nang',
    explanation:
      'KHẢ NĂNG — Dù Nam học giỏi và có nhiều dấu hiệu tích cực, kết quả thi thực tế vẫn chưa xảy ra. Câu hỏi kiểm tra: "Nam đã đậu đại học chưa?" → Chưa! Đây là khả năng có cơ sở, nhưng vẫn cần điều kiện (kỳ thi diễn ra, sức khỏe tốt...) để trở thành hiện thực.',
  },
  {
    id: 2,
    text: 'Hội đồng thi công bố kết quả: bạn Nam đạt 28,5 điểm và có tên trong danh sách trúng tuyển Đại học Y Dược TP.HCM.',
    icon: '🎓',
    category: 'hien-thuc',
    explanation:
      'HIỆN THỰC — Kết quả đã được công bố chính thức, có thể kiểm chứng ngay lập tức (tra cứu mã số, xem danh sách). Đây chính xác là thời điểm "khả năng đậu ĐH" của câu trước đã trở thành hiện thực.',
  },
  {
    id: 3,
    text: 'Một startup Việt Nam đang có sản phẩm tốt, đội ngũ giỏi, và vừa được một quỹ đầu tư lớn quan tâm tìm hiểu.',
    icon: '🚀',
    category: 'kha-nang',
    explanation:
      'KHẢ NĂNG — Startup có đầy đủ cơ sở để kỳ vọng gọi vốn thành công (sản phẩm tốt + team mạnh + nhà đầu tư quan tâm). Tuy nhiên "quan tâm tìm hiểu" ≠ "đã đầu tư". Hợp đồng chưa ký, tiền chưa vào tài khoản → vẫn là khả năng.',
  },
  {
    id: 4,
    text: 'VinFast đã chính thức niêm yết cổ phiếu trên sàn chứng khoán Nasdaq (Mỹ) vào tháng 8 năm 2023.',
    icon: '📈',
    category: 'hien-thuc',
    explanation:
      'HIỆN THỰC — Sự kiện đã xảy ra và được ghi nhận trong lịch sử, có thể tra cứu bất kỳ lúc nào (mã cổ phiếu VFS, ngày niêm yết 15/8/2023). Dù giá cổ phiếu có thể thay đổi, bản thân sự kiện niêm yết là hiện thực không thể phủ nhận.',
  },
  {
    id: 5,
    text: 'Theo các nhà khoa học, nếu không giảm phát thải khí CO₂, Trái Đất có thể nóng lên thêm 1.5°C vào năm 2035.',
    icon: '🌍',
    category: 'kha-nang',
    explanation:
      'KHẢ NĂNG — Dự báo khoa học dựa trên mô hình và dữ liệu thực tế → đây là khả năng có cơ sở (không phải ước mơ hão). Tuy nhiên sự kiện chưa xảy ra và còn phụ thuộc vào điều kiện (hành động của con người). Câu hỏi kiểm tra: "Trái Đất đã nóng thêm 1.5°C chưa?" → Chưa → Khả năng.',
  },
  {
    id: 6,
    text: 'Giáo sư Ngô Bảo Châu đã được trao giải Fields Medal — giải thưởng toán học danh giá nhất thế giới — năm 2010.',
    icon: '🏅',
    category: 'hien-thuc',
    explanation:
      'HIỆN THỰC — Sự kiện đã diễn ra trong quá khứ và được ghi nhận chính thức. Việc đây là lịch sử (không đang diễn ra "ngay lúc này") không làm nó kém "hiện thực" — hiện thực bao gồm cả những gì đã xảy ra và đang xảy ra trong thực tế khách quan.',
  },
];

export const stage3Questions: Stage3Question[] = [
  {
    id: 1,
    question: 'Theo quy luật lượng-chất, "điểm nút" (节点) là gì?',
    choices: [
      'Thời điểm số lượng bắt đầu tăng',
      'Thời điểm lượng tích lũy đủ gây ra sự thay đổi về chất',
      'Điểm kết thúc của một sự vật',
      'Thời điểm chất lượng đạt đỉnh cao nhất',
    ],
    correctIndex: 1,
    explanation:
      '"Điểm nút" là ngưỡng tới hạn — khi lượng biến đổi vượt qua giới hạn này, chất sẽ thay đổi nhảy vọt. Ví dụ: 100°C là điểm nút nước chuyển thành hơi.',
  },
  {
    id: 2,
    question:
      'Một sinh viên học từng ngày, từng tháng, sau 4 năm tốt nghiệp với kiến thức chuyên môn. Ví dụ này minh họa điều gì?',
    choices: [
      'Chất biến đổi trước, lượng biến đổi sau',
      'Lượng (thời gian, công sức) tích lũy dần dẫn đến chất (trình độ chuyên môn) thay đổi',
      'Lượng và chất biến đổi độc lập nhau',
      'Chỉ có lượng biến đổi, không có sự thay đổi về chất',
    ],
    correctIndex: 1,
    explanation:
      'Lượng (số giờ học, số năm học) tích lũy liên tục → đến điểm nút (tốt nghiệp) → chất nhảy vọt (từ học sinh thành chuyên gia có bằng cấp). Đây là quy luật lượng → chất.',
  },
  {
    id: 3,
    question:
      '"Bước nhảy" trong quy luật lượng-chất có đặc điểm gì đặc trưng?',
    choices: [
      'Diễn ra từ từ, không thể nhận biết được',
      'Là sự biến đổi đột biến về chất sau quá trình tích lũy về lượng',
      'Chỉ xảy ra trong các hiện tượng tự nhiên',
      'Bước nhảy làm giảm lượng của sự vật',
    ],
    correctIndex: 1,
    explanation:
      '"Bước nhảy" là sự chuyển hóa về chất mang tính đột biến, không phải từ từ. Sau khi lượng tích lũy đủ, chất thay đổi nhanh chóng — như nước đột ngột sôi ở 100°C, không phải dần dần.',
  },
  {
    id: 4,
    question:
      'Câu nào sau đây ĐÚNG với quy luật lượng-chất trong triết học Mác-Lênin?',
    choices: [
      'Thay đổi về lượng luôn ngay lập tức dẫn đến thay đổi về chất',
      'Chất mới hình thành lại tác động trở lại, quy định phạm vi biến đổi của lượng',
      'Chất luôn quan trọng hơn lượng trong mọi trường hợp',
      'Lượng chỉ là con số, không liên quan đến chất lượng sự vật',
    ],
    correctIndex: 1,
    explanation:
      'Mối quan hệ biện chứng: Lượng biến → Chất biến (qua điểm nút). Ngược lại, CHẤT MỚI lại quy định phạm vi, tốc độ biến đổi của lượng mới. Đây là tính hai chiều của quy luật.',
  },
];
