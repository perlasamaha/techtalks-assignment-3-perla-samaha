import { NextResponse } from 'next/server';
import { tasks, Task } from './data';

export async function GET() {
  return NextResponse.json({ data: tasks }, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body || typeof body.title !== 'string' || body.title.trim() === '') {
      return NextResponse.json(
        { error: 'Title is required and cannot be empty.' },
        { status: 400 }
      );
    }
  const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const newTask = {
      id: nextId,
      title: body.title.trim(),
      completed: typeof body.completed === 'boolean' ? body.completed : false,
    };

    tasks.push(newTask);

    return NextResponse.json({ data: newTask }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}

