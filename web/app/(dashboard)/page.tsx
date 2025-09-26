"use client";
import Link from 'next/link';
import { listDrafts, TYPES } from '@/lib/assessments';
import { useEffect, useState } from 'react';

export default function DashboardHome() {
  const [drafts, setDrafts] = useState<any[]>([]);
  useEffect(() => { setDrafts(listDrafts()); }, []);

  return (
    <div className="dashboard-home">
      <div className="row">
        <div className="card">
          <h2>Create an assessment</h2>
          <p>Select a template to get started. You can edit questions and generate more with AI.</p>
          <div className="grid">
            {TYPES.map(t => (
              <Link key={t.key} className="card" href={`/assessments/${t.key}`}>
                <span className="badge">Template</span>
                <h3 style={{margin: '6px 0 4px'}}>{t.label}</h3>
                <p style={{margin:0,color:'rgba(23,34,51,.75)'}}>Preloaded with default questions</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="card">
          <h2>Recent drafts</h2>
          {!drafts.length && <p>No drafts yet. Create one from the templates.</p>}
          {!!drafts.length && (
            <table className="table">
              <tbody>
                {drafts.slice(0,6).map(d => (
                  <tr key={d.id}>
                    <td style={{width: '36%'}}>{d.title}</td>
                    <td><span className="badge">{d.type}</span></td>
                    <td>{new Date(d.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
