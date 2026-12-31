import express, { type ErrorRequestHandler } from 'express';
import { currentUser } from '../src/mocks/users.ts';
import { openDatabase } from './database.ts';

const app = express();
const port = process.env.PORT || 3000;
const db = openDatabase('diabetes-care.db');

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/kb', (_req, res) => {
  res.json(db.prepare('SELECT * FROM articles ORDER BY id').all());
});

app.get('/api/kb/:id', (req, res) => {
  const article = db
    .prepare('SELECT * FROM articles WHERE id = ?')
    .get(req.params.id);

  if (!article) {
    res.status(404).json({ error: 'Không tìm thấy bài viết' });
    return;
  }

  res.json(article);
});

// currentUser stands in for the signed-in user until #26.
app.get('/api/tickets', (_req, res) => {
  const tickets = db
    .prepare(
      'SELECT * FROM tickets WHERE customerId = ? ORDER BY datetime(createdAt) DESC',
    )
    .all(currentUser.id);

  res.json(tickets);
});

app.get('/api/tickets/:id', (req, res) => {
  const ticket = db
    .prepare('SELECT * FROM tickets WHERE id = ? AND customerId = ?')
    .get(req.params.id, currentUser.id);

  // Same answer for another customer's ticket, so the response does not reveal that it exists.
  if (!ticket) {
    res.status(404).json({ error: 'Không tìm thấy câu hỏi' });
    return;
  }

  const messages = db
    .prepare(
      `
      SELECT messages.*, users.name AS senderName
      FROM messages
      JOIN users ON users.id = messages.senderId
      WHERE messages.ticketId = ?
      ORDER BY datetime(messages.createdAt), messages.id
    `,
    )
    .all(ticket.id);

  res.json({ ...ticket, messages });
});

// Express knows this is an error handler because it has four parameters. Keep it after all routes.
const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  // Express sets a 4xx status when the request itself is wrong, e.g. malformed JSON.
  if (error?.status >= 400 && error?.status < 500) {
    res.status(error.status).json({ error: 'Yêu cầu không hợp lệ' });
    return;
  }

  console.error(error);
  res.status(500).json({ error: 'Có lỗi xảy ra, vui lòng thử lại sau' });
};

app.use(handleError);

app.listen(port, () => {
  console.log(`API server: http://localhost:${port}`);
});
