import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck, Trash2, User } from 'lucide-react';
import { BLOOD_GROUPS, INDIAN_STATES } from '../config/constants';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { BloodGroup, UserRole } from '../types';

const ROLES: { value: UserRole; label: string }[] = [
  { value: 'donor', label: 'Donor' },
  { value: 'requester', label: 'Recipient / Requester' },
  { value: 'volunteer', label: 'Volunteer' },
  { value: 'hospital_admin', label: 'Hospital / Blood Bank Admin' },
  { value: 'admin', label: 'Platform Admin (Demo)' },
];

export const LoginPage: React.FC = () => {
  const { loginDemo } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('donor');
  const [forgot, setForgot] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (forgot) {
      addToast('Password reset link queued (Demo)', 'Simulated email verification flow.', 'info');
      setForgot(false);
      return;
    }
    loginDemo({ email: email || 'demo@raktsetu.in', role });
    addToast('Signed in (Demo Mode)', `Welcome back as ${role.replace('_', ' ')}.`, 'success');
    navigate(role === 'admin' ? '/admin' : '/profile');
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
      <div className="glass-crimson w-full rounded-3xl p-7">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E63950]/20 text-[#FF8FA3]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-white">
            {forgot ? 'Reset Password' : 'Sign in to RaktSetu'}
          </h1>
          <p className="mt-1 text-xs text-[#92929D]">Frontend Demo Authentication (Supabase-ready)</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs text-[#92929D]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            />
          </div>

          {!forgot && (
            <>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#92929D]">Demo Role Preview</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
                >
                  {ROLES.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          <button type="submit" className="btn-blood w-full rounded-full py-3 text-sm font-semibold text-white">
            {forgot ? 'Send Reset Link (Demo)' : 'Login (Demo)'}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-xs text-[#92929D]">
          <button onClick={() => setForgot((v) => !v)} className="hover:text-[#FF8FA3]">
            {forgot ? '← Back to login' : 'Forgot password?'}
          </button>
          <Link to="/register" className="font-semibold text-[#FF8FA3] hover:underline">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const { loginDemo } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    role: 'donor' as UserRole,
    bloodGroup: 'O+' as BloodGroup,
    state: 'Karnataka',
    city: 'Bengaluru',
    pincode: '560038',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginDemo(form);
    addToast('Account created (Demo Mode)', 'Email & OTP verification simulated locally.', 'success');
    navigate(form.role === 'admin' ? '/admin' : '/profile');
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-lg items-center px-4 py-12">
      <div className="glass-crimson w-full rounded-3xl p-7">
        <h1 className="font-display text-2xl font-bold text-white">Join RaktSetu</h1>
        <p className="mt-1 text-xs text-[#92929D]">
          Choose your role to preview its personalized dashboard (Demo Mode).
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <input
            required
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
          />
          <input
            required
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
              className="rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            <select
              value={form.bloodGroup}
              onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })}
              className="rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            >
              {BLOOD_GROUPS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            >
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input
              required
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            />
          </div>
          <button type="submit" className="btn-blood w-full rounded-full py-3 text-sm font-semibold text-white">
            Create Demo Account
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-[#92929D]">
          Already registered? <Link to="/login" className="text-[#FF8FA3] hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

export const ProfilePage: React.FC = () => {
  const { user, updateProfile, switchRole, deleteAccount, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <User className="mx-auto h-12 w-12 text-[#FF8FA3]" />
        <h1 className="mt-4 font-display text-3xl font-bold text-white">Sign in to view your profile</h1>
        <p className="mt-2 text-sm text-[#92929D]">
          Manage privacy preferences, DPDP consent, role dashboards, and notification settings.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/login" className="btn-blood rounded-full px-6 py-2.5 text-sm font-semibold text-white">
            Login (Demo)
          </Link>
          <Link to="/register" className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white">
            Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="glass-crimson rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E63950]/25 font-display text-2xl font-extrabold text-[#FF8FA3]">
            {user.fullName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">{user.fullName}</h1>
            <p className="text-xs text-[#92929D]">{user.email} · {user.city}, {user.state}</p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#FF8FA3]">
              <ShieldCheck className="h-3 w-3" /> {user.role.replace('_', ' ')} (Demo)
            </span>
          </div>
        </div>
        <button onClick={logout} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white hover:bg-white/[0.08]">
          Logout
        </button>
      </div>

      {/* Role Switcher */}
      <div className="glass rounded-3xl p-6">
        <h2 className="font-display text-lg font-bold text-white">Switch Role Dashboard (Demo)</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <button
              key={r.value}
              onClick={() => {
                switchRole(r.value);
                addToast(`Role switched to ${r.label}`, 'Demo preview updated.', 'info');
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                user.role === r.value
                  ? 'bg-[#E63950] text-white'
                  : 'border border-white/12 bg-white/[0.03] text-[#92929D]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Privacy & DPDP Controls */}
      <div className="glass rounded-3xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-white">Privacy, Notifications & DPDP Consent</h2>
        {[
          { key: 'allowContactByVerified', label: 'Allow mediated contact alerts from verified coordinators' },
          { key: 'showLocalityOnly', label: 'Show city/locality only (hide street address & phone number)' },
          { key: 'emailAlerts', label: 'Receive matching email alerts' },
          { key: 'pushAlerts', label: 'Receive browser push notifications (architecture ready)' },
        ].map((opt) => {
          const k = opt.key as keyof typeof user.privacySettings;
          return (
            <label key={opt.key} className="flex items-center justify-between gap-4 border-b border-white/6 pb-3 last:border-0 text-sm cursor-pointer">
              <span className="text-[#F8F8FA]/85">{opt.label}</span>
              <input
                type="checkbox"
                checked={user.privacySettings[k]}
                onChange={(e) => {
                  updateProfile({
                    privacySettings: { ...user.privacySettings, [k]: e.target.checked },
                  });
                  addToast('Preferences saved', 'Stored locally in Demo Mode.', 'success');
                }}
                className="h-4 w-4 accent-[#E63950]"
              />
            </label>
          );
        })}
      </div>

      {/* Danger Zone */}
      <div className="rounded-3xl border border-[#FF355E]/35 bg-[#200B11]/60 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-bold text-white">Withdraw Consent & Delete Account</h3>
          <p className="text-xs text-[#92929D]">Clears your local demo profile immediately (DPDP compliance workflow).</p>
        </div>
        <button
          onClick={() => {
            deleteAccount();
            addToast('Demo account deleted', 'All local profile preferences removed.', 'info');
            navigate('/');
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#FF355E]/60 bg-[#FF355E]/20 px-5 py-2 text-xs font-semibold text-[#FF8FA3] hover:bg-[#FF355E] hover:text-white"
        >
          <Trash2 className="h-4 w-4" /> Delete Account
        </button>
      </div>
    </div>
  );
};
