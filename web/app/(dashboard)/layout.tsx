import Link from 'next/link';
import './app.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <img src="/logo.png" alt="CultureAmp" />
        </div>
        <nav className="sidebar-nav">
          <Link href="/">← Back to site</Link>
          <h4>Assessments</h4>
          <Link href="/assessments/ocean">Big Five (OCEAN)</Link>
          <Link href="/assessments/disc">DISC‑style Workstyle</Link>
          <Link href="/assessments/ei">Emotional Intelligence</Link>
          <Link href="/assessments/cognitive">Cognitive Ability</Link>
          <Link href="/assessments/culture">Cultural Fit</Link>
          <Link href="/assessments/leadership">Leadership</Link>
          <Link href="/assessments/sjt">SJT</Link>
          <Link href="/assessments/integrity">Integrity</Link>
          <Link href="/assessments/hogan">Hogan Suite</Link>
        </nav>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
