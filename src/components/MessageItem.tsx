import type { Message } from '../types'

interface MessageItemProps {
  message: Message
  senderName: string
}

function MessageItem({ message, senderName }: MessageItemProps) {
  return (
    <div className="rounded border border-gray-200 p-4">
      <p className="text-sm text-gray-600">
        <span className="font-semibold">{senderName}</span> ·{' '}
        <time dateTime={message.createdAt}>
          {new Date(message.createdAt).toLocaleString('vi-VN', {
            dateStyle: 'short',
            timeStyle: 'short',
          })}
        </time>
      </p>
      <p className="mt-1">{message.content}</p>
    </div>
  )
}

export default MessageItem
