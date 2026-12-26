import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { BLOOD_GROUPS, FACILITY_CATEGORIES } from '../config/constants';
import { useAppData } from '../context/AppDataContext';
import { LeafletMap } from '../components/LeafletMap';

export const FacilityDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { facilities } = useAppData();
  const facility = facilities.find((f) => f.id === id);

  if (!facility) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Facility Not Found</h1>
        <Link to="/hospitals" className="btn-blood mt-6 inline-block rounded-full px-6 py-2.5 text-sm font-semibold text-white">
          Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/hospitals"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8FA3] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Hospitals & Blood Banks
      </Link>

      <div className="glass-crimson mt-4 rounded-[2rem] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase text-[#FF8FA3]">
              {FACILITY_CATEGORIES.find((c) => c.value === facility.category)?.label}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              {facility.name}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#92929D]">
              <MapPin className="h-4 w-4 text-[#FF8FA3]" /> {facility.address}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-4 w-4" /> {facility.verificationStatus} (Demo)
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://www.openstreetmap.org/directions?to=${facility.lat},${facility.lng}`}
            target="_blank"
            rel="noreferrer"
            className="btn-blood inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
          >
            <Navigation className="h-4 w-4" /> Get Directions
          </a>
          {facility.website && (
            <a
              href={facility.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/[0.1]"
            >
              Official Website <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="glass rounded-3xl p-6">
            <h2 className="font-display text-xl font-bold text-white">Overview & Contact</h2>
            <div className="mt-4 space-y-3 text-sm text-[#92929D]">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#FF8FA3]" /> {facility.phone}
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#FF8FA3]" /> {facility.operatingHours}
              </p>
            </div>
            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-white/80">Services</h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {facility.services.map((s) => (
                <span key={s} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/90">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {facility.inventorySample && (
            <div className="glass rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-white">
                  Blood Bank Snapshot (Sample Demo UI)
                </h2>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                  NOT LIVE STOCK
                </span>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-3">
                {BLOOD_GROUPS.map((g) => (
                  <div key={g} className="rounded-2xl border border-white/8 bg-[#09090D]/70 p-3 text-center">
                    <p className="font-display text-lg font-extrabold text-[#FF8FA3]">{g}</p>
                    <p className="text-xs text-white/80">{facility.inventorySample?.[g]} demo</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3 text-[11px] text-amber-200/90">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {facility.eraktkoshAttribution || 'Always verify real blood availability directly with the blood bank or official e-RaktKosh portal.'}
                </span>
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <LeafletMap
            markers={[
              {
                id: facility.id,
                title: facility.name,
                subtitle: facility.address,
                lat: facility.lat,
                lng: facility.lng,
                badge: 'Selected Facility',
                type: 'facility',
              },
            ]}
            center={[facility.lat, facility.lng]}
            zoom={13}
            heightClass="h-[380px]"
          />
          <p className="mt-3 text-[11px] text-[#92929D]">
            Data source: {facility.dataSource} · Last updated: {facility.lastUpdated}
          </p>
        </div>
      </div>
    </div>
  );
};
