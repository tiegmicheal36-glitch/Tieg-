import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CircleHelp, ImagePlus, Send } from 'lucide-react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import type { User } from '../services/api';
import { api, recordsFromResponse } from '../services/api';
import type { ContentRecord } from '../components/ContentCard';
import { ContentCard } from '../components/ContentCard';
import { EmptyState, ErrorState, LoadingState } from '../components/ScreenState';
import { estateNames, modules, schoolNames } from '../constants/modules';

const examinationCategories = [
  'Eternal Life', 'Born Again', 'Perish', 'Resurrection', 'Holy Heart',
  'Holy Spirit', 'Under the Blood of Jesus', 'Hypocrite',
  'Christian and Born Again', 'Book of Life',
];

const routeModules: Record<string, string> = {
  '/community': 'community',
  '/broadcast': 'broadcast',
};
const apiScreensWithoutContract: Record<string, string> = {
  examinations: 'Examination sessions, question sets, submissions, timed exams, results and history.',
  notifications: 'Notifications, unread counts and mark-as-read actions.',
};

export function ModuleScreen({ user }: { user: User }) {
  const { slug: routeSlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const slug = routeSlug || routeModules[location.pathname] || 'visitor-class';
  const module = useMemo(() => modules.find((item) => item.slug === slug), [slug]);
  const endpoint = module?.endpoint;
  const [items, setItems] = useState<ContentRecord[]>([]);
  const [loading, setLoading] = useState(Boolean(endpoint));
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [selectedEstate, setSelectedEstate] = useState(user.estate && estateNames.includes(user.estate) ? user.estate : estateNames[0]);
  const selectedSchool = searchParams.get('level') || schoolNames[0];

  async function load() {
    if (!endpoint) return;
    setLoading(true);
    setError('');
    try {
      setItems(recordsFromResponse(await api<unknown>(endpoint)));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load this section.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, [endpoint]);

  if (!module) return <div className="page-stack"><EmptyState title="Section not found" detail="Choose a section from the learning centre." /><Link to="/learn" className="primary-button">Back to learning centre</Link></div>;
  const isCommunity = module.slug === 'community';
  const canManage = user.role === 'MAIN_ADMIN' || (user.role === 'ADMIN' && user.departments?.includes(module.slug) === true);
  const missing = apiScreensWithoutContract[module.slug];
  const visibleItems = items.filter((item) => {
    if (module.slug === 'estates') {
      return typeof item.estate !== 'string' || item.estate.toLowerCase() === selectedEstate.toLowerCase();
    }
    if (module.slug === 'schools') {
      const level = typeof item.level === 'string' ? item.level : typeof item.school === 'string' ? item.school : '';
      return !level || level.toLowerCase() === selectedSchool.toLowerCase() || level.toLowerCase() === selectedSchool.replace(/ school$/i, '').toLowerCase();
    }
    return true;
  });

  async function createContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || !title.trim()) return;
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      await api(endpoint, { method: 'POST', body: JSON.stringify({ title: title.trim(), description: description.trim() }) });
      setTitle('');
      setDescription('');
      setSuccess('Your post was sent to the backend.');
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The backend could not save this item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-stack">
      <button className="back-button" onClick={() => navigate(-1)}><ArrowLeft size={17} /> Back</button>
      <div className="page-heading"><span className="eyebrow">{module.group.toUpperCase()}</span><h1>{module.title}</h1><p>{module.description}</p></div>
      {module.slug === 'estates' && <div className="estate-picker"><label htmlFor="estate-choice">Choose an estate</label><select id="estate-choice" value={selectedEstate} onChange={(event) => setSelectedEstate(event.target.value)}>{estateNames.map((estate) => <option key={estate}>{estate}</option>)}</select><p>{selectedEstate} estate content is provided by the city when available.</p></div>}
      {module.slug === 'schools' && <>
        <h2 className="subsection-heading">{selectedSchool}</h2>
        <div className="school-chips">{schoolNames.map((school, index) => <button className={`school-chip ${selectedSchool === school ? 'selected-chip' : ''}`} key={school} onClick={() => { setSearchParams({ level: school }); setSuccess(''); }}><span>{String(index + 1).padStart(2, '0')}</span>{school}</button>)}</div>
      </>}
      {module.slug === 'city-gate' && <CityGateApplication onSent={(message) => setSuccess(message)} onError={(message) => setError(message)} />}
      {module.slug === 'examinations' && <>
        <div className="notice-card"><CircleHelp size={22} /><span>{missing} No exam questions or results are made up or shown until the API is available.</span></div>
        <section className="exam-categories"><div className="section-title"><div><span className="eyebrow">STUDY CATEGORIES</span><h2>Examination topics</h2></div></div>
          {examinationCategories.map((category, index) => <div className="exam-category" key={category}><span>{String(index + 1).padStart(2, '0')}</span><strong>{category}</strong><small>Questions not available</small></div>)}
        </section>
      </>}
      {module.slug === 'coins' && <div className="coin-types">{['White', 'Golden', 'Silver', 'Blue'].map((coin) => <div className="coin-type" key={coin}><span>{coin.slice(0, 1)}</span><strong>{coin} Coins</strong><small>Balance from backend only</small></div>)}</div>}
      {module.slug === 'broadcast' && <p className="caption-note">Video playback is available for published items that include a video URL.</p>}
      {error && <ErrorState message={error} onRetry={() => void load()} />}
      {success && <p className="form-message success-message" role="status">{success}</p>}
      {loading ? <LoadingState /> : error ? null : visibleItems.length ? (
        <div className="content-list">{visibleItems.map((item, index) => {
          const video = typeof item.videoUrl === 'string' ? item.videoUrl : typeof item.mediaUrl === 'string' ? item.mediaUrl : '';
          return <div className="backend-item" key={String(item.id || item.title || index)}>
            {video && <video controls playsInline preload="metadata" src={video} aria-label={String(item.title || 'Published media')} />}
            <ContentCard item={item} />
          </div>;
        })}</div>
      ) : <EmptyState title={items.length ? 'No matching content' : 'No published content yet'} detail={items.length ? `No backend records are tagged for ${selectedSchool || selectedEstate}.` : 'This section will show records returned by the Mount Zion City backend.'} />}

      {(isCommunity || (canManage && Boolean(endpoint))) && endpoint && (
        <form className="compose-card" onSubmit={createContent}>
          <div className="section-title"><div><span className="eyebrow">{isCommunity ? 'COMMUNITY' : 'ADMIN TOOLS'}</span><h2>{isCommunity ? 'Share an update' : `Publish to ${module.title}`}</h2></div><ImagePlus size={20} className="muted-icon" /></div>
          <label>Title<input required maxLength={120} value={title} onChange={(event) => setTitle(event.target.value)} placeholder={isCommunity ? 'What would you like to share?' : 'Content title'} /></label>
          <label>Details<textarea maxLength={5000} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add a description or teaching notes" rows={4} /></label>
          <button className="primary-button" disabled={submitting}>{submitting ? 'Sending…' : isCommunity ? 'Share with community' : 'Publish'}{!submitting && <Send size={16} />}</button>
          <small className="caption-note">Submissions are sent to the backend. Media upload is not enabled until the backend provides a persistent upload endpoint.</small>
        </form>
      )}
      <Link to="/learn" className="secondary-button">More in learning centre <ArrowRight size={16} /></Link>
      {module.slug === 'examinations' && <div className="missing-api-note"><BookOpen size={17} /> Missing backend contract: examinations, questions, submissions, results and history.</div>}
    </div>
  );
}

function CityGateApplication({ onSent, onError }: { onSent: (message: string) => void; onError: (message: string) => void }) {
  const [pathway, setPathway] = useState('');
  const [details, setDetails] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    onError('');
    try {
      await api('/applications', { method: 'POST', body: JSON.stringify({ title: pathway, description: details.trim() }) });
      setPathway('');
      setDetails('');
      onSent('Your City Gate application was sent to the backend.');
    } catch (cause) {
      onError(cause instanceof Error ? cause.message : 'The application could not be sent.');
    } finally {
      setBusy(false);
    }
  }
  return <form className="compose-card" onSubmit={submit}>
    <div className="section-title"><div><span className="eyebrow">CITY GATE</span><h2>Apply to a pathway</h2></div></div>
    <label>Pathway<select required value={pathway} onChange={(event) => setPathway(event.target.value)}><option value="">Choose a pathway</option><option>Free key</option><option>Sermon only</option><option>For non-Christians</option><option>Apply to study</option></select></label>
    <label>Tell us a little more<textarea rows={4} maxLength={2000} value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Share your application details" /></label>
    <button className="primary-button" disabled={busy}>{busy ? 'Sending…' : 'Submit application'}{!busy && <Send size={16} />}</button>
  </form>;
}
