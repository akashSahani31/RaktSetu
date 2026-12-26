import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { INDIAN_STATES, VOLUNTEER_CATEGORIES } from '../config/constants';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { VolunteerCategory } from '../types';

export const VolunteersPage: React.FC = () => {
  const { t } = useTranslation();
  const { tasks, toggleJoinTask } = useAppData();
  const { addToast } = useToast();

  const [tab, setTab] = useState<'tasks' | 'register' | 'dashboard'>('tasks');
  const [catFilter, setCatFilter] = useState<string>('');
  const [available, setAvailable] = useState(true);
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    city: '',
    district: '',
    pincode: '',
    state: 'Karnataka',
    serviceArea: '',
    availability: 'weekends',
    categories: ['emergency_coordinator'] as VolunteerCategory[],
    skills: '',
  });

  const filteredTasks = tasks.filter((task) => !catFilter || task.category === catFilter);
  const joinedTasks = tasks.filter((task) => task.joinedByCurrentUser);

  const toggleCat = (val: VolunteerCategory) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(val)
        ? prev.categories.filter((c) => c !== val)
        : [...prev.categories, val],
    }));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.city.trim()) {
      addToast('Missing fields', 'Please enter your name and city.', 'error');
      return;
    }
    addToast(
      'Volunteer application recorded (Demo)',
      'Your address and phone number are never exposed publicly.',
      'success'
    );
    setTab('dashboard');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="glass-crimson rounded-[2rem] p-7 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63950]/40 bg-[#E63950]/15 px-3 py-1 text-xs font-semibold text-[#FF8FA3]">
          <Users className="h-3.5 w-3.5" /> Emergency Volunteer Network
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
          {t('pages.volunteersTitle')}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#92929D] sm:text-base">
          {t('pages.volunteersSubtitle')}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              ['tasks', `Open Tasks (${tasks.length})`],
              ['register', 'Volunteer Registration'],
              ['dashboard', `My Dashboard (${joinedTasks.length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                tab === key
                  ? 'bg-[#E63950] text-white'
                  : 'border border-white/12 bg-white/[0.04] text-[#92929D] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Volunteer Categories */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {VOLUNTEER_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => {
              setCatFilter(catFilter === cat.value ? '' : cat.value);
              setTab('tasks');
            }}
            className={`glass rounded-2xl p-5 text-left transition ${
              catFilter === cat.value ? 'border-[#FF355E] bg-[#E63950]/14' : 'hover:border-white/25'
            }`}
          >
            <h3 className="font-display text-base font-bold text-white">{cat.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#92929D]">{cat.description}</p>
          </button>
        ))}
      </div>

      {/* Tasks Tab */}
      {tab === 'tasks' && (
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-white">Volunteer Task Board (Demo)</h2>
            {catFilter && (
              <button
                onClick={() => setCatFilter('')}
                className="text-xs font-semibold text-[#FF8FA3] hover:underline"
              >
                Clear category filter
              </button>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTasks.map((task) => {
              const joined = Boolean(task.joinedByCurrentUser);
              return (
                <div key={task.id} className="glass flex flex-col justify-between rounded-3xl p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          task.urgency === 'critical'
                            ? 'bg-[#FF355E]/25 text-[#FF8FA3]'
                            : task.urgency === 'urgent'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-white/10 text-white/80'
                        }`}
                      >
                        {task.urgency}
                      </span>
                      <span className="text-[11px] text-[#92929D]">{task.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">{task.title}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#92929D]">
                      <MapPin className="h-3.5 w-3.5 text-[#FF8FA3]" /> {task.locality}, {task.city}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#F8F8FA]/75">{task.description}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                    <span className="text-xs text-[#92929D]">
                      <strong className="text-white">{task.joinedVolunteers}</strong> / {task.requiredVolunteers} joined
                    </span>
                    <button
                      onClick={() => {
                        toggleJoinTask(task.id);
                        addToast(
                          joined ? 'Left task' : 'Joined task (Demo)',
                          joined ? 'Updated your volunteer dashboard.' : 'Added to your assigned demo tasks.',
                          'success'
                        );
                      }}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        joined
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'
                          : 'btn-blood text-white'
                      }`}
                    >
                      {joined ? 'Joined ✓' : 'Join Task'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Registration Tab */}
      {tab === 'register' && (
        <form onSubmit={handleRegister} className="glass mt-8 rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-white">Join as Emergency Volunteer</h2>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#FF8FA3]">
              <Lock className="h-3.5 w-3.5" /> Home addresses & phones stay private
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Full Name *</label>
              <input
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Mobile Number (Private)</label>
              <input
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">State</label>
              <select
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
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
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">District</label>
              <input
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">PIN Code</label>
              <input
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-xs text-[#92929D]">Preferred Volunteer Categories</label>
            <div className="flex flex-wrap gap-2">
              {VOLUNTEER_CATEGORIES.map((c) => {
                const selected = form.categories.includes(c.value);
                return (
                  <button
                    type="button"
                    key={c.value}
                    onClick={() => toggleCat(c.value)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      selected
                        ? 'bg-[#E63950] text-white'
                        : 'border border-white/12 bg-white/[0.03] text-[#92929D]'
                    }`}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="btn-blood mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
          >
            <ShieldCheck className="h-4 w-4" /> Register as Volunteer (Demo)
          </button>
        </form>
      )}

      {/* Dashboard Tab */}
      {tab === 'dashboard' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="glass rounded-3xl p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-[#FF8FA3]" /> Assigned & Joined Tasks
              </h2>
              <label className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={available}
                  onChange={(e) => setAvailable(e.target.checked)}
                  className="accent-[#E63950]"
                />
                {available ? 'Available for Tasks' : 'Unavailable'}
              </label>
            </div>

            {joinedTasks.length === 0 ? (
              <p className="mt-6 rounded-2xl border border-white/8 bg-[#09090D]/60 p-6 text-center text-sm text-[#92929D]">
                You haven’t joined any demo tasks yet. Head to Open Tasks to join one!
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {joinedTasks.map((tItem) => (
                  <div
                    key={tItem.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4"
                  >
                    <div>
                      <p className="font-semibold text-white">{tItem.title}</p>
                      <p className="text-xs text-[#92929D]">{tItem.city} · {tItem.date}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Assigned (Demo)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass rounded-3xl p-6 lg:col-span-4">
            <Award className="h-6 w-6 text-[#FF8FA3]" />
            <h3 className="mt-3 font-display text-lg font-bold text-white">Volunteer Badges</h3>
            <p className="mt-1 text-xs text-[#92929D]">
              Badges unlock automatically when coordinators verify completed tasks.
            </p>
            <div className="mt-4 space-y-2 text-xs">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3 text-[#92929D]">
                • Calm Coordinator — Locked
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3 text-[#92929D]">
                • Camp Backbone — Locked
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3 text-[#92929D]">
                • Awareness Champion — Locked
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
