export type AssessmentType =
  | 'ocean'
  | 'disc'
  | 'ei'
  | 'cognitive'
  | 'culture'
  | 'leadership'
  | 'sjt'
  | 'integrity'
  | 'hogan';

export interface Question {
  id: string;
  text: string;
}

export interface AssessmentDraft {
  id: string;
  type: AssessmentType;
  title: string;
  description?: string;
  questions: Question[];
  createdAt: number;
}

export const TYPES: { key: AssessmentType; label: string }[] = [
  { key: 'ocean', label: 'Big Five (OCEAN)' },
  { key: 'disc', label: 'DISC‑style Workstyle' },
  { key: 'ei', label: 'Emotional Intelligence' },
  { key: 'cognitive', label: 'Cognitive Ability' },
  { key: 'culture', label: 'Cultural Fit' },
  { key: 'leadership', label: 'Leadership Readiness' },
  { key: 'sjt', label: 'Situational Judgement (SJT)' },
  { key: 'integrity', label: 'Integrity & Work Ethics' },
  { key: 'hogan', label: 'Hogan Suite' },
];

export const PROMPTS: Record<AssessmentType, string> = {
  ocean: `You are creating a Big Five (OCEAN) personality assessment for campus hiring.
- Generate 10 items mixing Likert statements ("I ...") and short situational questions.
- Cover: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism (balance evenly).
- Language: neutral, workplace-oriented, inclusive; avoid jargon/bias.
- Each item <= 18 words; one concept per item; no double-negatives.
- Return bullet lines only (no numbering, no explanations).`,
  disc: `Create a DISC‑style workstyle assessment (non‑branded).
- Generate 10 concise items mapping to Dominance, Influence, Steadiness, Conscientiousness (balanced set).
- Prefer realistic team/project contexts; measure tendencies, not values.
- Each item <= 18 words; present tense.
- Do not mention vendor names; return bullet lines only.`,
  ei: `Create an Emotional Intelligence assessment for team-based roles.
- Generate 10 items mixing prompts and situational questions.
- Cover: self-awareness, self-regulation, empathy, social skills, motivation.
- Focus on workplace interactions and reflection; no private/medical topics.
- Return bullet lines only; each <= 18 words.`,
  cognitive: `Create a Cognitive Ability assessment (GMA) with mixed formats.
- Generate 10 items: 4 numerical reasoning, 3 verbal reasoning, 3 spatial/pattern.
- Keep calculation steps light; provide concise question stems; options may be bracketed (A/B/C/D).
- Return bullet lines only.`,
  culture: `Create a Cultural Fit assessment.
- Generate 10 situational or preference items aligned with values, collaboration, feedback, pace, autonomy.
- Avoid leading or value-laden phrasing; keep items role-agnostic.
- Return bullet lines only.`,
  leadership: `Create a Leadership Readiness assessment for new managers.
- Generate 10 items across decision-making, prioritization, conflict resolution, communication, and adaptability.
- Use short scenarios; emphasize trade-offs and stakeholder alignment.
- Return bullet lines only.`,
  sjt: `Create 10 Situational Judgment Test items for professional settings.
- Provide short scenario stems ending with a question about the best response.
- Avoid domain-specific jargon; keep general and role-agnostic.
- Return bullet lines only.`,
  integrity: `Create an Integrity & Work Ethics assessment.
- Generate 10 items probing honesty, policy adherence, accountability, and fairness.
- Avoid accusatory tone; frame as choices or tendencies.
- Return bullet lines only.`,
  hogan: `Create 10 questions inspired by Hogan-style constructs (HPI/HDS/MVPI) without naming the inventories.
- Target leadership potential and derailers; include values/motives.
- Neutral, inclusive tone; workplace context.
- Return bullet lines only.`,
};

export const DEFAULTS: Record<AssessmentType, string[]> = {
  ocean: [
    'I see myself as someone who is original, comes up with new ideas (Openness)',
    'I see myself as someone who does a thorough job (Conscientiousness)',
    'I see myself as someone who is talkative (Extraversion)',
    'I see myself as someone who is considerate and kind (Agreeableness)',
    'I see myself as someone who gets nervous easily (Neuroticism)',
  ],
  disc: [
    'When deadlines loom, I take charge and drive outcomes (Dominance)',
    'I enjoy persuading others to adopt my ideas (Influence)',
    'I prefer steady, predictable routines (Steadiness)',
    'I double‑check details before delivering work (Conscientiousness)',
  ],
  ei: [
    'Describe a time you managed your emotions under pressure (Self‑regulation)',
    'How do you build rapport in a new team? (Empathy/Relationship)',
    'What motivates you during setbacks? (Motivation)',
  ],
  cognitive: [
    'What is the next number in the sequence: 2, 6, 14, 30, …?',
    'Averages: If five numbers average 18 and four are 12, 15, 25, 30, find the fifth.',
    'Which shape completes the pattern? (Provide options)',
  ],
  culture: [
    'Rate your preference: autonomy vs. collaboration',
    'Choose between speed vs. quality when trade‑offs arise',
    'What does a healthy feedback culture look like to you?',
  ],
  leadership: [
    'How would you handle a conflict between two senior ICs?',
    'Prioritize: features A, B, C with limited resources—justify',
    'Describe a decision you made with incomplete data',
  ],
  sjt: [
    'A customer escalates aggressively. Which response is most appropriate?',
    'Your teammate submits buggy code on a deadline. What do you do first?',
  ],
  integrity: [
    'Is it ever acceptable to bend rules to hit targets? Explain',
    'How do you handle discovering a colleague manipulated data?',
  ],
  hogan: [
    'What type of work gives you most energy? (MVPI)',
    'How do you react when under intense scrutiny? (HDS)',
    'How would peers describe your day‑to‑day style? (HPI)',
  ],
};

export function makeDraft(type: AssessmentType): AssessmentDraft {
  const now = Date.now();
  const id = `${type}-${now}`;
  const title = `${TYPES.find(t => t.key === type)?.label ?? type} Assessment`;
  const questions = (DEFAULTS[type] || []).map((text, i) => ({ id: `${i + 1}`, text }));
  return { id, type, title, questions, createdAt: now };
}

export function saveDraft(d: AssessmentDraft) {
  const key = 'assessments:v1';
  const list = JSON.parse(localStorage.getItem(key) || '[]') as AssessmentDraft[];
  const idx = list.findIndex(x => x.id === d.id);
  if (idx >= 0) list[idx] = d; else list.unshift(d);
  localStorage.setItem(key, JSON.stringify(list));
}

export function listDrafts(): AssessmentDraft[] {
  try {
    return JSON.parse(localStorage.getItem('assessments:v1') || '[]');
  } catch {
    return [];
  }
}

export function encodeSharePayload(d: AssessmentDraft): string {
  const payload = { id: d.id, type: d.type, title: d.title, questions: d.questions };
  const json = JSON.stringify(payload);
  return Buffer.from(json).toString('base64url');
}

export function decodeSharePayload(b64: string): AssessmentDraft | null {
  try {
    const json = Buffer.from(b64, 'base64url').toString('utf8');
    const p = JSON.parse(json);
    return { id: p.id, type: p.type, title: p.title, questions: p.questions, createdAt: Date.now() };
  } catch {
    return null;
  }
}
