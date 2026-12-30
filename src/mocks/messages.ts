import type { Message } from '../types.ts';

// Staff messages share general habits only: no diagnosis, no medicine doses.
export const messages: Message[] = [
  {
    id: 1,
    ticketId: 2,
    senderId: 3,
    content:
      'Chào anh/chị An, anh/chị có thể thử bữa sáng có rau, một phần đạm như trứng hoặc đậu phụ, và uống nước lọc thay cho nước ngọt. Để có thực đơn phù hợp với mình, anh/chị nên trao đổi thêm với bác sĩ hoặc chuyên gia dinh dưỡng.',
    createdAt: '2026-12-18T09:00:00+07:00',
  },
  {
    id: 2,
    ticketId: 4,
    senderId: 3,
    content:
      'Chào anh/chị Bình, anh/chị nên chọn giày vừa chân, lót trong êm và thử giày vào cuối ngày. Khi mới mua, hãy mang một đến hai giờ mỗi ngày cho quen, luôn đi kèm tất. Nếu thấy vết thương ở chân, anh/chị hãy đi khám sớm.',
    createdAt: '2026-12-19T15:30:00+07:00',
  },
  {
    id: 3,
    ticketId: 1,
    senderId: 1,
    content:
      'Chào điều dưỡng, tôi nên ghi những gì mỗi lần đo đường huyết ạ?',
    createdAt: '2026-12-22T08:35:00+07:00',
  },
  {
    id: 4,
    ticketId: 1,
    senderId: 3,
    content:
      'Chào anh/chị An, mỗi lần đo anh/chị hãy ghi ngày giờ, kết quả, và đo trước hay sau bữa ăn. Anh/chị cũng nên ghi chú những điều có thể ảnh hưởng đến kết quả, ví dụ món đã ăn hoặc vừa vận động.',
    createdAt: '2026-12-22T09:10:00+07:00',
  },
  {
    id: 5,
    ticketId: 1,
    senderId: 1,
    content: 'Cảm ơn điều dưỡng. Khi đi khám tôi có cần mang sổ ghi theo không?',
    createdAt: '2026-12-22T09:25:00+07:00',
  },
  {
    id: 6,
    ticketId: 1,
    senderId: 3,
    content:
      'Có, anh/chị nên mang sổ và máy đo theo. Bác sĩ sẽ xem kết quả và trao đổi về mục tiêu phù hợp với riêng anh/chị.',
    createdAt: '2026-12-22T09:40:00+07:00',
  },
];
