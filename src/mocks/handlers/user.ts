import { http, HttpResponse, delay } from 'msw';
import { mockUsers } from '../data/user';
import type { UserFormData } from '@/types/user';

let users = [...mockUsers];
let nextId = users.length + 1;

export const userHandlers = [
  http.get('/api/users', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page')) || 1;
    const pageSize = Number(url.searchParams.get('pageSize')) || 10;
    const keyword = url.searchParams.get('keyword') || '';

    let filtered = users;
    if (keyword) {
      const kw = keyword.toLowerCase();
      filtered = users.filter(
        (u) => u.username.toLowerCase().includes(kw) || u.name.toLowerCase().includes(kw),
      );
    }

    const start = (page - 1) * pageSize;
    const list = filtered.slice(start, start + pageSize);

    return HttpResponse.json({
      code: 0,
      data: {
        list,
        total: filtered.length,
        page,
        pageSize,
      },
      message: 'ok',
    });
  }),

  http.post('/api/users', async ({ request }) => {
    await delay(300);
    const body = (await request.json()) as UserFormData;
    const leader = body.leaderId ? users.find((u) => u.id === body.leaderId) : null;
    const newUser = {
      id: nextId++,
      ...body,
      leaderName: leader?.name ?? '',
      createdAt: new Date().toISOString().split('T')[0],
    };
    users.unshift(newUser);

    return HttpResponse.json({ code: 0, data: newUser, message: 'ok' });
  }),

  http.put('/api/users/:id', async ({ params, request }) => {
    await delay(300);
    const id = Number(params.id);
    const body = (await request.json()) as UserFormData;
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) {
      return HttpResponse.json({ code: 404, data: null, message: '用户不存在' });
    }
    const leader = body.leaderId ? users.find((u) => u.id === body.leaderId) : null;
    users[index] = { ...users[index], ...body, leaderName: leader?.name ?? '' };

    return HttpResponse.json({ code: 0, data: users[index], message: 'ok' });
  }),

  http.delete('/api/users/:id', async ({ params }) => {
    await delay(300);
    const id = Number(params.id);
    users = users.filter((u) => u.id !== id);

    return HttpResponse.json({ code: 0, data: null, message: 'ok' });
  }),

  http.patch('/api/users/:id/status', async ({ params }) => {
    await delay(300);
    const id = Number(params.id);
    const user = users.find((u) => u.id === id);
    if (!user) {
      return HttpResponse.json({ code: 404, data: null, message: '用户不存在' });
    }
    user.status = !user.status;

    return HttpResponse.json({ code: 0, data: user, message: 'ok' });
  }),
];
