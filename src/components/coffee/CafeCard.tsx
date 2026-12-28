import { Heart, MapPin, Star } from 'lucide-react';
import type { CoffeeShop } from '../../types/restaurant';
import { formatDistance } from '../../utils/coffeeShopDistance';
import { FALLBACK_CAFE_IMAGES, getCoffeeShopImage } from '../../utils/coffeeShopImages';

export interface CafeCardProps { shop: CoffeeShop; favorite: boolean; canFavorite: boolean; onFavorite: () => void; onOpen: () => void; }
export function CafeCard({ shop, favorite, canFavorite, onFavorite, onOpen }: CafeCardProps) {
  return <article className="cafe-card">
    <button type="button" className="cafe-card-link" onClick={onOpen} aria-label={`View ${shop.name}`}>
      <div className="cafe-card-photo">
        <img src={getCoffeeShopImage(shop)} alt="" loading="lazy" width="520" height="300" onError={(event) => { if (event.currentTarget.getAttribute('src') !== FALLBACK_CAFE_IMAGES[3]) event.currentTarget.src = FALLBACK_CAFE_IMAGES[3]; }} />
      </div>
      <div className="cafe-card-body">
        <h3 className="editorial-title">{shop.name}</h3>
        <div className="cafe-card-meta">
          <span className="cafe-card-location"><MapPin size={15} className="shrink-0" aria-hidden="true" /><span>{shop.provision || shop.address}</span></span>
          <span className="cafe-card-rating"><Star size={15} className="fill-[#28613E] text-[#28613E]" aria-hidden="true" />{shop.rating || 'New'}{typeof shop.ratingCount === 'number' && shop.ratingCount > 0 && <span className="font-normal">({shop.ratingCount})</span>}</span>
        </div>
        {shop.distance != null && <p className="mt-1 text-xs text-[#6F675F]">{formatDistance(shop.distance)} away</p>}
      </div>
    </button>
    <button type="button" disabled={!canFavorite} onClick={onFavorite} aria-pressed={favorite} aria-label={`${favorite ? 'Remove' : 'Add'} ${shop.name} ${favorite ? 'from' : 'to'} wishlist`} title={!canFavorite ? 'Sign in to save cafés' : undefined} className="cafe-favorite"><Heart size={20} className={favorite ? 'fill-[#B5663D] text-[#B5663D]' : ''} /></button>
  </article>;
}
