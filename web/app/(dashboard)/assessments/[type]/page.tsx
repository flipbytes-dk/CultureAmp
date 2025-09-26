"use client";
import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AssessmentDraft, AssessmentType, TYPES, PROMPTS, makeDraft, saveDraft, encodeSharePayload } from '@/lib/assessments';

function useType(): AssessmentType {
  const p = useParams() as { type?: string };
  return (p.type as AssessmentType) || 'ocean';
}

export default function AssessmentBuilder() {
  const type = useType();
  const [draft, setDraft] = useState<AssessmentDraft>(() => makeDraft(type));
  const [aiPrompt, setAiPrompt] = useState<string>(PROMPTS[type]);
  const [shareUrl, setShareUrl] = useState('');

  useEffect(() => { setDraft(makeDraft(type)); setAiPrompt(PROMPTS[type]); setShareUrl(''); }, [type]);

  const label = useMemo(() => TYPES.find(t => t.key === type)?.label ?? type, [type]);

  function addQuestion(text = '') {
    setDraft(d => ({ ...d, questions: [...d.questions, { id: `${Date.now()}`, text }] }));
  }
  function removeQuestion(id: string) {
    setDraft(d => ({ ...d, questions: d.questions.filter(q => q.id !== id) }));
  }
  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);
  const [loadingAdd, setLoadingAdd] = useState(false);

  async function generateWithAI() {
    try {
      setLoadingAI(true);
      const res = await fetch(`/api/ai/generate?type=${type}`, { method: 'POST', body: aiPrompt });
      const data = await res.json();
      const items: string[] = data.questions || [];
      setDraft(d => ({ ...d, questions: [...d.questions, ...items.map((t, i) => ({ id: `${Date.now()}-${i}`, text: t }))] }));
    } catch {
      // no-op
    } finally {
      setLoadingAI(false);
    }
  }
  async function onSave() {
    try {
      setLoadingSave(true);
      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: draft.type,
          title: draft.title,
          description: draft.description,
          questions: draft.questions.map(q => ({ text: q.text })),
        }),
      });
      if (res.ok) {
        const { id } = await res.json();
        const url = `${window.location.origin}/take?id=${id}`;
        setShareUrl(url);
        navigator.clipboard?.writeText(url).catch(() => {});
        return;
      }
      // fallback to encoded link
      saveDraft(draft);
      const payload = encodeSharePayload(draft);
      const url = `${window.location.origin}/take?data=${payload}`;
      setShareUrl(url);
      navigator.clipboard?.writeText(url).catch(() => {});
    } finally {
      setTimeout(() => setLoadingSave(false), 400);
    }
  }

  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'}}>
        <div>
          <span className="badge">{type}</span>
          <h2 style={{margin:'6px 0 4px'}}>{label} — Builder</h2>
          <p style={{margin:0,color:'rgba(23,34,51,.75)'}}>Start from defaults below or generate with AI.</p>
          {type === 'disc' && (
            <p style={{margin:'6px 0 0',color:'rgba(23,34,51,.6)'}}>
              Note: This is an internal, non‑vendor DISC‑style workstyle instrument; not affiliated with or a substitute for licensed DISC products.
            </p>
          )}
        </div>
        <Link className="btn btn-secondary" href="/">Preview site</Link>
      </div>
      <div className="row" style={{marginTop:12}}>
        <div className="card">
          <label>
            Title
            <input type="text" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} />
          </label>
          <label>
            Description (optional)
            <textarea value={draft.description || ''} onChange={e => setDraft({ ...draft, description: e.target.value })} />
          </label>
          <label>
            New question
            <input type="text" placeholder="Type question then click Add" value={(draft as any).newText || ''} onChange={e => setDraft(d => ({ ...(d as any), newText: e.target.value }))} />
          </label>
          <div className="btns">
            <button className="btn btn-primary" disabled={loadingAdd} onClick={() => { setLoadingAdd(true); const t=(draft as any).newText?.trim(); addQuestion(t||''); setDraft(d=>({...(d as any), newText:''})); setTimeout(()=>setLoadingAdd(false),200); }}>
              {loadingAdd && <span className="spinner" aria-hidden />}
              Add question
            </button>
            <button className="btn btn-primary" disabled={loadingSave} onClick={onSave}>
              {loadingSave && <span className="spinner" aria-hidden />}
              Create & get share link
            </button>
          </div>
          {shareUrl && (
            <p style={{marginTop:10}}>
              Share link: <span className="badge copy" onClick={() => navigator.clipboard.writeText(shareUrl)}>{shareUrl}</span>
            </p>
          )}
        </div>
        <div className="card">
          <h3 style={{marginTop:0}}>Questions</h3>
          <ul style={{listStyle:'none',padding:0,margin:0,display:'grid',gap:10}}>
            {draft.questions.map(q => (
              <li key={q.id} className="card" style={{display:'grid',gap:6}}>
                <input type="text" value={q.text} onChange={e => setDraft(d => ({ ...d, questions: d.questions.map(x => x.id===q.id?{...x,text:e.target.value}:x) }))} />
                <div style={{display:'flex',justifyContent:'space-between'}}>
                  <span className="badge">Q{q.id}</span>
                  <button className="btn btn-secondary" onClick={() => removeQuestion(q.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card">
        <h3 style={{marginTop:0}}>AI assistance</h3>
        <label>
          Prompt for question generation
          <textarea value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} />
        </label>
        <div className="btns">
          <button className="btn btn-secondary" disabled={loadingAI} onClick={generateWithAI}>
            {loadingAI && <span className="spinner" aria-hidden />}
            Generate with AI
          </button>
        </div>
      </div>
    </div>
  );
}
