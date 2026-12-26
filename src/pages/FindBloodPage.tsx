import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  CheckCircle2,
  Clock,
  Droplet,
  Filter,
  List,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { BLOOD_GROUPS, INDIAN_STATES } from '../config/constants';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { BloodGroup, UrgencyLevel } from '../types';
import { LeafletMap, MapMarkerItem } from '../components/LeafletMap';
import { Modal } from '../components/Modal';
import { RaktSetuService, calculateDistanceKm } from '../services/raktsetuService';

type ResultTab = 'all' | 'confirmed' | 'potential' | 'banks';

export const FindBloodPage: React.FC = () => {
  const { t } = useTranslation();
  const { donors, facilities, addRequest } = useAppData();
  const { addToast } = useToast();
  const [searchParams] = useSearchParams();

  const initialGroup = (searchParams.get('group') as BloodGroup) || '';

  const [bloodGroup, setBloodGroup] = useState<string>(initialGroup);
  const [stateFilter, setStateFilter] = useState<string>('');
  const [query, setQuery] = useState<string>('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('urgent');
  const [requiredDate, setRequiredDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [activeTab, setActiveTab] = useState<ResultTab>('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [sortBy, setSortBy] = useState<'relevance' | 'recent' | 'distance'>('relevance');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [contactTarget, setContactTarget] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // Request Form State
  const [reqForm, setReqForm] = useState({
    patientName: '',
    bloodGroup: (initialGroup || 'O+') as BloodGroup,
    hospitalName: '',
    hospitalLocation: '',
    state: 'Karnataka',
    city: '',
    pincode: '',
    unitsRequired: 1,
    requiredDate: new Date().toISOString().slice(0, 10),
    urgency: 'urgent' as UrgencyLevel,
    contactPerson: '',
    contactNumber: '',
    notes: '',
  });

  const handleUseLocation = async () => {
    setLocating(true);
    try {
      const coords = await RaktSetuService.requestUserLocation();
      setUserCoords(coords);
      setSortBy('distance');
      addToast('Location detected', 'Sorting demo results by approximate distance.', 'success');
    } catch {
      addToast(
        'Location permission denied',
        'You can still filter manually by state, city, or PIN code.',
        'warning'
      );
    } finally {
      setLocating(false);
    }
  };

  const filteredDonors = useMemo(() => {
    return donors
      .filter((d) => {
        if (bloodGroup && d.bloodGroup !== bloodGroup) return false;
        if (stateFilter && d.state !== stateFilter) return false;
        if (query) {
          const q = query.toLowerCase();
          if (
            !d.city.toLowerCase().includes(q) &&
            !d.locality.toLowerCase().includes(q) &&
            !d.pincode.includes(q) &&
            !d.displayName.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        if (activeTab === 'confirmed' && d.listingType !== 'recently_confirmed') return false;
        if (activeTab === 'potential' && d.listingType !== 'registered_potential') return false;
        if (activeTab === 'banks') return false;
        return true;
      })
      .map((d) => ({
        ...d,
        distanceKm: userCoords ? calculateDistanceKm(userCoords.lat, userCoords.lng, d.lat, d.lng) : undefined,
      }));
  }, [donors, bloodGroup, stateFilter, query, activeTab, userCoords]);

  const filteredBanks = useMemo(() => {
    if (activeTab === 'confirmed' || activeTab === 'potential') return [];
    return facilities
      .filter((f) => {
        if (stateFilter && f.state !== stateFilter) return false;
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
      })
      .map((f) => ({
        ...f,
        distanceKm: userCoords ? calculateDistanceKm(userCoords.lat, userCoords.lng, f.lat, f.lng) : undefined,
      }));
  }, [facilities, stateFilter, query, activeTab, userCoords]);

  const combinedResults = useMemo(() => {
    const donorItems = filteredDonors.map((d) => ({ kind: 'donor' as const, id: d.id, data: d, distanceKm: d.distanceKm }));
    const bankItems = filteredBanks.map((b) => ({ kind: 'bank' as const, id: b.id, data: b, distanceKm: b.distanceKm }));
    const list = [...donorItems, ...bankItems];

    if (sortBy === 'distance' && userCoords) {
      list.sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
    } else if (sortBy === 'recent') {
      list.sort((a, b) => {
        const aScore = a.kind === 'donor' && a.data.listingType === 'recently_confirmed' ? 0 : 1;
        const bScore = b.kind === 'donor' && b.data.listingType === 'recently_confirmed' ? 0 : 1;
        return aScore - bScore;
      });
    }
    return list;
  }, [filteredDonors, filteredBanks, sortBy, userCoords]);

  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(combinedResults.length / perPage));
  const pagedResults = combinedResults.slice((page - 1) * perPage, page * perPage);

  const mapMarkers: MapMarkerItem[] = [
    ...(userCoords
      ? [{ id: 'user', title: 'Your Location', subtitle: 'Shared with explicit consent', lat: userCoords.lat, lng: userCoords.lng, type: 'user' as const }]
      : []),
    ...filteredDonors.map((d) => ({
      id: d.id,
      title: `${d.bloodGroup} · ${d.displayName}`,
      subtitle: `${d.locality}, ${d.city} (${d.listingType === 'recently_confirmed' ? 'Recently Confirmed — Demo' : 'Registered Potential'})`,
      lat: d.lat,
      lng: d.lng,
      badge: d.listingType === 'recently_confirmed' ? 'Confirmed (Demo)' : 'Potential Donor',
      type: 'donor' as const,
    })),
    ...filteredBanks.map((b) => ({
      id: b.id,
      title: b.name,
      subtitle: `${b.city}, ${b.state} · ${b.operatingHours}`,
      lat: b.lat,
      lng: b.lng,
      badge: 'Blood Bank Directory (Demo)',
      type: 'facility' as const,
    })),
  ];

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqForm.patientName.trim() || !reqForm.hospitalName.trim() || !reqForm.city.trim()) {
      addToast('Missing details', 'Please fill patient name, hospital, and city.', 'error');
      return;
    }

    const initials = reqForm.patientName
      .trim()
      .split(/\s+/)
      .map((s) => s[0]?.toUpperCase())
      .join('.')
      .slice(0, 5);

    const created = addRequest({
      patientInitials: initials || 'PT',
      bloodGroup: reqForm.bloodGroup,
      unitsRequired: Number(reqForm.unitsRequired),
      hospitalName: reqForm.hospitalName,
      hospitalLocation: reqForm.hospitalLocation || `${reqForm.city}, ${reqForm.state}`,
      state: reqForm.state,
      city: reqForm.city,
      pincode: reqForm.pincode || '000000',
      requiredDate: reqForm.requiredDate,
      urgency: reqForm.urgency,
      contactPersonMasked: `${reqForm.contactPerson || 'Family Desk'} (Masked in public view)`,
      notes: reqForm.notes,
      isEmergency: reqForm.urgency === 'critical',
    });

    setRequestModalOpen(false);
    addToast(
      `Request ${created.id} submitted (Demo)`,
      'Track verification status inside the Emergency Help Center.',
      'success'
    );
    setReqForm({
      ...reqForm,
      patientName: '',
      hospitalName: '',
      hospitalLocation: '',
      city: '',
      pincode: '',
      contactPerson: '',
      contactNumber: '',
      notes: '',
    });
  };

  const resetFilters = () => {
    setBloodGroup('');
    setStateFilter('');
    setQuery('');
    setActiveTab('all');
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63950]/35 bg-[#E63950]/12 px-3 py-1 text-xs font-semibold text-[#FF8FA3]">
            <Droplet className="h-3.5 w-3.5" /> Pan-India Directory Search (Demo)
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {t('pages.findBloodTitle')}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#92929D] sm:text-base">
            {t('pages.findBloodSubtitle')}
          </p>
        </div>

        <button
          onClick={() => setRequestModalOpen(true)}
          className="btn-blood inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
        >
          <Send className="h-4 w-4" /> Submit Blood Request
        </button>
      </div>

      {/* Transparency Banner */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-[#111116]/80 p-4 text-xs sm:grid-cols-3">
        <div className="flex items-start gap-2.5">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#92929D]" />
          <div>
            <p className="font-semibold text-white">1. Registered Potential Donors</p>
            <p className="text-[#92929D]">Registration is NOT proof of current availability.</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <div>
            <p className="font-semibold text-white">2. Recently Confirmed Availability</p>
            <p className="text-[#92929D]">Donors who recently opted in (still confirm via call/centre).</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8FA3]" />
          <div>
            <p className="font-semibold text-white">3. Blood-Bank Directory Listing</p>
            <p className="text-[#92929D]">Sample directory snapshot — verify live stock on e-RaktKosh.</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Panel */}
      <div className="glass mt-6 rounded-3xl p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label className="mb-1 block text-[11px] font-medium text-[#92929D]">
              City, District, Locality, or PIN code
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#92929D]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="e.g. Bengaluru, Parel, 560038"
                className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-[#92929D]/60 focus:border-[#FF355E] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-[#92929D]">Blood Group</label>
            <select
              value={bloodGroup}
              onChange={(e) => {
                setBloodGroup(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            >
              <option value="">All Groups</option>
              {BLOOD_GROUPS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-[#92929D]">State</label>
            <select
              value={stateFilter}
              onChange={(e) => {
                setStateFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            >
              <option value="">All States</option>
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-[#92929D]">Required Date</label>
            <input
              type="date"
              value={requiredDate}
              onChange={(e) => setRequiredDate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-[#92929D]">Urgency</label>
            <select
              value={urgency}
              onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            >
              <option value="routine">Routine</option>
              <option value="urgent">Urgent</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `All (${combinedResults.length})`],
                ['confirmed', 'Recently Confirmed'],
                ['potential', 'Potential Donors'],
                ['banks', 'Blood Banks'],
              ] as [ResultTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => {
                  setActiveTab(key);
                  setPage(1);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === key
                    ? 'bg-[#E63950] text-white'
                    : 'border border-white/10 bg-white/[0.03] text-[#92929D] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleUseLocation}
              disabled={locating}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#FF8FA3] transition hover:bg-white/[0.08]"
            >
              <LocateFixed className="h-3.5 w-3.5" />
              {locating ? 'Locating...' : t('common.useMyLocation')}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort results"
              className="rounded-full border border-white/12 bg-[#09090D] px-3 py-1.5 text-xs text-white focus:outline-none"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="recent">Sort: Recently Confirmed</option>
              <option value="distance">Sort: Nearest First</option>
            </select>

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

      {/* Results Area */}
      <div className="mt-6">
        {viewMode === 'map' ? (
          <LeafletMap markers={mapMarkers} heightClass="h-[520px]" />
        ) : pagedResults.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center">
            <Filter className="mx-auto h-10 w-10 text-[#92929D]" />
            <h3 className="mt-4 font-display text-xl font-bold text-white">No matching directory records</h3>
            <p className="mt-2 text-sm text-[#92929D]">
              Try clearing your filters or submit a blood request so verified coordinators can assist.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={resetFilters}
                className="rounded-full border border-white/15 px-5 py-2 text-xs font-semibold text-white hover:bg-white/[0.06]"
              >
                Reset Filters
              </button>
              <button
                onClick={() => setRequestModalOpen(true)}
                className="btn-blood rounded-full px-5 py-2 text-xs font-semibold text-white"
              >
                Submit Blood Request
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pagedResults.map((item) =>
              item.kind === 'donor' ? (
                <div key={item.id} className="glass flex flex-col justify-between rounded-3xl p-5 transition hover:border-[#FF355E]/40">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E63950]/18 font-display text-xl font-extrabold text-[#FF8FA3] ring-1 ring-[#E63950]/35">
                        {item.data.bloodGroup}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          item.data.listingType === 'recently_confirmed'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-white/8 text-[#92929D] border border-white/10'
                        }`}
                      >
                        {item.data.listingType === 'recently_confirmed' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {item.data.listingType === 'recently_confirmed'
                          ? 'Confirmed (Demo)'
                          : 'Potential Donor'}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {item.data.displayName}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#92929D]">
                      <MapPin className="h-3.5 w-3.5 text-[#FF8FA3]" />
                      {item.data.locality}, {item.data.city} ({item.data.pincode})
                      {item.distanceKm !== undefined && ` · ~${item.distanceKm} km`}
                    </p>
                    <p className="mt-2 text-xs text-[#92929D]">
                      Preferred centre: <span className="text-white/80">{item.data.preferredCentre}</span>
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                    <span className="flex items-center gap-1 text-[11px] text-[#92929D]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#FF8FA3]" /> Updated {item.data.lastConfirmedAt}
                    </span>
                    <button
                      onClick={() => setContactTarget(item.data.displayName)}
                      className="rounded-full bg-[#E63950]/18 px-3.5 py-1.5 text-xs font-semibold text-[#FF8FA3] transition hover:bg-[#E63950] hover:text-white"
                    >
                      Request Contact
                    </button>
                  </div>
                </div>
              ) : (
                <div key={item.id} className="glass-crimson flex flex-col justify-between rounded-3xl p-5 transition hover:border-[#FF355E]/55">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#FF8FA3]">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-[#FF355E]/35 bg-[#E63950]/18 px-2.5 py-1 text-[10px] font-semibold text-[#FF8FA3]">
                        Blood Bank (Demo)
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-white">{item.data.name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#92929D]">
                      <MapPin className="h-3.5 w-3.5 text-[#FF8FA3]" />
                      {item.data.city}, {item.data.state}
                      {item.distanceKm !== undefined && ` · ~${item.distanceKm} km`}
                    </p>
                    <p className="mt-2 text-xs text-[#F8F8FA]/75">{item.data.operatingHours}</p>
                    <p className="mt-2 text-[11px] text-amber-200/80">
                      Source: {item.data.dataSource} — not live inventory.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                    <span className="text-[11px] text-[#92929D]">{item.data.lastUpdated}</span>
                    <Link
                      to={`/hospitals/${item.data.id}`}
                      className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#E63950]"
                    >
                      View Facility
                    </Link>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* Pagination */}
        {viewMode === 'list' && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-full border border-white/12 px-4 py-1.5 text-xs text-white disabled:opacity-35"
            >
              Previous
            </button>
            <span className="px-3 text-xs text-[#92929D]">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-full border border-white/12 px-4 py-1.5 text-xs text-white disabled:opacity-35"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Contact Privacy Modal */}
      <Modal
        open={Boolean(contactTarget)}
        onClose={() => setContactTarget(null)}
        title="Privacy-Protected Contact Request"
        subtitle="Personal phone numbers are never publicly exposed on RaktSetu."
      >
        <p className="text-sm text-[#92929D] leading-relaxed">
          You are requesting a mediated introduction to <strong className="text-white">{contactTarget}</strong>.
          In production, this sends an opt-in notification via Supabase/SMS so the donor decides whether to connect.
        </p>
        <div className="mt-4 rounded-2xl border border-[#E63950]/30 bg-[#E63950]/10 p-3 text-xs text-[#FF8FA3]">
          Demo Mode notice: No real SMS or phone call is placed from this preview.
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={() => setContactTarget(null)}
            className="rounded-full border border-white/15 px-4 py-2 text-xs text-white"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              addToast('Demo contact alert queued', `Simulated opt-in alert sent for ${contactTarget}.`, 'success');
              setContactTarget(null);
            }}
            className="btn-blood rounded-full px-5 py-2 text-xs font-semibold text-white"
          >
            Send Opt-in Alert (Demo)
          </button>
        </div>
      </Modal>

      {/* Detailed Blood Request Form Modal */}
      <Modal
        open={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        title="Submit Blood Request (Demo)"
        subtitle="Patient name & phone number are masked from public directory listings."
        size="lg"
      >
        <form onSubmit={handleSubmitRequest} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Patient Name *</label>
              <input
                required
                value={reqForm.patientName}
                onChange={(e) => setReqForm({ ...reqForm, patientName: e.target.value })}
                placeholder="Stored privately (initials shown publicly)"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Required Blood Group *</label>
              <select
                value={reqForm.bloodGroup}
                onChange={(e) => setReqForm({ ...reqForm, bloodGroup: e.target.value as BloodGroup })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              >
                {BLOOD_GROUPS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Hospital Name *</label>
              <input
                required
                value={reqForm.hospitalName}
                onChange={(e) => setReqForm({ ...reqForm, hospitalName: e.target.value })}
                placeholder="e.g. Victoria Hospital"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Hospital Locality / Area</label>
              <input
                value={reqForm.hospitalLocation}
                onChange={(e) => setReqForm({ ...reqForm, hospitalLocation: e.target.value })}
                placeholder="e.g. K.R. Market"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">State</label>
              <select
                value={reqForm.state}
                onChange={(e) => setReqForm({ ...reqForm, state: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">City *</label>
              <input
                required
                value={reqForm.city}
                onChange={(e) => setReqForm({ ...reqForm, city: e.target.value })}
                placeholder="e.g. Bengaluru"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Required Units</label>
              <input
                type="number"
                min={1}
                max={10}
                value={reqForm.unitsRequired}
                onChange={(e) => setReqForm({ ...reqForm, unitsRequired: Number(e.target.value) })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Emergency Level</label>
              <select
                value={reqForm.urgency}
                onChange={(e) => setReqForm({ ...reqForm, urgency: e.target.value as UrgencyLevel })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              >
                <option value="routine">Routine</option>
                <option value="urgent">Urgent</option>
                <option value="critical">Critical Emergency</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Contact Person</label>
              <input
                value={reqForm.contactPerson}
                onChange={(e) => setReqForm({ ...reqForm, contactPerson: e.target.value })}
                placeholder="Protected name"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Contact Number (Masked)</label>
              <input
                value={reqForm.contactNumber}
                onChange={(e) => setReqForm({ ...reqForm, contactNumber: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#92929D]">Additional Notes</label>
            <textarea
              rows={2}
              value={reqForm.notes}
              onChange={(e) => setReqForm({ ...reqForm, notes: e.target.value })}
              placeholder="Do not enter sensitive medical diagnoses."
              className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3 text-[11px] text-amber-200/90">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Demo submission only. Real requests undergo hospital/volunteer verification and never guarantee blood supply.</span>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setRequestModalOpen(false)}
              className="rounded-full border border-white/15 px-5 py-2 text-xs text-white"
            >
              Cancel
            </button>
            <button type="submit" className="btn-blood rounded-full px-6 py-2.5 text-xs font-semibold text-white">
              Submit Request (Demo)
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
