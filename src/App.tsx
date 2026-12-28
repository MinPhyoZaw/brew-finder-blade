import { useEffect, useState } from 'react';
import { AuthModal } from './components/auth/AuthModal';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteNavbar, type NavigationSection } from './components/layout/SiteNavbar';
import { PwaInstallBanner } from './components/layout/PwaInstallBanner';
import { CoffeeShopList } from './components/RestaurantList';
import { WishlistView } from './components/WishlistView';
import { useAuth } from './hooks/useAuth';
import { useGeolocation } from './hooks/useGeolocation';

function App() {
  const { user, signOut } = useAuth();
  const { location, loading: locationLoading, error: locationError, refetch } = useGeolocation();
  const [authOpen, setAuthOpen] = useState(false);
  const [view, setView] = useState<NavigationSection>('discover');
  const [navigationCount, setNavigationCount] = useState(0);

  const navigate = (section: NavigationSection) => {
    if (section === 'wishlist' && !user) { setAuthOpen(true); return; }
    setView(section);
    setNavigationCount((count) => count + 1);
  };
  const navigateHome = () => navigate('discover');
  const isWishlist = view === 'wishlist' && Boolean(user);
  useEffect(() => {
    if (navigationCount === 0) return;
    if (view === 'discover' || view === 'wishlist') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.getElementById(view)?.scrollIntoView({ behavior: 'smooth' });
  }, [view, navigationCount]);

  return <div className="brew-app min-h-screen bg-[#FAF7F0] text-[#4A2D1F]">
    <SiteNavbar user={user} activeSection={isWishlist ? 'wishlist' : view === 'wishlist' ? 'discover' : view} onSignIn={() => setAuthOpen(true)} onSignOut={async () => { await signOut(); navigateHome(); }} onHome={navigateHome} onMap={() => navigate('map')} onCollections={() => navigate('collections')} onWishlist={() => navigate('wishlist')} />
    <main>
      {isWishlist && user
        ? <div className="page-shell min-h-[70vh] py-6 sm:py-10"><button onClick={navigateHome} className="mb-4 min-h-11 text-sm font-bold text-[#28613E] sm:mb-6">← Back to discover</button><WishlistView user={user} /></div>
        : <CoffeeShopList user={user} location={location} locationLoading={locationLoading} locationError={locationError} onRequestLocation={refetch} />}
    </main>
    {!isWishlist && <><PwaInstallBanner /><SiteFooter onHome={navigateHome} /></>}
    <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
  </div>;
}
export default App;
