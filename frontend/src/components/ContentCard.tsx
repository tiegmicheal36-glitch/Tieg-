import { BookOpen, ChevronRight } from 'lucide-react';

export type ContentRecord = Record<string, unknown>;

function text(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

export function ContentCard({ item }: { item: ContentRecord }) {
  const title = text(item.title) || text(item.name) || 'City update';
  const detail = text(item.description) || text(item.body) || text(item.status);
  const media = text(item.thumbnailUrl) || text(item.imageUrl) || text(item.coverUrl);
  return (
    <article className="content-card">
      {media && <img className="content-image" src={media} alt="" loading="lazy" />}
      <div className="content-icon"><BookOpen size={18} /></div>
      <div className="content-card-copy">
        <strong>{title}</strong>
        {detail && <p>{detail}</p>}
      </div>
      <ChevronRight size={18} className="muted-icon" />
    </article>
  );
}
