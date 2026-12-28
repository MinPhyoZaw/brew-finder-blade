import { FALLBACK_CAFE_IMAGES } from '../../utils/coffeeShopImages';

export function HeroCafeCollage() {
  return <figure className="hero-photo">
    <img className="hero-photo-main" src="/images/yangon-cafe-hero.webp" alt="Sunlit café interior with lush greenery and warm timber furniture" width="1200" height="800" fetchPriority="high" />
    <img className="hero-photo-inset" src={FALLBACK_CAFE_IMAGES[3]} alt="A freshly prepared coffee" width="240" height="160" />
  </figure>;
}
