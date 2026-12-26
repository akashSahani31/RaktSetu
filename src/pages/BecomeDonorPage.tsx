import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Award,
  Calendar,
  CheckCircle2,
  Droplet,
  HeartHandshake,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { BLOOD_GROUPS, INDIAN_STATES } from '../config/constants';
import { DEMO_DONATION_HISTORY } from '../data/demoData';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { BloodGroup } from '../types';
import { Modal } from '../components/Modal';

export const BecomeDonorPage: React.FC = () => {
  const { t } = useTranslation();
  const { user, loginDemo, updateProfile } = useAuth();
  const { campaigns, facilities } = useAppData();
  const { addToast } = useToast();

  const [tab, setTab] = useState<'register' | 'dashboard' | 'eligibility'>(
    user ? 'dashboard' : 'register'
  );
  const [otpModal, setOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [availability, setAvailability] = useState(user?.availabilityConfirmed ?? true);

  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    gender: '',
    mobile: '',
    email: '',
    state: 'Karnataka',
    city: '',
    pincode: '',
    bloodGroup: 'O+' as BloodGroup,
    preferredLocation: '',
    availabilityPreference: 'on_request',
    contactConsent: true,
    privacyLocalityOnly: true,
  });

  const handleStartRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.city.trim()) {
      addToast('Missing fields', 'Please fill full name, email, and city.', 'error');
      return;
    }
    if (!form.contactConsent) {
      addToast('Consent required', 'Please confirm contact consent to register.', 'warning');
      return;
    }
    setOtpModal(true);
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim().length < 4) {
      addToast('Enter demo OTP', 'Enter any 4–6 digit code (e.g. 123456) for Demo Mode.', 'warning');
      return;
    }
    loginDemo({
      email: form.email,
      fullName: form.fullName,
      role: 'donor',
      bloodGroup: form.bloodGroup,
      state: form.state,
      city: form.city,
      pincode: form.pincode || '560038',
    });
    setOtpModal(false);
    setOtpCode('');
    setTab('dashboard');
    addToast(
      'Demo Donor Profile Created',
      'OTP verification is simulated in frontend Demo Mode. Medical eligibility still requires a healthcare facility check.',
      'success'
    );
  };

  const achievements = [
    { name: 'First Step', desc: 'Complete your first verified donation', unlocked: false },
    { name: 'Community Hero', desc: '2+ verified donations recorded by a blood bank', unlocked: false },
    { name: 'Lifesaver', desc: '3+ verified donations in certified centres', unlocked: false },
    { name: 'Regular Donor', desc: 'Consistent annual voluntary donations', unlocked: false },
    { name: 'Blood Donation Champion', desc: '5+ verified donations & drive support', unlocked: false },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="glass-crimson rounded-[2rem] p-7 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63950]/40 bg-[#E63950]/15 px-3 py-1 text-xs font-semibold text-[#FF8FA3]">
          <HeartHandshake className="h-3.5 w-3.5" /> Voluntary Blood Donation
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
          {t('pages.becomeDonorTitle')}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#92929D] sm:text-base">
          {t('pages.becomeDonorSubtitle')}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              ['register', 'Register as Donor'],
              ['dashboard', 'Donor Dashboard'],
              ['eligibility', 'Medical Eligibility Info'],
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

      {/* Registration Tab */}
      {tab === 'register' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleStartRegistration} className="glass rounded-3xl p-6 lg:col-span-8">
            <h2 className="font-display text-xl font-bold text-white">Donor Registration Form</h2>
            <p className="mt-1 text-xs text-[#92929D]">
              OTP verification architecture included (simulated in Demo Mode). No medical eligibility is auto-declared.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Full Name *</label>
                <input
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Date of Birth</label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Gender (Optional)</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                >
                  <option value="">Prefer not to say</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Blood Group *</label>
                <select
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })}
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                >
                  {BLOOD_GROUPS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Mobile Number (Masked publicly)</label>
                <input
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="+91 9XXXXXXXXX"
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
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
                  placeholder="e.g. Bengaluru"
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">PIN Code</label>
                <input
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="e.g. 560038"
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Preferred Donation Location</label>
                <input
                  value={form.preferredLocation}
                  onChange={(e) => setForm({ ...form, preferredLocation: e.target.value })}
                  placeholder="Hospital or neighbourhood"
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-white/8 pt-4 text-xs">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.contactConsent}
                  onChange={(e) => setForm({ ...form, contactConsent: e.target.checked })}
                  className="mt-0.5 accent-[#E63950]"
                />
                <span className="text-[#F8F8FA]/85">
                  I consent to be contacted via mediated RaktSetu alerts when a verified matching request arises. I can withdraw consent anytime under DPDP principles.
                </span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.privacyLocalityOnly}
                  onChange={(e) => setForm({ ...form, privacyLocalityOnly: e.target.checked })}
                  className="mt-0.5 accent-[#E63950]"
                />
                <span className="text-[#92929D]">
                  Display only my initials, blood group, and city/locality in directory searches. Hide my phone number.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="btn-blood mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
            >
              <ShieldCheck className="h-4 w-4" /> Continue to OTP Verification (Demo)
            </button>
          </form>

          <aside className="space-y-4 lg:col-span-4">
            <div className="glass rounded-3xl p-6">
              <Lock className="h-6 w-6 text-[#FF8FA3]" />
              <h3 className="mt-3 font-display text-lg font-bold text-white">Your Privacy First</h3>
              <ul className="mt-3 space-y-2 text-xs text-[#92929D] leading-relaxed">
                <li>• Phone numbers and full addresses are never displayed publicly.</li>
                <li>• You control availability status and can pause alerts anytime.</li>
                <li>• One-click consent withdrawal and account deletion in Profile.</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-amber-500/25 bg-amber-500/[0.06] p-5 text-xs text-amber-100/90 leading-relaxed">
              <div className="flex items-center gap-2 font-semibold text-amber-300">
                <ShieldAlert className="h-4 w-4" /> Medical Safety Note
              </div>
              <p className="mt-2">
                Registering on RaktSetu does <strong>not</strong> automatically certify medical eligibility to donate blood. Screening is always completed by qualified medical staff at a licensed blood centre.
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Donor Dashboard Tab */}
      {tab === 'dashboard' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="glass rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E63950]/20 font-display text-2xl font-extrabold text-[#FF8FA3] ring-1 ring-[#E63950]/40">
                    {user?.bloodGroup || 'O+'}
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      {user ? user.fullName : 'Guest Donor Preview (Demo)'}
                    </h2>
                    <p className="text-xs text-[#92929D]">
                      {user ? `${user.city}, ${user.state}` : 'Register above to personalize your dashboard'}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                      Verification: {user?.verificationStatus || 'Not Verified (Demo)'}
                    </span>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={availability}
                    onChange={(e) => {
                      setAvailability(e.target.checked);
                      updateProfile({ availabilityConfirmed: e.target.checked });
                      addToast(
                        e.target.checked ? 'Marked open to requests (Demo)' : 'Alerts paused (Demo)',
                        'Updated in local demo profile.',
                        'info'
                      );
                    }}
                    className="accent-[#E63950]"
                  />
                  {availability ? 'Open to Alerts' : 'Paused'}
                </label>
              </div>
            </div>

            {/* Achievements (Honest — not awarded on fabricated donations) */}
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#FF8FA3]" /> Achievement Milestones
                </h3>
                <span className="text-[11px] text-[#92929D]">Unlocked only after facility-verified donations</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {achievements.map((a) => (
                  <div
                    key={a.name}
                    className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 opacity-80"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-white">{a.name}</span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-[#92929D]">Locked</span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#92929D]">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Donation History */}
            <div className="glass rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Sample Donation History Format
              </h3>
              <p className="mt-1 text-xs text-[#92929D]">
                Demonstration entries illustrating how facility-verified records appear in your dashboard.
              </p>
              <div className="mt-4 space-y-2.5">
                {DEMO_DONATION_HISTORY.map((d) => (
                  <div
                    key={d.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/8 bg-[#09090D]/60 p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-white">{d.facilityName}</p>
                      <p className="text-[#92929D]">{d.city} · {d.component} · {d.date}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> Format Sample
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 lg:col-span-4">
            <div className="glass rounded-3xl p-5">
              <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#FF8FA3]" /> Upcoming Camps (Sample)
              </h3>
              <div className="mt-3 space-y-3">
                {campaigns.slice(0, 2).map((c) => (
                  <div key={c.id} className="rounded-xl border border-white/8 bg-white/[0.02] p-3 text-xs">
                    <p className="font-semibold text-white">{c.title}</p>
                    <p className="mt-1 text-[#92929D]">{c.date} · {c.city}</p>
                  </div>
                ))}
              </div>
              <Link to="/community" className="mt-3 inline-block text-xs font-semibold text-[#FF8FA3] hover:underline">
                View all campaigns →
              </Link>
            </div>

            <div className="glass rounded-3xl p-5">
              <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
                <Droplet className="h-4 w-4 text-[#FF8FA3]" /> Nearby Directory Banks
              </h3>
              <div className="mt-3 space-y-2.5">
                {facilities.slice(0, 3).map((f) => (
                  <Link
                    key={f.id}
                    to={`/hospitals/${f.id}`}
                    className="block rounded-xl border border-white/8 bg-white/[0.02] p-3 text-xs hover:border-[#FF355E]/40"
                  >
                    <p className="font-semibold text-white">{f.name}</p>
                    <p className="text-[#92929D]">{f.city}, {f.state}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Eligibility Education Tab */}
      {tab === 'eligibility' && (
        <div className="mt-8 space-y-5">
          <div className="rounded-3xl border border-amber-500/30 bg-amber-500/[0.07] p-6 text-sm text-amber-100 leading-relaxed">
            <h2 className="font-display text-xl font-bold text-amber-300 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5" /> Important Medical Eligibility Disclaimer
            </h2>
            <p className="mt-2">
              The points below are general educational awareness only. Final eligibility to donate blood is{' '}
              <strong>always determined by qualified medical staff</strong> at a licensed blood centre under current Indian NBTC / MoHFW guidelines. RaktSetu never automatically clears anyone to donate.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'General Wellbeing', desc: 'Donors are typically expected to feel healthy, rested, well-hydrated, and free of acute fever or infection on donation day.' },
              { title: 'Age & Weight Screening', desc: 'Blood banks check standard age and minimum weight thresholds in person during pre-donation screening.' },
              { title: 'Hemoglobin & Vitals', desc: 'Qualified staff check hemoglobin levels, pulse, and blood pressure before approving any collection.' },
              { title: 'Medications & Recent Illness', desc: 'Share all current prescriptions, recent vaccinations, dental work, or travel history transparently with the medical officer.' },
              { title: 'Donation Interval', desc: 'Minimum intervals between whole blood, platelet, or plasma donations are enforced clinically for donor safety.' },
              { title: 'After-Donation Care', desc: 'Rest at the centre, enjoy refreshments, stay hydrated, and avoid heavy lifting for the rest of the day.' },
            ].map((item) => (
              <div key={item.title} className="glass rounded-3xl p-5">
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#92929D]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Demo OTP Modal */}
      <Modal
        open={otpModal}
        onClose={() => setOtpModal(false)}
        title="Verify Mobile OTP (Architecture Demo)"
        subtitle="Simulates OTP verification step — no real SMS is sent in Demo Mode."
      >
        <div className="space-y-4">
          <input
            type="text"
            maxLength={6}
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter any 6 digits (e.g. 123456)"
            className="w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-center font-display text-xl tracking-[0.4em] text-white focus:border-[#FF355E] focus:outline-none"
          />
          <button
            onClick={handleVerifyOtp}
            className="btn-blood w-full rounded-full py-3 text-sm font-semibold text-white"
          >
            Verify & Open Donor Dashboard
          </button>
        </div>
      </Modal>
    </div>
  );
};
