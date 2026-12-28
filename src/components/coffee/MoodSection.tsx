import type { CoffeeShop } from '../../types/restaurant';
import { FALLBACK_CAFE_IMAGES, getCoffeeShopImage } from '../../utils/coffeeShopImages';
import { matchesCoffeeShopFilters } from '../../utils/coffeeShopFilters';
import { MoodCard } from './MoodCard';
import { SectionHeader } from './SectionHeader';

const MOODS = [
  { key: 'study_spot', label: 'Work & study', fallback: 1 },
  { key: 'group_hangout', label: 'Catch up', fallback: 0 },
  { key: 'relax_chill', label: 'Slow mornings', fallback: 3 },
  { key: 'outdoor', label: 'Outdoor escapes', fallback: 2 },
  { key: 'first_date', label: 'First date', fallback: 0 },
  { key: 'photograph', label: 'Photography', fallback: 2 },
  { key: 'family', label: 'Family time', fallback: 1 },
];
export interface MoodSectionProps { shops: CoffeeShop[]; activeFilter: string | null; onSelect: (filter: string) => void; }
export function MoodSection({ shops, activeFilter, onSelect }: MoodSectionProps) {
  return <section id="collections" className="page-shell home-section">
    <SectionHeader title="Discover by mood" />
    <div className="mood-grid">{MOODS.map(({ key, label, fallback }) => {
      const match = shops.find((shop) => matchesCoffeeShopFilters(shop, { search: '', township: 'all', activeFilter: key }) && shop.images?.length);
      return <MoodCard key={key} label={label} image={match ? getCoffeeShopImage(match) : FALLBACK_CAFE_IMAGES[fallback]} selected={activeFilter === key} onSelect={() => onSelect(key)} />;
    })}</div>
  </section>;
}
