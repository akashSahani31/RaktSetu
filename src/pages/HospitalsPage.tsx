import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  ExternalLink,
  List,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Navigation,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { FACILITY_CATEGORIES, INDIAN_STATES } from '../config/constants';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { LeafletMap, MapMarkerItem } from '../components/LeafletMap';
import { RaktSetuService } from '../services/raktsetuService';

export const HospitalsPage: React.FC = () => {
  const { t } = useTranslation();
  const { facilities } = useAppData();
  const { addToast } = useToast();

  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [category, setCategory] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  const integrations = RaktSetuService.getOfficialIntegrations();

  const filtered = useMemo(() => {
    return facilities.filter((f) => {
      if (stateFilter && f.state !== stateFilter) return false;
      if (category && f.category !== category) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !f.name.toLowerCase().includes(q) &&
          !f.city.toLowerCase().includes(q) &&
          !f.district.toLowerCase().includes(q) &&
          !f.pincode.includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [facilities, query, stateFilter, category]);

  const markers: MapMarkerItem[] = [
    ...(userCoords
      ? [{ id: 'me', title: 'Your Location', subtitle: 'Shared with consent', lat: userCoords.lat, lng: userCoords.lng, type: 'user' as const }]
      : []),
    ...filtered.map((f) => ({
      id: f.id,
      title: f.name,
      subtitle: `${f.city}, ${f.state} · ${f.operatingHours}`,
      lat: f.lat,
      lng: f.lng,
      badge: f.verificationStatus === 'verified' ? 'Directory Verified (Demo)' : 'Pending',
      type: 'facility' as const,
    })),
  ];

  const handleLocate = async () => {
    try {
      const coords = await RaktSetuService.requestUserLocation();
      setUserCoords(coords);
      setViewMode('map');
      addToast('Location detected', 'Showing your position on the map.', 'success');
    } catch {
      addToast('Location unavailable', 'Please allow permission or search by city/PIN.', 'warning');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63950]/35 bg-[#E63950]/12 px-3 py-1 text-xs font-semibold text-[#FF8FA3]">
          <Building2 className="h-3.5 w-3.5" /> India Healthcare Directory (Demo)
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
          {t('pages.hospitalsTitle')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#92929D] sm:text-base">
          {t('pages.hospitalsSubtitle')}
        </p>
      </div>

      {/* Filters */}
      <div className="glass mt-6 rounded-3xl p-5">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#92929D]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hospital name, city, district, or PIN code"
              className="w-full rounded-xl border border-white/10 bg-[#09090D] py-2.5 pl-9 pr-3 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            />
          </div>
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
          >
            <option value="">All States</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
          >
            <option value="">All Categories</option>
            {FACILITY_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <span className="text-xs text-[#92929D]">Showing {filtered.length} sample facilities across India</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleLocate}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#FF8FA3]"
            >
              <LocateFixed className="h-3.5 w-3.5" /> Near Me
            </button>
            <div className="inline-flex rounded-full border border-white/12 bg-[#09090D] p-0.5">
              <button
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                  viewMode === 'list' ? 'bg-[#E63950] text-white' : 'text-[#92929D]'
                }`}
              >
                <List className="h-3.5 w-3.5" /> List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                  viewMode === 'map' ? 'bg-[#E63950] text-white' : 'text-[#92929D]'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" /> Map
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-6">
        {viewMode === 'map' ? (
          <LeafletMap markers={markers} heightClass="h-[520px]" />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((f) => (
              <div key={f.id} className="glass flex flex-col justify-between rounded-3xl p-5 transition hover:border-[#FF355E]/45">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-white/8 px-2.5 py-1 text-[10px] font-semibold uppercase text-[#FF8FA3]">
                      {FACILITY_CATEGORIES.find((c) => c.value === f.category)?.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                        f.verificationStatus === 'verified' ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {f.verificationStatus === 'verified' ? 'Sample Verified' : 'Pending'}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-white">{f.name}</h3>
                  <p className="mt-1 flex items-start gap-1.5 text-xs text-[#92929D]">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF8FA3]" />
                    <span>{f.address}</span>
                  </p>
                  <p className="mt-2 text-xs text-white/75">{f.operatingHours}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {f.services.slice(0, 3).map((s) => (
                      <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-[#92929D]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/8 pt-4">
                  <a
                    href={`https://www.openstreetmap.org/directions?to=${f.lat},${f.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#92929D] hover:text-white"
                  >
                    <Navigation className="h-3.5 w-3.5" /> Directions
                  </a>
                  <Link
                    to={`/hospitals/${f.id}`}
                    className="rounded-full bg-[#E63950]/18 px-4 py-1.5 text-xs font-semibold text-[#FF8FA3] transition hover:bg-[#E63950] hover:text-white"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* External Integration Architecture */}
      <div className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">
          Official Ecosystem & Integration Readiness
        </h2>
        <p className="mt-1 text-sm text-[#92929D]">
          RaktSetu never scrapes protected portals or pretends unlinked hospitals are live.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {integrations.map((intg) => (
            <div key={intg.id} className="glass-crimson flex flex-col justify-between rounded-3xl p-5">
              <div>
                <span className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#FF8FA3]">
                  {intg.status}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{intg.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#F8F8FA]/80">{intg.purpose}</p>
                <p className="mt-2 text-[11px] text-[#92929D]">{intg.note}</p>
              </div>
              <a
                href={intg.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8FA3] hover:underline"
              >
                Visit Official Site <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
