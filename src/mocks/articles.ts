import type { KbArticle } from '../types.ts';

// Short Vietnamese summaries of public CDC pages (checked on 2026-12-25).
export const articles: KbArticle[] = [
  {
    id: 1,
    title: 'Ăn uống cân bằng với phương pháp chia đĩa',
    content:
      'Phương pháp chia đĩa giúp bạn cân bằng bữa ăn mà không cần tính toán nhiều. Hãy dành nửa đĩa cho rau không chứa tinh bột, một phần tư cho đạm ít béo như thịt gà, đậu phụ hoặc trứng, và một phần tư cho thực phẩm chứa tinh bột như cơm. Nên uống nước lọc hoặc đồ uống ít calo. Hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng để có kế hoạch ăn uống phù hợp với bạn.',
    category: 'nutrition',
    sourceUrl:
      'https://www.cdc.gov/diabetes/healthy-eating/diabetes-meal-planning.html',
  },
  {
    id: 2,
    title: 'Bắt đầu vận động từ những bước nhỏ',
    content:
      'Vận động đều đặn giúp kiểm soát đường huyết và giảm nguy cơ bệnh tim. Bạn có thể bắt đầu bằng 10 phút đi bộ sau bữa tối rồi tăng dần. Mục tiêu chung là ít nhất 150 phút vận động cường độ vừa mỗi tuần. Hãy hỏi bác sĩ hoạt động nào phù hợp với bạn trước khi bắt đầu bài tập mới hoặc nặng hơn.',
    category: 'exercise',
    sourceUrl:
      'https://www.cdc.gov/diabetes/living-with/physical-activity.html',
  },
  {
    id: 3,
    title: 'Các bước đo đường huyết tại nhà',
    content:
      'Trước mỗi lần đo, hãy rửa tay bằng xà phòng với nước ấm và lau thật khô. Dùng kim chích lấy một giọt máu nhỏ ở đầu ngón tay, chấm vào que thử rồi chờ máy hiện kết quả. Ghi lại kết quả cùng những điều có thể ảnh hưởng đến lần đo. Không dùng chung kim chích hay dụng cụ đo với bất kỳ ai, kể cả người nhà. Bác sĩ sẽ cho bạn biết nên đo khi nào và bao lâu một lần.',
    category: 'glucose_monitoring',
    sourceUrl:
      'https://www.cdc.gov/diabetes/diabetes-testing/monitoring-blood-sugar.html',
  },
  {
    id: 4,
    title: 'Chăm sóc bàn chân mỗi ngày',
    content:
      'Bệnh tiểu đường có thể làm giảm cảm giác ở chân, nên bạn có thể không nhận ra vết thương nhỏ. Hãy kiểm tra bàn chân mỗi ngày để tìm vết cắt, vết đỏ, chỗ sưng hoặc phồng rộp. Rửa chân bằng nước ấm, không dùng nước nóng, rồi lau khô hoàn toàn. Không đi chân trần, kể cả trong nhà, và chọn giày vừa chân. Nếu thấy điều bất thường, hãy đi khám sớm.',
    category: 'foot_care',
    sourceUrl:
      'https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html',
  },
];
