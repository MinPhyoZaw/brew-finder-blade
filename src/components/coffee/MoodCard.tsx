import { FALLBACK_CAFE_IMAGES } from '../../utils/coffeeShopImages';
export interface MoodCardProps { label: string; image: string; selected: boolean; onSelect: () => void; }
export function MoodCard({ label, image, selected, onSelect }: MoodCardProps) {
  return <button onClick={onSelect} className="mood-card group" aria-pressed={selected} aria-label={`Browse cafés for ${label}`}>
    <img src={image} alt="" loading="lazy" width="400" height="200" onError={(event) => { if (event.currentTarget.getAttribute('src') !== FALLBACK_CAFE_IMAGES[0]) event.currentTarget.src = FALLBACK_CAFE_IMAGES[0]; }} />
    <span className="mood-overlay" />
    <span className="mood-label editorial-title">{label}</span>
  </button>;
}
