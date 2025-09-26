import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const items = await prisma.assessment.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, type: true, title: true, description: true, createdAt: true },
  });
  return Response.json({ items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { type, title, description, questions } = body || {};
  if (!type || !title || !Array.isArray(questions)) {
    return Response.json({ error: 'Invalid payload' }, { status: 400 });
  }
  const created = await prisma.assessment.create({
    data: {
      type,
      title,
      description: description || null,
      questions: {
        create: (questions as Array<{ text: string }>).map((q, i) => ({ text: String(q.text || ''), order: i })),
      },
    },
    select: { id: true },
  });
  return Response.json({ id: created.id });
}
