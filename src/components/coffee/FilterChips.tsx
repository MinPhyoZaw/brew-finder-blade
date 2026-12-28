import { Clock, Leaf, Sparkles, VolumeX, Wifi } from 'lucide-react';

export interface FilterChipsProps { active: string | null; onChange: (value: string | null) => void; }
const FILTERS = [
  { key: 'open', label: 'Open now', Icon: Clock },
  { key: 'wifi', label: 'Wi-Fi', Icon: Wifi },
  { key: 'quiet', label: 'Quiet', Icon: VolumeX },
  { key: 'outdoor', label: 'Outdoor', Icon: Leaf },
  { key: 'specialty', label: 'Specialty coffee', Icon: Sparkles },
];

export function FilterChips({ active, onChange }: FilterChipsProps) {
  return <div className="no-scrollbar mt-3 flex w-full min-w-0 gap-2 overflow-x-auto py-1" aria-label="Quick filters">
    {FILTERS.map(({ key, label, Icon }) => <button key={key} aria-pressed={active === key} onClick={() => onChange(active === key ? null : key)} className={`filter-chip ${active === key ? 'filter-chip-active' : ''}`}><Icon className="h-4 w-4" aria-hidden="true" />{label}</button>)}
  </div>;
}
