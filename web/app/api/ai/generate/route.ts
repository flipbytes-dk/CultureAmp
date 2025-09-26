import { NextRequest } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { PROMPTS } from '@/lib/assessments';

const FALLBACK: Record<string, string[]> = {
  ocean: [
    'I keep my workspace organized and planned ahead.',
    'I often seek novel solutions instead of tried‑and‑true ones.',
    'I recharge by interacting with others at work.',
    'I prioritize cooperation over competition.',
    'I remain calm under tight deadlines.',
    'I enjoy exploring unfamiliar topics and ideas.',
    'I follow through on commitments without reminders.',
    'I initiate conversations with unfamiliar colleagues.',
    'I accommodate different viewpoints during decisions.',
    'I manage stress by pausing and reframing.',
  ],
  disc: [
    'When urgency is high, I assert priorities with the team.',
    'I tailor my influence style to the audience.',
    'I maintain stability for teams during change.',
    'I adhere to process and quality standards.',
    'I make quick calls when information is incomplete.',
    'I energize others to contribute ideas and feedback.',
    'I keep routines consistent to reduce risk.',
    'I verify details before sign‑off.',
    'I escalate blockers decisively and respectfully.',
    'I adapt my pace to match team needs.',
  ],
  ei: [
    'Describe a stressful event you navigated and emotions you noticed.',
    'How do you repair relationships after conflict?',
    'What habits help you sustain motivation over long projects?',
    'How do you give candid feedback while preserving trust?',
    'Describe a time you reappraised a strong emotion.',
    'How do you read nonverbal cues in meetings?',
    'Describe helping a teammate regulate stress.',
    'What triggers derail your focus and how do you respond?',
    'When do you ask for help to manage workload?',
    'How do you restore rapport after a misunderstanding?',
  ],
};

export async function POST(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type') || 'ocean';
  let prompt = (await req.text())?.trim();
  if (!prompt) prompt = PROMPTS[type as keyof typeof PROMPTS] || 'Generate 10 concise assessment items as bullet lines.';
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return Response.json({ source: 'fallback', questions: FALLBACK[type] || FALLBACK.ocean });
  }

  try {
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You generate concise assessment questions as bullet lines. Output only the lines, no numbering or explanations.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
      }),
    });
    const data = await resp.json();
    const text: string = data.choices?.[0]?.message?.content || '';
    const questions = text
      .split(/\r?\n/)
      .map((s: string) => s.replace(/^([•*\-]|\d+[.)])\s*/, '').trim())
      .filter(Boolean)
      .slice(0, 10);
    return Response.json({ source: 'openai', questions });
  } catch (err) {
    return Response.json({ source: 'error', questions: FALLBACK[type] || FALLBACK.ocean });
  }
}
