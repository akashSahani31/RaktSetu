import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  Building2,
  CheckCircle2,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { DEMO_ANALYTICS } from '../data/demoData';
import { REQUEST_STATUS_LABELS, INDIAN_STATES } from '../config/constants';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';

type AdminTab = 'overview' | 'requests' | 'facilities' | 'moderation';

export const AdminDashboardPage: React.FC = () => {
  const {
    donors,
    facilities,
    requests,
    stories,
    updateRequestStatus,
    verifyFacility,
    addFacility,
    approveStory,
    removeStory,
  } = useAppData();
  const { addToast } = useToast();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [newFacName, setNewFacName] = useState('');
  const [newFacCity, setNewFacCity] = useState('');
  const [newFacState, setNewFacState] = useState('Karnataka');

  const kpis = [
    { label: 'Sample Donors', value: donors.length * 936, icon: Users },
    { label: 'Active Requests', value: requests.filter((r) => r.status !== 'closed').length, icon: Activity },
    { label: 'Directory Facilities', value: facilities.length, icon: Building2 },
    { label: 'Pending Moderation', value: stories.filter((s) => s.status === 'pending').length, icon: ShieldCheck },
  ];

  const handleAddFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFacName.trim() || !newFacCity.trim()) return;
    addFacility({
      name: newFacName,
      category: 'blood_bank',
      state: newFacState,
      city: newFacCity,
      district: newFacCity,
      pincode: '000000',
      address: `${newFacCity}, ${newFacState}`,
      phone: 'Verify directly (Demo)',
      operatingHours: '24 × 7 (Demo entry)',
      lat: 20.5937 + (Math.random() - 0.5) * 8,
      lng: 78.9629 + (Math.random() - 0.5) * 8,
      verificationStatus: 'pending',
      services: ['Whole Blood', 'Directory Listing'],
      bloodBankAvailable: true,
      dataSource: 'Admin Demo Addition',
    });
    setNewFacName('');
    setNewFacCity('');
    addToast('Facility added (Demo)', 'Verify it below to update the directory.', 'success');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="rounded-full border border-[#E63950]/40 bg-[#E63950]/15 px-3 py-1 text-[11px] font-semibold uppercase text-[#FF8FA3]">
            SaaS Analytics & Moderation (Demo Mode)
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Admin Command Dashboard
          </h1>
          <p className="mt-1 text-xs text-[#92929D]">
            All metrics and moderation controls run locally on demo state until Supabase credentials are connected.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['overview', 'Overview & Analytics'],
              ['requests', `Requests (${requests.length})`],
              ['facilities', `Hospitals (${facilities.length})`],
              ['moderation', `Moderation (${stories.length})`],
            ] as [AdminTab, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                tab === k
                  ? 'bg-[#E63950] text-white'
                  : 'border border-white/12 bg-white/[0.04] text-[#92929D] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="glass rounded-3xl p-5">
              <div className="flex items-center justify-between text-[#FF8FA3]">
                <span className="text-xs font-medium text-[#92929D]">{k.label}</span>
                <Icon className="h-4 w-4" />
              </div>
              <p className="mt-2 font-display text-3xl font-extrabold text-white">
                {k.value.toLocaleString('en-IN')}
              </p>
            </div>
          );
        })}
      </div>

      {/* Overview Charts */}
      {tab === 'overview' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-white">Blood Group Distribution (Sample)</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_ANALYTICS.bloodGroupDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="group" stroke="#92929D" fontSize={12} />
                  <YAxis stroke="#92929D" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#111116', borderColor: '#E63950', borderRadius: 12 }} />
                  <Bar dataKey="donors" fill="#E63950" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="requests" fill="#FF8FA3" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-white">Monthly Requests & Connections (Sample)</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_ANALYTICS.monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#92929D" fontSize={12} />
                  <YAxis stroke="#92929D" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#111116', borderColor: '#E63950', borderRadius: 12 }} />
                  <Area type="monotone" dataKey="requests" stroke="#FF355E" fill="#E63950" fillOpacity={0.25} />
                  <Area type="monotone" dataKey="connected" stroke="#FF8FA3" fill="#FF8FA3" fillOpacity={0.18} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-white">Requests by State (Sample)</h2>
            <div className="mt-4 h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_ANALYTICS.requestsByState}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="state" stroke="#92929D" fontSize={12} />
                  <YAxis stroke="#92929D" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#111116', borderColor: '#E63950', borderRadius: 12 }} />
                  <Bar dataKey="count" fill="#C8102E" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-white">Campaign Performance (Sample)</h2>
            <div className="mt-4 h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_ANALYTICS.campaignPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="name" stroke="#92929D" fontSize={12} />
                  <YAxis stroke="#92929D" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#111116', borderColor: '#E63950', borderRadius: 12 }} />
                  <Bar dataKey="registered" fill="#E63950" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="target" fill="rgba(255,255,255,0.2)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Request Management */}
      {tab === 'requests' && (
        <div className="glass mt-6 overflow-x-auto rounded-3xl p-6">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[#92929D]">
                <th className="pb-3 font-semibold">ID</th>
                <th className="pb-3 font-semibold">Group</th>
                <th className="pb-3 font-semibold">Hospital / City</th>
                <th className="pb-3 font-semibold">Urgency</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {requests.map((r) => (
                <tr key={r.id}>
                  <td className="py-3 font-semibold text-white">{r.id}</td>
                  <td className="py-3 font-bold text-[#FF8FA3]">{r.bloodGroup}</td>
                  <td className="py-3 text-[#92929D]">{r.hospitalName} ({r.city})</td>
                  <td className="py-3 uppercase text-white/80">{r.urgency}</td>
                  <td className="py-3">{REQUEST_STATUS_LABELS[r.status]}</td>
                  <td className="py-3 text-right space-x-2">
                    <button
                      onClick={() => {
                        updateRequestStatus(r.id, 'verified');
                        addToast('Verified (Demo)', r.id, 'success');
                      }}
                      className="rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-300"
                    >
                      Verify
                    </button>
                    <button
                      onClick={() => {
                        updateRequestStatus(r.id, 'closed');
                        addToast('Closed (Demo)', r.id, 'info');
                      }}
                      className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/80"
                    >
                      Close
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Facility Management */}
      {tab === 'facilities' && (
        <div className="mt-6 space-y-5">
          <form onSubmit={handleAddFacility} className="glass flex flex-wrap gap-3 rounded-3xl p-5">
            <input
              required
              value={newFacName}
              onChange={(e) => setNewFacName(e.target.value)}
              placeholder="New Hospital / Blood Bank Name"
              className="flex-1 min-w-[200px] rounded-xl border border-white/10 bg-[#09090D] px-3 py-2 text-sm text-white"
            />
            <input
              required
              value={newFacCity}
              onChange={(e) => setNewFacCity(e.target.value)}
              placeholder="City"
              className="w-40 rounded-xl border border-white/10 bg-[#09090D] px-3 py-2 text-sm text-white"
            />
            <select
              value={newFacState}
              onChange={(e) => setNewFacState(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#09090D] px-3 py-2 text-sm text-white"
            >
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <button type="submit" className="btn-blood inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white">
              <Plus className="h-4 w-4" /> Add Listing
            </button>
          </form>

          <div className="grid gap-3 md:grid-cols-2">
            {facilities.map((f) => (
              <div key={f.id} className="glass flex items-center justify-between gap-3 rounded-2xl p-4 text-xs">
                <div>
                  <p className="font-semibold text-white">{f.name}</p>
                  <p className="text-[#92929D]">{f.city}, {f.state}</p>
                </div>
                {f.verificationStatus === 'verified' ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      verifyFacility(f.id);
                      addToast('Facility verified (Demo)', f.name, 'success');
                    }}
                    className="rounded-full bg-[#E63950] px-3 py-1 font-semibold text-white"
                  >
                    Approve
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Community Moderation */}
      {tab === 'moderation' && (
        <div className="mt-6 space-y-3">
          {stories.map((st) => (
            <div key={st.id} className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
              <div className="max-w-2xl">
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                  st.status === 'approved' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                }`}>
                  {st.status}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-white">{st.title}</h3>
                <p className="mt-1 text-xs text-[#92929D]">{st.excerpt}</p>
              </div>
              <div className="flex items-center gap-2">
                {st.status !== 'approved' && (
                  <button
                    onClick={() => {
                      approveStory(st.id);
                      addToast('Story approved', 'Now visible on the Community page.', 'success');
                    }}
                    className="rounded-full bg-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold text-emerald-300"
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() => {
                    removeStory(st.id);
                    addToast('Story removed', 'Deleted from local demo queue.', 'info');
                  }}
                  className="rounded-full bg-[#FF355E]/20 p-2 text-[#FF8FA3]"
                  aria-label="Remove story"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
