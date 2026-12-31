import { AlertCircle, BookOpen, LoaderCircle } from 'lucide-react';

export function LoadingState({ label = 'Loading your city…' }: { label?: string }) {
  return <div className="state-panel" role="status"><LoaderCircle className="spinner" size={25} /><span>{label}</span></div>;
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="state-panel state-error" role="alert">
      <AlertCircle size={23} />
      <span>{message}</span>
      {onRetry && <button className="text-button" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function EmptyState({ title = 'Nothing here yet', detail = 'Published content will appear here.' }: { title?: string; detail?: string }) {
  return <div className="state-panel"><BookOpen size={23} /><strong>{title}</strong><span>{detail}</span></div>;
}
