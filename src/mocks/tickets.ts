import type { Ticket } from '../types.ts';

export const tickets: Ticket[] = [
  {
    id: 1,
    title: 'Cách ghi lại kết quả đo đường huyết',
    description:
      'Tôi mới có máy đo tại nhà. Tôi nên ghi lại kết quả như thế nào để dễ theo dõi?',
    status: 'in_progress',
    category: 'glucose_monitoring',
    customerId: 1,
    createdAt: '2026-12-22T08:30:00+07:00',
  },
  {
    id: 2,
    title: 'Gợi ý bữa sáng ít đường',
    description:
      'Buổi sáng tôi thường ăn bánh ngọt cho nhanh. Tôi muốn đổi sang món ít đường hơn.',
    status: 'resolved',
    category: 'nutrition',
    customerId: 1,
    createdAt: '2026-12-18T07:15:00+07:00',
  },
  {
    id: 3,
    title: 'Mới bắt đầu đi bộ thì nên lưu ý gì?',
    description:
      'Lâu rồi tôi không tập thể dục. Tôi muốn đi bộ sau bữa tối và cần biết nên bắt đầu ra sao.',
    status: 'open',
    category: 'exercise',
    customerId: 2,
    createdAt: '2026-12-24T19:40:00+07:00',
  },
  {
    id: 4,
    title: 'Chọn giày để bảo vệ bàn chân',
    description:
      'Tôi sắp mua giày mới để đi hằng ngày. Tôi nên chọn giày như thế nào?',
    status: 'resolved',
    category: 'foot_care',
    customerId: 2,
    createdAt: '2026-12-19T14:05:00+07:00',
  },
  {
    id: 5,
    title: 'Quên uống thuốc buổi sáng',
    description:
      'Sáng nay tôi quên uống thuốc. Tôi cần nhân viên y tế hướng dẫn nên làm gì tiếp theo.',
    status: 'open',
    category: 'medication',
    customerId: 2,
    createdAt: '2026-12-25T10:20:00+07:00',
  },
  {
    id: 6,
    title: 'Nên mang gì khi đi khám định kỳ?',
    description:
      'Tuần sau tôi đi khám định kỳ. Tôi nên chuẩn bị và mang theo những gì?',
    status: 'open',
    category: 'other',
    customerId: 1,
    createdAt: '2026-12-26T09:00:00+07:00',
  },
];
