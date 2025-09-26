import { prisma } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const a = await prisma.assessment.findUnique({
    where: { id },
    include: { questions: { orderBy: { order: 'asc' } } },
  });
  if (!a) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json({
    id: a.id,
    type: a.type,
    title: a.title,
    description: a.description,
    createdAt: a.createdAt,
    questions: a.questions.map(q => ({ id: q.id, text: q.text })),
  });
}
