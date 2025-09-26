"use client";
import { useState } from 'react';
import { decodeSharePayload } from '@/lib/assessments';

export default function TakeAssessment({ searchParams }: { searchParams: { data?: string } }) {
  const draft = searchParams?.data ? decodeSharePayload(searchParams.data) : null;
  const id = (searchParams as any)?.id as string | undefined;

  if (!draft && !id) {
    return (
      <main className="landing">
        <section className="panel">
          <h2>Assessment link is invalid</h2>
          <p>Please ask the organizer for a fresh link.</p>
        </section>
      </main>
    );
  }

  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);

  const [dataDraft, setDataDraft] = useState<any>(draft);
  const [loading, setLoading] = useState<boolean>(!!id && !draft);

  // Fetch from DB if id provided
  if (!draft && id && !dataDraft && typeof window !== 'undefined' && !loading) setLoading(true);

  if (!draft && id && typeof window !== 'undefined' && !dataDraft && loading) {
    fetch(`/api/assessments/${id}`)
      .then(r => r.json())
      .then(a => setDataDraft(a))
      .catch(() => setDataDraft(null))
      .finally(() => setLoading(false));
  }

  const show = dataDraft || draft;

  if (loading) {
    return (
      <main className="landing"><section className="panel"><p><span className="spinner" /> Loading assessment…</p></section></main>
    );
  }
  if (!show) {
    return (
      <main className="landing"><section className="panel"><p>Assessment not found.</p></section></main>
    );
  }

  return (
    <main className="landing">
      <section className="panel">
        <h2>{show.title}</h2>
        <p>{show.description || 'Please answer the following questions honestly.'}</p>
      </section>
      <section className="panel">
        <ol style={{margin:0,paddingLeft:20,display:'grid',gap:10}}>
          {show.questions.map((q: any) => (
            <li key={q.id}>
              <p style={{margin:'0 0 6px'}}>{q.text}</p>
              <textarea placeholder="Your response" />
            </li>
          ))}
        </ol>
        <div className="btns" style={{marginTop:16}}>
          <button className="btn btn-primary" disabled={submitting} onClick={()=>{setSubmitting(true); setTimeout(()=>setSubmitting(false),800);}}>
            {submitting && <span className="spinner" aria-hidden />}
            Submit
          </button>
          <button className="btn btn-secondary" disabled={saving} onClick={()=>{setSaving(true); setTimeout(()=>setSaving(false),500);}}>
            {saving && <span className="spinner" aria-hidden />}
            Save draft (local)
          </button>
        </div>
      </section>
    </main>
  );
}
