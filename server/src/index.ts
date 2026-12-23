import express, { Request, Response } from 'express';
import cors from 'cors';
import { servicesData } from './data/services';
import { getOrders, saveOrder, updateOrderStatus } from './storage';
import { Order, OrderStatus } from './types';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/services', (req: Request, res: Response) => {
  const { category, search } = req.query;
  let result = [...servicesData];

  if (category && category !== 'all') {
    result = result.filter((item) => item.category === category);
  }

  if (search && typeof search === 'string') {
    const query = search.toLowerCase().trim();
    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }

  res.json(result);
});

app.post('/api/orders', (req: Request, res: Response) => {
  const { clientName, contact, comment, items, totalPrice } = req.body;

  if (!clientName || !contact || !Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: 'Заполните обязательные поля и выберите хотя бы одну услугу' });
    return;
  }

  const newOrder: Order = {
    id: `ORD-${Date.now().toString().slice(-5)}`,
    clientName: String(clientName).trim(),
    contact: String(contact).trim(),
    comment: comment ? String(comment).trim() : undefined,
    items,
    totalPrice: Number(totalPrice),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  const saved = saveOrder(newOrder);
  res.status(201).json(saved);
});

app.get('/api/orders', (_req: Request, res: Response) => {
  const orders = getOrders();
  res.json(orders);
});

app.patch('/api/orders/:id/status', (req: Request, res: Response) => {
  const id = String(req.params.id);
  const { status } = req.body as { status: OrderStatus };

  if (!['new', 'in_progress', 'completed'].includes(status)) {
    res.status(400).json({ error: 'Некорректный статус заявки' });
    return;
  }

  const updated = updateOrderStatus(id, status);
  if (!updated) {
    res.status(404).json({ error: 'Заявка не найдена' });
    return;
  }

  res.json(updated);
});


app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

