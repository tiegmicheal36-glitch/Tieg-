import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { modules, schoolNames } from '../constants/modules';

export function LearningScreen() {
  const groups = ['Learn', 'City services', 'Connect'];
  return (
    <div className="page-stack">
      <div className="page-heading"><span className="eyebrow">LEARN AT YOUR PACE</span><h1>Learning centre</h1><p>Explore lessons, classes, schools and city pathways.</p></div>
      {groups.map((group) => <section className="learning-group" key={group}>
        <div className="section-title"><div><span className="eyebrow">{group.toUpperCase()}</span><h2>{group === 'Learn' ? 'Learning pathways' : group}</h2></div></div>
        <div className="module-list">{modules.filter((item) => item.group === group).map((item) => {
          const Icon = item.icon;
          return <Link to={`/module/${item.slug}`} className="module-tile" key={item.slug}><span className="module-icon"><Icon size={21} /></span><span className="module-tile-copy"><strong>{item.title}</strong><small>{item.description}</small></span><ArrowUpRight size={17} className="muted-icon" /></Link>;
        })}</div>
      </section>)}
      <section className="learning-levels">
        <div className="section-title"><div><span className="eyebrow">TEN LEARNING LEVELS</span><h2>City schools</h2></div></div>
        <div className="school-chips">{schoolNames.map((school, index) => <Link to="/module/schools" className="school-chip" key={school}><span>{String(index + 1).padStart(2, '0')}</span>{school}</Link>)}</div>
      </section>
    </div>
  );
}
