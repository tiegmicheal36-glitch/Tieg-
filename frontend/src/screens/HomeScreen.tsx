import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Building2, ChevronRight, CirclePlay, Coins, GraduationCap, Heart, Radio, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { User } from '../services/api';
import { api, recordsFromResponse } from '../services/api';
import type { ContentRecord } from '../components/ContentCard';
import { ContentCard } from '../components/ContentCard';
import { ErrorState, LoadingState } from '../components/ScreenState';

export function HomeScreen({ user }: { user: User }) {
  const [lessons, setLessons] = useState<ContentRecord[]>([]);
  const [broadcasts, setBroadcasts] = useState<ContentRecord[]>([]);
  const [community, setCommunity] = useState<ContentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<{ lessons?: string; broadcasts?: string; community?: string }>({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.allSettled([
      api<unknown>('/lessons').then(recordsFromResponse),
      api<unknown>('/broadcasts').then(recordsFromResponse),
      api<unknown>('/community').then(recordsFromResponse),
    ]).then((results) => {
      if (!active) return;
      setLessons(results[0].status === 'fulfilled' ? results[0].value.slice(0, 2) : []);
      setBroadcasts(results[1].status === 'fulfilled' ? results[1].value.slice(0, 1) : []);
      setCommunity(results[2].status === 'fulfilled' ? results[2].value.slice(0, 2) : []);
      const toMessage = (result: PromiseSettledResult<ContentRecord[]>) =>
        result.status === 'rejected' ? result.reason instanceof Error ? result.reason.message : 'Could not load this section.' : undefined;
      setErrors({ lessons: toMessage(results[0]), broadcasts: toMessage(results[1]), community: toMessage(results[2]) });
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const firstName = user.name.split(/\s+/)[0] || 'Friend';
  return (
    <div className="page-stack">
      <section className="greeting-row">
        <div><span className="eyebrow">WELCOME TO YOUR CITY</span><h1>Peace be with you,<br /><em>{firstName}</em></h1></div>
      </section>

      <section className="daily-card">
        <div className="daily-copy">
          <span className="pill-label">DAILY TEACHING</span>
          <h2>Grow in the Word.<br /><em>Walk in understanding.</em></h2>
          <p>Explore teachings and learning published by your city.</p>
          <Link to="/module/visitor-class" className="light-button">Explore lessons <ArrowRight size={16} /></Link>
        </div>
        <div className="daily-emblem" aria-hidden="true"><BookOpen size={48} strokeWidth={1.1} /></div>
      </section>

      <section>
        <div className="section-title"><div><span className="eyebrow">YOUR JOURNEY</span><h2>Quick access</h2></div><Link to="/learn" className="text-link">See all <ChevronRight size={16} /></Link></div>
        <div className="quick-grid">
          <QuickLink to="/module/visitor-class" icon={<BookOpen />} title="Visitor Class" detail="Lessons & notes" />
          <QuickLink to="/module/estates" icon={<Building2 />} title="26 Estates" detail="Find your estate" />
          <QuickLink to="/module/schools" icon={<GraduationCap />} title="Schools" detail="Learning levels" />
          <QuickLink to="/module/coins" icon={<Coins />} title="Coins" detail="Wallet activity" />
        </div>
      </section>

      <section>
        <div className="section-title"><div><span className="eyebrow">KEEP LEARNING</span><h2>Recent lessons</h2></div><Link to="/module/visitor-class" className="text-link">All lessons <ChevronRight size={16} /></Link></div>
        <BackendItems items={lessons} loading={loading} error={errors.lessons} />
      </section>

      <section>
        <div className="section-title"><div><span className="eyebrow">WATCH TOGETHER</span><h2>Latest broadcast</h2></div><Link to="/broadcast" className="text-link">Open <ChevronRight size={16} /></Link></div>
        {loading ? <LoadingState /> : errors.broadcasts ? <ErrorState message={errors.broadcasts} /> : broadcasts.length ? <Link className="broadcast-preview" to="/broadcast"><CirclePlay size={38} /><span>{String(broadcasts[0].title || broadcasts[0].name || 'Watch latest broadcast')}</span><ArrowRight size={18} /></Link> : <EmptyForHome title="No broadcasts yet" />}
      </section>

      <section>
        <div className="section-title"><div><span className="eyebrow">CITY LIFE</span><h2>Community</h2></div><Link to="/community" className="text-link">Join in <ChevronRight size={16} /></Link></div>
        <BackendItems items={community} loading={loading} error={errors.community} />
      </section>
      <p className="home-verse"><Heart size={15} /> THE LAMB AND HIS 144,000 · REVELATION 14:1–5</p>
    </div>
  );
}

function QuickLink({ to, icon, title, detail }: { to: string; icon: ReactNode; title: string; detail: string }) {
  return <Link className="quick-card" to={to}><span>{icon}</span><strong>{title}</strong><small>{detail}</small></Link>;
}

function BackendItems({ items, loading, error }: { items: ContentRecord[]; loading: boolean; error?: string }) {
  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!items.length) return <EmptyForHome title="No content published yet" />;
  return <div className="content-list">{items.map((item, index) => <ContentCard key={String(item.id || item.title || index)} item={item} />)}</div>;
}

function EmptyForHome({ title }: { title: string }) {
  return <div className="soft-empty"><Radio size={19} /><span>{title}</span></div>;
}
