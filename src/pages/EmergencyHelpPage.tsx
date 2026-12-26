import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Activity,
  AlertTriangle,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplet,
  PhoneCall,
  Send,
  Siren,
  Users,
} from 'lucide-react';
import {
  APP_CONFIG,
  BLOOD_GROUPS,
  INDIAN_STATES,
  REQUEST_STATUS_LABELS,
  REQUEST_STATUS_ORDER,
} from '../config/constants';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { BloodGroup, RequestStatus, UrgencyLevel } from '../types';
import { HeartbeatLine } from '../components/HeartbeatLine';

export const EmergencyHelpPage: React.FC = () => {
  const { t } = useTranslation();
  const { requests, addRequest, updateRequestStatus } = useAppData();
  const { addToast } = useToast();

  const [selectedId, setSelectedId] = useState<string>(requests[0]?.id || '');
  const [form, setForm] = useState({
    requesterName: '',
    bloodGroup: 'O-' as BloodGroup,
    unitsRequired: 2,
    hospitalName: '',
    state: 'Karnataka',
    city: '',
    urgency: 'critical' as UrgencyLevel,
    notes: '',
  });

  const selectedRequest = requests.find((r) => r.id === selectedId) || requests[0];

  const handleCreateEmergency = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.hospitalName.trim() || !form.city.trim()) {
      addToast('Missing hospital/city', 'Please provide hospital name and city.', 'error');
      return;
    }

    const req = addRequest({
      patientInitials: form.requesterName
        ? form.requesterName
            .split(/\s+/)
            .map((x) => x[0]?.toUpperCase())
            .join('.')
            .slice(0, 5)
        : 'EM',
      bloodGroup: form.bloodGroup,
      unitsRequired: form.unitsRequired,
      hospitalName: form.hospitalName,
      hospitalLocation: `${form.city}, ${form.state}`,
      state: form.state,
      city: form.city,
      pincode: '000000',
      requiredDate: new Date().toISOString().slice(0, 10),
      urgency: form.urgency,
      contactPersonMasked: 'Emergency Desk (Protected)',
      notes: form.notes,
      isEmergency: true,
    });

    setSelectedId(req.id);
    setForm({ ...form, requesterName: '', hospitalName: '', city: '', notes: '' });
    addToast(
      `SOS Request ${req.id} Logged (Demo)`,
      'Follow the 7-stage verification pipeline below.',
      'success'
    );
  };

  const advanceStatus = (currentId: string, currentStatus: RequestStatus) => {
    const idx = REQUEST_STATUS_ORDER.indexOf(currentStatus);
    if (idx < REQUEST_STATUS_ORDER.length - 1) {
      const next = REQUEST_STATUS_ORDER[idx + 1];
      updateRequestStatus(currentId, next);
      addToast(`Status updated → ${REQUEST_STATUS_LABELS[next]}`, 'Simulated workflow transition.', 'info');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Emergency Red Hero Banner */}
      <div className="relative overflow-hidden rounded-[2rem] border border-[#FF355E]/45 bg-gradient-to-br from-[#3A0914] via-[#1C070D] to-[#0D0A0E] p-6 shadow-[0_24px_80px_rgba(200,16,46,0.3)] sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF355E]/50 bg-[#FF355E]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF8FA3]">
              <Siren className="h-3.5 w-3.5" /> Emergency Help Center
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
              {t('pages.emergencyTitle')}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {t('pages.emergencySubtitle')}
            </p>
            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-white/15 bg-black/35 p-3.5 text-xs text-rose-100/90">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8FA3]" />
              <span>{t('common.emergencyDisclaimer')}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-[260px]">
            <a
              href={`tel:${APP_CONFIG.emergencyNumber}`}
              className="flex items-center justify-center gap-3 rounded-2xl bg-[#FF355E] px-6 py-4 text-center font-display text-lg font-extrabold text-white shadow-[0_0_32px_rgba(255,53,94,0.55)] transition hover:brightness-110"
            >
              <PhoneCall className="h-6 w-6" /> CALL 112 (INDIA)
            </a>
            <a
              href={`tel:${APP_CONFIG.ambulanceNumber}`}
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              <PhoneCall className="h-4 w-4 text-[#FF8FA3]" /> Ambulance: 108
            </a>
          </div>
        </div>
        <HeartbeatLine className="mt-5 opacity-60" />
      </div>

      {/* Three Major Quick Actions */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <a
          href="#emergency-form"
          className="glass flex items-center justify-between rounded-2xl p-5 transition hover:border-[#FF355E]/55"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E63950]/20 text-[#FF8FA3]">
              <Droplet className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-bold text-white">1. Request Blood</h3>
              <p className="text-xs text-[#92929D]">Log an urgent demo coordination ticket</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-[#92929D]" />
        </a>

        <Link
          to="/hospitals"
          className="glass flex items-center justify-between rounded-2xl p-5 transition hover:border-[#FF355E]/55"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E63950]/20 text-[#FF8FA3]">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-bold text-white">2. Find Nearby Hospitals</h3>
              <p className="text-xs text-[#92929D]">Interactive map & directory details</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-[#92929D]" />
        </Link>

        <Link
          to="/volunteers"
          className="glass flex items-center justify-between rounded-2xl p-5 transition hover:border-[#FF355E]/55"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E63950]/20 text-[#FF8FA3]">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-bold text-white">3. Request Volunteers</h3>
              <p className="text-xs text-[#92929D]">Hospital help desks & coordination</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-[#92929D]" />
        </Link>
      </div>

      {/* Main Split: Form + Tracking Dashboard */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Emergency Request Form */}
        <div id="emergency-form" className="glass-crimson rounded-3xl p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-white">Log Emergency Request (Demo)</h2>
          <p className="mt-1 text-xs text-[#92929D]">
            Never guarantees donor availability or blood supply. Do not enter private patient IDs.
          </p>

          <form onSubmit={handleCreateEmergency} className="mt-5 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Blood Group *</label>
                <select
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })}
                  className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                >
                  {BLOOD_GROUPS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Units</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={form.unitsRequired}
                  onChange={(e) => setForm({ ...form, unitsRequired: Number(e.target.value) })}
                  className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Hospital Name *</label>
              <input
                required
                value={form.hospitalName}
                onChange={(e) => setForm({ ...form, hospitalName: e.target.value })}
                placeholder="e.g. Victoria Hospital"
                className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">State</label>
                <select
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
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
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="City name"
                  className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Requester Initials</label>
                <input
                  value={form.requesterName}
                  onChange={(e) => setForm({ ...form, requesterName: e.target.value })}
                  placeholder="e.g. R.K."
                  className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Urgency Level</label>
                <select
                  value={form.urgency}
                  onChange={(e) => setForm({ ...form, urgency: e.target.value as UrgencyLevel })}
                  className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                >
                  <option value="critical">Critical</option>
                  <option value="urgent">Urgent</option>
                  <option value="routine">Routine</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Instructions (non-sensitive)</label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="e.g. Ask at blood bank counter 2"
                className="w-full rounded-xl border border-white/12 bg-[#09090D] px-3 py-2 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-blood flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white"
            >
              <Send className="h-4 w-4" /> Submit Emergency Ticket (Demo)
            </button>
          </form>
        </div>

        {/* Active Request Tracking Dashboard */}
        <div className="space-y-4 lg:col-span-7">
          <div className="glass rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Activity className="h-5 w-5 text-[#FF355E]" /> Active Requests (Demo Queue)
              </h2>
              <span className="rounded-full bg-white/8 px-3 py-1 text-[11px] text-[#92929D]">
                {requests.length} Tracked Tickets
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {requests.map((r) => {
                const active = selectedRequest?.id === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => setSelectedId(r.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-[#FF355E]/60 bg-[#E63950]/14'
                        : 'border-white/8 bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63950]/20 font-display text-base font-extrabold text-[#FF8FA3]">
                        {r.bloodGroup}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">{r.id}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              r.urgency === 'critical'
                                ? 'bg-[#FF355E]/25 text-[#FF8FA3]'
                                : 'bg-white/10 text-white/80'
                            }`}
                          >
                            {r.urgency}
                          </span>
                        </div>
                        <p className="text-xs text-[#92929D]">
                          {r.hospitalName} · {r.city} · {r.unitsRequired} unit(s)
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/12 bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white">
                      {REQUEST_STATUS_LABELS[r.status]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Request Detail + 7-Stage Pipeline */}
          {selectedRequest && (
            <div className="glass rounded-3xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FF8FA3]">
                    Ticket Details · {selectedRequest.patientCode}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {selectedRequest.bloodGroup} — {selectedRequest.hospitalName}
                  </h3>
                  <p className="text-xs text-[#92929D]">{selectedRequest.hospitalLocation}</p>
                </div>
                {selectedRequest.status !== 'closed' && (
                  <button
                    onClick={() => advanceStatus(selectedRequest.id, selectedRequest.status)}
                    className="rounded-full border border-[#FF355E]/40 bg-[#E63950]/15 px-3.5 py-1.5 text-xs font-semibold text-[#FF8FA3] transition hover:bg-[#E63950] hover:text-white"
                  >
                    Simulate Next Stage →
                  </button>
                )}
              </div>

              {/* 7-Step Horizontal Status Bar */}
              <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {REQUEST_STATUS_ORDER.map((step, i) => {
                  const currentIdx = REQUEST_STATUS_ORDER.indexOf(selectedRequest.status);
                  const done = i <= currentIdx;
                  return (
                    <div key={step} className="text-center">
                      <div
                        className={`mx-auto mb-1.5 h-1.5 w-full rounded-full ${
                          done ? 'bg-gradient-to-r from-[#FF355E] to-[#E63950]' : 'bg-white/10'
                        }`}
                      />
                      <span className={`text-[9px] font-medium leading-tight block ${done ? 'text-[#FF8FA3]' : 'text-[#92929D]'}`}>
                        {REQUEST_STATUS_LABELS[step]}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-white/8 bg-[#09090D]/60 p-3 text-center text-xs">
                <div>
                  <p className="font-display text-lg font-bold text-white">{selectedRequest.matchedPotentialDonors}</p>
                  <p className="text-[10px] text-[#92929D]">Potential Donors</p>
                </div>
                <div className="border-x border-white/8">
                  <p className="font-display text-lg font-bold text-[#FF8FA3]">{selectedRequest.nearbyBloodBanks}</p>
                  <p className="text-[10px] text-[#92929D]">Directory Banks</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-emerald-300">
                    {selectedRequest.volunteerAssigned ? 'Active' : 'Pending'}
                  </p>
                  <p className="text-[10px] text-[#92929D]">Volunteer Desk</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#92929D]">Timeline</h4>
                {selectedRequest.timeline.map((ev, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs">
                    {idx === selectedRequest.timeline.length - 1 ? (
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF355E]" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    <div>
                      <span className="font-semibold text-white">{REQUEST_STATUS_LABELS[ev.status]}</span>
                      <span className="ml-2 text-[#92929D]">{ev.timestamp}</span>
                      <p className="text-[#92929D]">{ev.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
