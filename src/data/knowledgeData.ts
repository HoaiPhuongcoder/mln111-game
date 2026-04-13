import type { KnowledgeData } from '../types';

export const knowledge1: KnowledgeData = {
  stageNum: '01',
  stageTitle: 'Bản chất & Hiện tượng',
  theme: 'blue',
  steps: [
    {
      emoji: '🐕',
      title: 'Quan sát thực tế',
      subtitle: 'Bắt đầu từ ví dụ cụ thể',
      body: 'Trời nắng nóng 38°C. Một con chó đang thè lưỡi ra, thở hổn hển. Bạn thấy gì? Chỉ là một con chó đang thở... nhưng đó không phải toàn bộ sự thật.',
      highlight: [
        { label: '👁️ Bạn thấy: Con chó thè lưỡi', color: 'text-blue-300' },
        { label: '❓ Câu hỏi: Tại sao lại như vậy?', color: 'text-slate-400' },
      ],
    },
    {
      emoji: '🔬',
      title: 'Hai tầng của sự vật',
      subtitle: 'Nhận diện Bản chất & Hiện tượng',
      body: 'Triết học dạy ta nhìn sâu hơn những gì mắt thấy. Mọi sự vật đều có hai tầng tồn tại song song.',
      highlight: [
        { label: '🌊 Hiện tượng: Con chó thè lưỡi, thở gấp', color: 'text-cyan-300' },
        { label: '⚙️ Bản chất: Cơ thể điều tiết nhiệt độ bằng bay hơi qua lưỡi', color: 'text-blue-300' },
      ],
      diagram: { from: '⚙️ BẢN CHẤT', arrow: 'quyết định & biểu hiện qua', to: '🌊 HIỆN TƯỢNG' },
    },
    {
      emoji: '💡',
      title: 'Quy luật cốt lõi',
      subtitle: 'Ba điều cần nhớ',
      body: 'Mối quan hệ giữa bản chất và hiện tượng không đơn giản — đây là chìa khóa để hiểu thế giới.',
      highlight: [
        { label: '① Bản chất quyết định hiện tượng', color: 'text-blue-300' },
        { label: '② Một bản chất → nhiều hiện tượng khác nhau', color: 'text-cyan-300' },
        { label: '③ Hiện tượng có thể che giấu hoặc méo mó bản chất', color: 'text-amber-300' },
      ],
    },
  ],
};

export const knowledge2: KnowledgeData = {
  stageNum: '02',
  stageTitle: 'Khả năng & Hiện thực',
  theme: 'purple',
  steps: [
    {
      emoji: '🌱',
      title: 'Hai trạng thái tồn tại',
      subtitle: 'Bắt đầu từ hạt giống',
      body: 'Bạn cầm một hạt giống lúa trong tay. Rồi nhìn ra cánh đồng xanh bát ngát đang đung đưa trước gió. Cả hai đều "tồn tại" — nhưng theo cách hoàn toàn khác nhau.',
      highlight: [
        { label: '🌾 Cánh đồng lúa: Đang có mặt trong thực tế', color: 'text-green-300' },
        { label: '🌱 Hạt giống: Tiềm năng chưa được hiện thực hóa', color: 'text-yellow-300' },
      ],
    },
    {
      emoji: '⚡',
      title: 'Định nghĩa chính xác',
      subtitle: 'Phân biệt hai phạm trù',
      body: 'Triết học Mác-Lênin phân biệt rõ ràng hai phạm trù này để giúp ta định hướng hành động đúng đắn.',
      highlight: [
        { label: '✅ Hiện thực: Cái đang thực sự tồn tại, đã xảy ra', color: 'text-green-300' },
        { label: '💡 Khả năng: Cái chưa có, nhưng chứa xu hướng trở thành hiện thực', color: 'text-yellow-300' },
        { label: '🔑 Điều kiện: Khả năng → Hiện thực khi có đủ điều kiện', color: 'text-purple-300' },
      ],
      diagram: { from: '💡 KHẢ NĂNG', arrow: '+ điều kiện đầy đủ →', to: '✅ HIỆN THỰC' },
    },
    {
      emoji: '🎯',
      title: 'Ý nghĩa thực tiễn',
      subtitle: 'Tại sao điều này quan trọng?',
      body: 'Phân biệt khả năng và hiện thực giúp con người không ảo tưởng, cũng không bi quan — mà hành động đúng hướng.',
      highlight: [
        { label: '① Không nhầm khả năng với hiện thực (tránh ảo tưởng)', color: 'text-purple-300' },
        { label: '② Tạo điều kiện để biến khả năng thành hiện thực', color: 'text-pink-300' },
        { label: '③ Không phải mọi khả năng đều sẽ thành hiện thực', color: 'text-amber-300' },
      ],
    },
  ],
};

export const knowledge3: KnowledgeData = {
  stageNum: '03',
  stageTitle: 'Quy luật Lượng - Chất',
  theme: 'orange',
  steps: [
    {
      emoji: '🫖',
      title: 'Thí nghiệm đun nước',
      subtitle: 'Quan sát sự thay đổi',
      body: 'Bạn bật bếp đun nước. 20°C → 40°C → 60°C → 80°C → 99°C... Nước vẫn là nước. Nhưng đến 100°C — đột nhiên mọi thứ thay đổi hoàn toàn: sôi, bốc hơi!',
      highlight: [
        { label: '🌡️ 20°C → 99°C: Nhiệt tăng dần (lượng biến đổi)', color: 'text-orange-300' },
        { label: '💥 100°C: Đột biến — nước thành hơi (chất thay đổi)', color: 'text-red-300' },
      ],
    },
    {
      emoji: '📊',
      title: 'Bộ khái niệm then chốt',
      subtitle: 'Bốn thuật ngữ phải nắm',
      body: 'Từ thí nghiệm đun nước, triết học Mác-Lênin rút ra quy luật phổ quát áp dụng cho mọi sự vật trong tự nhiên và xã hội.',
      highlight: [
        { label: '📏 LƯỢNG: Quy mô, mức độ, tốc độ (nhiệt độ, số giờ học...)', color: 'text-yellow-300' },
        { label: '💎 CHẤT: Thuộc tính cơ bản, phân biệt sự vật này với sự vật khác', color: 'text-orange-300' },
        { label: '🎯 ĐIỂM NÚT: Ngưỡng tới hạn — vượt qua là chất thay đổi', color: 'text-red-300' },
        { label: '💥 BƯỚC NHẢY: Sự chuyển hóa đột biến về chất', color: 'text-pink-300' },
      ],
      diagram: { from: '📏 LƯỢNG tích lũy', arrow: '→ điểm nút →', to: '💥 BƯỚC NHẢY → CHẤT mới' },
    },
    {
      emoji: '🔄',
      title: 'Tính hai chiều & Ý nghĩa',
      subtitle: 'Quy luật hoạt động hai chiều',
      body: 'Quy luật không dừng ở đó — chất mới lại tác động ngược trở lại, mở ra phạm vi biến đổi lượng hoàn toàn mới.',
      highlight: [
        { label: '① Lượng đổi dần dần → tích lũy qua thời gian', color: 'text-orange-300' },
        { label: '② Đạt điểm nút → chất nhảy vọt đột biến', color: 'text-red-300' },
        { label: '③ Chất mới → quy định phạm vi lượng mới', color: 'text-yellow-300' },
        { label: '💼 Ứng dụng: Kiên trì tích lũy → đến lúc "breakthrough"', color: 'text-green-300' },
      ],
    },
  ],
};
