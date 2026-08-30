import { NextResponse } from 'next/server';
import { tasks } from '../data';

type Context = { params: Promise<{ id: string }> };

export async function GET(req: Request, { params }: Context) {
  const { id } = await params;
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  return NextResponse.json({ data: task }); 
}

export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  const body = await request.json().catch(() => null);
  if (!body || (body.title === undefined && body.completed === undefined)) {
    return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });
  }

  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      return NextResponse.json({ error: 'Title cannot be empty' }, { status: 400 });
    }
    task.title = body.title.trim();
  }

  if (typeof body.completed === 'boolean') {
    task.completed = body.completed;
  }

  return NextResponse.json({ data: task });
}

export async function DELETE(req: Request, { params }: Context) {
  const { id } = await params;
  const index = tasks.findIndex((t) => t.id === Number(id));

  if (index === -1) return NextResponse.json({ error: 'Task not found' }, { status: 404 });

  const [deleted] = tasks.splice(index, 1);
  return NextResponse.json({ data: deleted });
}