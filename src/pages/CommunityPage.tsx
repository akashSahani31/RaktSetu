import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, CheckCircle2, MapPin, PenSquare, ShieldAlert, Sparkles } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { Modal } from '../components/Modal';

export const CommunityPage: React.FC = () => {
  const { t } = useTranslation();
  const { campaigns, stories, toggleRegisterCampaign, addStory } = useAppData();
  const { addToast } = useToast();

  const [storyModal, setStoryModal] = useState(false);
  const [form, setForm] = useState({
    title: '',
    authorLabel: '',
    city: '',
    state: 'Karnataka',
    excerpt: '',
    consent: false,
  });

  const approvedStories = stories.filter((s) => s.status === 'approved');
  const pendingCount = stories.filter((s) => s.status === 'pending').length;

  const handleSubmitStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) {
      addToast('Consent required', 'Confirm no private patient identities are shared.', 'warning');
      return;
    }
    addStory({
      title: form.title,
      authorLabel: form.authorLabel || 'Anonymous Community Member',
      city: form.city || 'India',
      state: form.state,
      category: 'story',
      excerpt: form.excerpt,
      consentNote: 'Submitted with consent — awaiting moderation approval.',
    });
    setStoryModal(false);
    setForm({ title: '', authorLabel: '', city: '', state: 'Karnataka', excerpt: '', consent: false });
    addToast(
      'Story submitted for moderation',
      'Open the Admin Dashboard → Moderation tab to approve and publish it.',
      'success'
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-crimson flex flex-col justify-between gap-6 rounded-[2rem] p-7 sm:p-10 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63950]/40 bg-[#E63950]/15 px-3 py-1 text-xs font-semibold text-[#FF8FA3]">
            <Sparkles className="h-3.5 w-3.5" /> Community Hub (Demo Content)
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {t('pages.communityTitle')}
          </h1>
          <p className="mt-3 text-sm text-[#92929D] sm:text-base">{t('pages.communitySubtitle')}</p>
        </div>

        <button
          onClick={() => setStoryModal(true)}
          className="btn-blood inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white"
        >
          <PenSquare className="h-4 w-4" /> Submit a Story
        </button>
      </div>

      {/* Donation Drives */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
          <Calendar className="h-5 w-5 text-[#FF8FA3]" /> Blood Donation Campaigns & Drives (Sample)
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {campaigns.map((c) => {
            const pct = Math.min(100, Math.round((c.registeredCount / c.targetDonors) * 100));
            const registered = Boolean(c.registeredByCurrentUser);
            return (
              <div key={c.id} className="glass flex flex-col justify-between rounded-3xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E63950]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#FF8FA3]">
                      {c.status} · Sample
                    </span>
                    <span className="text-xs text-[#92929D]">{c.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">{c.title}</h3>
                  <p className="mt-1 text-xs text-[#FF8FA3]/90">{c.organizer}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#92929D]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF8FA3]" /> {c.venue}, {c.city}
                  </p>
                  <p className="mt-1 text-xs text-[#92929D]">{c.time}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#F8F8FA]/80">{c.description}</p>

                  <div className="mt-4">
                    <div className="flex justify-between text-[11px] text-[#92929D]">
                      <span>{c.registeredCount} RSVPs (Demo)</span>
                      <span>Goal: {c.targetDonors}</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#E63950] to-[#FF8FA3] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    onClick={() => {
                      toggleRegisterCampaign(c.id);
                      addToast(
                        registered ? 'RSVP cancelled' : 'Registered for drive (Demo)',
                        c.title,
                        'success'
                      );
                    }}
                    className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                      registered
                        ? 'border border-emerald-500/40 bg-emerald-500/18 text-emerald-300'
                        : 'btn-blood text-white'
                    }`}
                  >
                    {registered ? 'Registered ✓' : 'Register Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Success Stories & Awareness */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-white">
            Success Stories & Awareness (Sample Content)
          </h2>
          {pendingCount > 0 && (
            <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-300">
              {pendingCount} pending moderation
            </span>
          )}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {approvedStories.map((st) => (
            <article key={st.id} className="glass flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-block rounded-full bg-white/8 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#FF8FA3]">
                  {st.category} · {st.city}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white leading-snug">
                  {st.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#92929D]">{st.excerpt}</p>
              </div>
              <div className="mt-5 border-t border-white/8 pt-3 text-[11px] text-[#92929D]">
                <p className="font-medium text-white/80">{st.authorLabel}</p>
                <p className="mt-0.5 flex items-center gap-1 text-emerald-300/80">
                  <CheckCircle2 className="h-3 w-3" /> {st.consentNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Submit Story Modal */}
      <Modal
        open={storyModal}
        onClose={() => setStoryModal(false)}
        title="Submit a Community Story (Moderated)"
        subtitle="Never share patient names or private medical details without explicit consent."
      >
        <form onSubmit={handleSubmitStory} className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs text-[#92929D]">Headline *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-[#92929D]">Author Display Label</label>
              <input
                value={form.authorLabel}
                onChange={(e) => setForm({ ...form, authorLabel: e.target.value })}
                placeholder="e.g. Volunteer (Anonymized)"
                className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
              />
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
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#92929D]">Your Story *</label>
            <textarea
              required
              rows={3}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3 py-2 text-sm text-white focus:border-[#FF355E] focus:outline-none"
            />
          </div>
          <label className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3 text-xs text-amber-100/90 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-0.5 accent-[#E63950]"
            />
            <span>
              <ShieldAlert className="mr-1 inline h-3.5 w-3.5" />
              I confirm this post contains no patient identities, phone numbers, or sensitive medical records.
            </span>
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setStoryModal(false)}
              className="rounded-full border border-white/15 px-4 py-2 text-xs text-white"
            >
              Cancel
            </button>
            <button type="submit" className="btn-blood rounded-full px-5 py-2 text-xs font-semibold text-white">
              Submit for Review
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
