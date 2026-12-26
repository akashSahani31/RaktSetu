import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, Heart, ShieldCheck, Sparkles, Target, Users } from 'lucide-react';
import { HeartbeatLine } from '../components/HeartbeatLine';

export const AboutPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-crimson rounded-[2rem] p-8 sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63950]/40 bg-[#E63950]/15 px-3 py-1 text-xs font-semibold text-[#FF8FA3]">
          <Heart className="h-3.5 w-3.5" /> Rakt = Blood · Setu = Bridge
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-white sm:text-5xl">
          {t('pages.aboutTitle')}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F8F8FA]/85 sm:text-lg">
          {t('pages.aboutMission')}
        </p>
        <HeartbeatLine className="mt-6" />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="glass rounded-3xl p-7">
          <Target className="h-7 w-7 text-[#FF8FA3]" />
          <h2 className="mt-4 font-display text-2xl font-bold text-white">Our Mission</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#92929D]">
            To build a connected Indian community where finding blood, helping patients and supporting emergency healthcare becomes easier, faster and more accessible to everyone — regardless of language, city, or background.
          </p>
        </div>

        <div className="glass rounded-3xl p-7">
          <Sparkles className="h-7 w-7 text-[#FF8FA3]" />
          <h2 className="mt-4 font-display text-2xl font-bold text-white">Our Vision</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#92929D]">
            A future where no family searches alone during a blood emergency — backed by verified blood-bank discovery, compassionate emergency volunteers, and privacy-respecting digital infrastructure across India.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Globe,
            title: 'Built for All of India',
            desc: 'Designed from day one for 13 Indian languages including Urdu RTL support so accessibility never stops at English.',
          },
          {
            icon: ShieldCheck,
            title: 'Safety & DPDP Privacy',
            desc: 'Phone numbers and patient names are never exposed publicly. Medical eligibility is always confirmed by qualified doctors.',
          },
          {
            icon: Users,
            title: 'Community + Healthcare',
            desc: 'We complement — never replace — licensed blood banks, e-RaktKosh, hospitals, and emergency services like 112.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="glass rounded-3xl p-6">
              <Icon className="h-6 w-6 text-[#FF8FA3]" />
              <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#92929D]">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="glass mt-8 rounded-3xl p-7">
        <h2 className="font-display text-2xl font-bold text-white">Future Roadmap</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3 text-xs">
          <div className="rounded-2xl border border-white/8 bg-[#09090D]/60 p-4">
            <span className="font-bold text-[#FF8FA3]">Phase 1 · Current Preview</span>
            <p className="mt-1.5 text-[#92929D]">Interactive frontend, 13 languages, Leaflet maps, Supabase schema & demo workflows.</p>
          </div>
          <div className="rounded-2xl border border-white/8 bg-[#09090D]/60 p-4">
            <span className="font-bold text-[#FF8FA3]">Phase 2 · Verified Backend</span>
            <p className="mt-1.5 text-[#92929D]">Supabase Auth, OTP verification, hospital admin verification desks, and real-time alerts.</p>
          </div>
          <div className="rounded-2xl border border-white/8 bg-[#09090D]/60 p-4">
            <span className="font-bold text-[#FF8FA3]">Phase 3 · Authorized APIs</span>
            <p className="mt-1.5 text-[#92929D]">Official partnerships for authorized e-RaktKosh & state blood-bank datasets.</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/become-a-donor" className="btn-blood rounded-full px-6 py-2.5 text-xs font-semibold text-white">
            Become a Donor
          </Link>
          <Link to="/volunteers" className="rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/[0.08]">
            Join as Volunteer
          </Link>
        </div>
      </div>
    </div>
  );
};
