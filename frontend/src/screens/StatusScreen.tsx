import { ArrowLeft, Bell, CircleHelp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const missingFeatures = [
  'Password reset and password-change endpoints',
  'User profile updates and profile image uploads',
  'Notifications, unread counts and mark-as-read',
  'Examinations, question sets, submissions, results and history',
  'Persistent media upload, replacement and deletion',
];

export function StatusScreen({ title, endpoint }: { title: string; endpoint: string }) {
  const navigate = useNavigate();
  return (
    <div className="page-stack">
      <button className="back-button" onClick={() => navigate(-1)}><ArrowLeft size={17} /> Back</button>
      <div className="page-heading"><span className="eyebrow">CITY UPDATES</span><h1>{title}</h1><p>Updates are loaded from the configured Railway backend.</p></div>
      <div className="notice-card"><Bell size={21} /><span>The existing backend contract does not include a documented <code>/{endpoint}</code> endpoint yet. This screen will not invent or locally store notifications.</span></div>
      <section className="details-card">
        <div className="section-title"><div><span className="eyebrow">BACKEND REQUIREMENTS</span><h2>Endpoints still needed</h2></div><CircleHelp size={19} /></div>
        {missingFeatures.map((feature) => <div className="detail-row" key={feature}><span>{feature}</span><strong>Not connected</strong></div>)}
      </section>
    </div>
  );
}
