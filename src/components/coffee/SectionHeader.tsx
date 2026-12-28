import { ArrowRight } from 'lucide-react';
export interface SectionHeaderProps { title: string; text?: string; action?: string; onAction?: () => void; }
export function SectionHeader({ title, text, action, onAction }: SectionHeaderProps) {
  return <div className="section-heading">
    <div className="min-w-0"><h2 className="editorial-title">{title}</h2>{text && <p className="mt-1 text-sm text-[#6F675F]">{text}</p>}</div>
    {action && <button onClick={onAction} className="section-action">{action}<ArrowRight size={17} aria-hidden="true" /></button>}
  </div>;
}
