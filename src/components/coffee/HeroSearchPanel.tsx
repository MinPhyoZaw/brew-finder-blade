import { MapPin, Search, X } from 'lucide-react';
import type { LocationError, UserLocation } from '../../types/restaurant';
import { FilterChips } from './FilterChips';

export interface HeroSearchPanelProps {
  search: string; onSearchChange: (value: string) => void;
  township: string; townships: string[]; onTownshipChange: (value: string) => void;
  activeFilter: string | null; onFilterChange: (value: string | null) => void;
  nearMeActive: boolean; location?: UserLocation | null; locationLoading: boolean;
  locationError?: LocationError | null; onNearMe: () => void;
}

export function HeroSearchPanel(props: HeroSearchPanelProps) {
  return <div className="min-w-0">
    <h1 className="editorial-title hero-title">Find your kind of <em>coffee spot.</em></h1>
    <p className="hero-description">Discover the best cafés in Yangon, from cozy hideaways to vibrant coffee spots across the city.</p>
    <div className="hero-search">
      <label className="hero-search-field">
        <Search size={21} aria-hidden="true" className="shrink-0 text-[#766A60]" />
        <span className="sr-only">Search cafés</span>
        <input data-testid="coffee-search-input" value={props.search} onChange={(event) => props.onSearchChange(event.target.value)} placeholder="Search cafés..." />
        {props.search && <button type="button" aria-label="Clear search" onClick={() => props.onSearchChange('')} className="icon-button shrink-0"><X size={17} /></button>}
      </label>
      <select aria-label="Select township" value={props.township} onChange={(event) => props.onTownshipChange(event.target.value)}>
        <option value="all">All townships</option>{props.townships.map((township) => <option key={township}>{township}</option>)}
      </select>
      <button onClick={props.onNearMe} disabled={props.nearMeActive && props.locationLoading} aria-pressed={props.nearMeActive} className="button-primary hero-near-me">
        <MapPin size={18} aria-hidden="true" />
        {props.nearMeActive && props.locationLoading ? 'Finding you…' : props.nearMeActive && props.location ? 'Nearest first' : 'Near me'}
      </button>
    </div>
    {props.nearMeActive && props.locationError && <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{props.locationError.message}</p>}
    <FilterChips active={props.activeFilter} onChange={props.onFilterChange} />
  </div>;
}
