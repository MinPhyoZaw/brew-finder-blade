import { useEffect, useRef, useState } from 'react';
import { Bell, Heart, Home, LogOut, MapPin, User as UserIcon } from 'lucide-react';
import type { User } from '../../types/auth';

export type NavigationSection = 'discover' | 'map' | 'collections' | 'wishlist';
export interface SiteNavbarProps {
  user: User | null; activeSection: NavigationSection;
  onSignIn: () => void; onSignOut: () => void;
  onHome: () => void; onMap: () => void; onCollections: () => void; onWishlist: () => void;
}

export function SiteNavbar({ user, activeSection, onSignIn, onSignOut, onHome, onMap, onCollections, onWishlist }: SiteNavbarProps) {
  const [profile, setProfile] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLElement>(null);
  const closeMenus = () => { setProfile(false); setNotifications(false); };
  useEffect(() => {
    const close = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !mobileRef.current?.contains(target)) { setProfile(false); setNotifications(false); }
    };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setProfile(false); setNotifications(false); } };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', escape); };
  }, []);
  const account = () => {
    setNotifications(false);
    if (user) setProfile((value) => !value);
    else { closeMenus(); onSignIn(); }
  };
  const navigate = (action: () => void) => { closeMenus(); action(); };
  return <>
    <header className="editorial-header">
      <nav className="page-shell editorial-nav" aria-label="Main navigation">
        <button onClick={() => navigate(onHome)} className="brand-link">
          <img src="/brew-logo.png" alt="" width="40" height="40" /><span className="editorial-title">brew finder.</span>
        </button>
        <div className="desktop-nav">
          {([{ key: 'discover', title: 'Discover', action: onHome }, { key: 'map', title: 'Map', action: onMap }, { key: 'collections', title: 'Collections', action: onCollections }] as const).map(({ key, title, action }) =>
            <button key={key} aria-current={activeSection === key ? 'page' : undefined} onClick={() => navigate(action)}>{title}</button>)}
        </div>
        <div ref={menuRef} className="relative flex shrink-0 items-center gap-0 sm:gap-1">
          <button onClick={() => navigate(onWishlist)} aria-label="Open wishlist" className="editorial-icon"><Heart size={23} /></button>
          <button aria-label="Notifications" aria-expanded={notifications} onClick={() => { setNotifications((value) => !value); setProfile(false); }} className="editorial-icon hidden md:grid"><Bell size={20} /></button>
          <button onClick={account} aria-label={user ? 'Open account menu' : 'Sign in'} aria-expanded={user ? profile : undefined} className="account-button">
            {user ? <span className="account-initial">{user.name?.charAt(0).toUpperCase() || 'U'}</span> : <><span className="hidden md:inline">Sign in</span><UserIcon size={23} className="md:hidden" /></>}
          </button>
          {notifications && <div className="nav-popover"><p className="font-bold">Notifications</p><p className="mt-2 text-sm text-[#6F675F]">You’re all caught up.</p></div>}
          {profile && user && <div className="nav-popover">
            <div className="border-b border-[#EAE3D8] px-2 pb-3"><p className="truncate font-bold">{user.name}</p><p className="truncate text-xs text-[#6F675F]">{user.email}</p></div>
            <button className="menu-item mt-1" onClick={() => navigate(onWishlist)}><Heart />My wishlist</button>
            <button className="menu-item md:hidden" onClick={() => { setProfile(false); setNotifications(true); }}><Bell />Notifications</button>
            <button className="menu-item text-red-700" onClick={() => navigate(onSignOut)}><LogOut />Log out</button>
          </div>}
        </div>
      </nav>
    </header>
    <nav ref={mobileRef} className="mobile-bottom-nav" aria-label="Mobile navigation">
      {([{ key: 'discover', label: 'Discover', Icon: Home, action: onHome }, { key: 'map', label: 'Map', Icon: MapPin, action: onMap }, { key: 'wishlist', label: 'Wishlist', Icon: Heart, action: onWishlist }] as const).map(({ key, label, Icon, action }) =>
        <button key={key} aria-current={activeSection === key || (key === 'discover' && activeSection === 'collections') ? 'page' : undefined} onClick={() => navigate(action)}><Icon size={23} aria-hidden="true" />{label}</button>)}
      <button aria-expanded={profile} onClick={account}><UserIcon size={23} aria-hidden="true" />Profile</button>
    </nav>
  </>;
}
