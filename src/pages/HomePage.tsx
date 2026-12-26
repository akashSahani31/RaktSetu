import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Building2,
  Calendar,
  Droplet,
  HeartHandshake,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Sparkles,
  Users,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { HeartbeatLine } from '../components/HeartbeatLine';
import { BLOOD_GROUPS, BLOOD_GROUP_INFO } from '../config/constants';
import { useAppData } from '../context/AppDataContext';

const INDIA_NODES = [
  { id: 'del', name: 'New Delhi', x: 185, y: 118 },
  { id: 'chd', name: 'Chandigarh', x: 165, y: 82 },
  { id: 'lko', name: 'Lucknow', x: 245, y: 138 },
  { id: 'guw', name: 'Guwahati', x: 378, y: 145 },
  { id: 'ahm', name: 'Ahmedabad', x: 118, y: 204 },
  { id: 'kol', name: 'Kolkata', x: 324, y: 206 },
  { id: 'mum', name: 'Mumbai', x: 126, y: 266 },
  { id: 'bhu', name: 'Bhubaneswar', x: 294, y: 242 },
  { id: 'hyd', name: 'Hyderabad', x: 206, y: 288 },
  { id: 'blr', name: 'Bengaluru', x: 186, y: 356 },
  { id: 'chn', name: 'Chennai', x: 238, y: 352 },
  { id: 'koc', name: 'Kochi', x: 170, y: 408 },
];

const INDIA_LINKS: [string, string][] = [
  ['chd', 'del'],
  ['del', 'lko'],
  ['del', 'ahm'],
  ['lko', 'kol'],
  ['kol', 'guw'],
  ['kol', 'bhu'],
  ['ahm', 'mum'],
  ['mum', 'hyd'],
  ['bhu', 'hyd'],
  ['hyd', 'blr'],
  ['hyd', 'chn'],
  ['blr', 'chn'],
  ['blr', 'koc'],
  ['del', 'hyd'],
  ['mum', 'blr'],
];

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55 },
};

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { campaigns, stories, facilities, requests } = useAppData();

  const nodeMap = Object.fromEntries(INDIA_NODES.map((n) => [n.id, n]));

  const quickActions = [
    {
      title: t('quickActions.needBloodTitle'),
      desc: t('quickActions.needBloodDesc'),
      to: '/find-blood',
      icon: Droplet,
      cta: 'Search Directory',
      gradient: 'from-[#FF355E]/22 via-[#240710]/70 to-[#111116]',
      border: 'border-[#E63950]/30 hover:border-[#FF355E]/70',
    },
    {
      title: t('quickActions.donateTitle'),
      desc: t('quickActions.donateDesc'),
      to: '/become-a-donor',
      icon: HeartHandshake,
      cta: 'Register Free',
      gradient: 'from-[#E63950]/18 via-[#181016]/80 to-[#111116]',
      border: 'border-white/10 hover:border-[#FF8FA3]/55',
    },
    {
      title: t('quickActions.volunteerTitle'),
      desc: t('quickActions.volunteerDesc'),
      to: '/volunteers',
      icon: Siren,
      cta: 'Join Squad',
      gradient: 'from-[#C8102E]/24 via-[#240710]/75 to-[#111116]',
      border: 'border-[#C8102E]/35 hover:border-[#FF355E]/70',
    },
    {
      title: t('quickActions.banksTitle'),
      desc: t('quickActions.banksDesc'),
      to: '/hospitals',
      icon: Building2,
      cta: 'Open Map',
      gradient: 'from-[#FF8FA3]/14 via-[#16141C]/85 to-[#111116]',
      border: 'border-white/10 hover:border-[#E63950]/55',
    },
  ];

  const steps = [
    { num: '01', title: t('howItWorks.step1Title'), desc: t('howItWorks.step1Desc'), icon: Users },
    { num: '02', title: t('howItWorks.step2Title'), desc: t('howItWorks.step2Desc'), icon: Droplet },
    { num: '03', title: t('howItWorks.step3Title'), desc: t('howItWorks.step3Desc'), icon: ShieldCheck },
    { num: '04', title: t('howItWorks.step4Title'), desc: t('howItWorks.step4Desc'), icon: Activity },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ================= HERO SECTION ================= */}
      <section className="relative mx-auto flex min-h-[calc(100vh-105px)] max-w-7xl flex-col justify-center px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E63950]/35 bg-[#E63950]/12 px-4 py-1.5 text-xs font-semibold text-[#FF8FA3]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#FF355E]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF355E]" />
              </span>
              {t('hero.eyebrow')}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {t('hero.headlineLine1')}
              <br />
              <span className="text-gradient-blood">{t('hero.headlineLine2')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#92929D] sm:text-lg"
            >
              {t('hero.subtext')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/find-blood"
                className="btn-blood inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              >
                <Droplet className="h-4 w-4" />
                {t('hero.ctaFind')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/become-a-donor"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#FF8FA3]/50 hover:bg-white/[0.1]"
              >
                <HeartHandshake className="h-4 w-4 text-[#FF8FA3]" />
                {t('hero.ctaDonor')}
              </Link>
              <Link
                to="/volunteers"
                className="inline-flex items-center gap-2 rounded-full border border-[#E63950]/30 bg-[#240710]/60 px-5 py-3.5 text-sm font-semibold text-[#FF8FA3] transition hover:border-[#FF355E] hover:text-white"
              >
                <Users className="h-4 w-4" />
                {t('hero.ctaVolunteer')}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-8 max-w-lg"
            >
              <HeartbeatLine />
              <p className="mt-1 text-xs text-[#92929D]">
                {t('brand.tagline')} · <span className="text-[#FF8FA3]">{t('brand.meaning')}</span>
              </p>
            </motion.div>
          </div>

          {/* Interactive India Bridge Network Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="glass-crimson relative overflow-hidden rounded-[2rem] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between border-b border-white/8 pb-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF8FA3]">
                    RaktSetu Bridge Topology
                  </p>
                  <p className="text-xs text-[#92929D]">Pan-India Demo Network Preview</p>
                </div>
                <span className="rounded-full border border-[#FF355E]/35 bg-[#FF355E]/15 px-2.5 py-1 text-[10px] font-semibold text-[#FF8FA3]">
                  SAMPLE
                </span>
              </div>

              <svg viewBox="0 0 460 460" className="mx-auto mt-2 h-[330px] w-full sm:h-[360px]">
                <defs>
                  <radialGradient id="netGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E63950" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#09090D" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="220" cy="235" r="190" fill="url(#netGlow)" />
                {/* Stylized orbital rings */}
                <circle cx="220" cy="235" r="165" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 6" />
                <circle cx="220" cy="235" r="115" fill="none" stroke="rgba(230,57,80,0.12)" strokeDasharray="3 5" />

                {/* Bridge Connections */}
                {INDIA_LINKS.map(([a, b], idx) => {
                  const n1 = nodeMap[a];
                  const n2 = nodeMap[b];
                  return (
                    <line
                      key={idx}
                      x1={n1.x}
                      y1={n1.y}
                      x2={n2.x}
                      y2={n2.y}
                      stroke="rgba(255,53,94,0.38)"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* City Nodes */}
                {INDIA_NODES.map((node, i) => (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={i % 3 === 0 ? 11 : 7}
                      fill="rgba(255,53,94,0.18)"
                      stroke="rgba(255,143,163,0.45)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={i % 3 === 0 ? 4.5 : 3}
                      fill={i % 2 === 0 ? '#FF355E' : '#FF8FA3'}
                    />
                    <text
                      x={node.x + 10}
                      y={node.y + 4}
                      fill="rgba(248,248,250,0.78)"
                      fontSize="10"
                      fontFamily="Inter, sans-serif"
                    >
                      {node.name}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="mt-2 grid grid-cols-3 gap-2 rounded-2xl border border-white/8 bg-[#09090D]/60 p-3 text-center">
                <div>
                  <p className="font-display text-lg font-bold text-white">13</p>
                  <p className="text-[10px] text-[#92929D]">Indian Languages</p>
                </div>
                <div className="border-x border-white/8">
                  <p className="font-display text-lg font-bold text-[#FF8FA3]">{facilities.length}</p>
                  <p className="text-[10px] text-[#92929D]">Directory Hubs</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">{requests.length}</p>
                  <p className="text-[10px] text-[#92929D]">Demo Trackers</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live-looking Stats (Clearly Labeled Sample Data) */}
        <motion.div
          {...fadeUp}
          className="mt-14 rounded-3xl border border-white/10 bg-[#111116]/75 p-6 backdrop-blur-xl sm:p-8"
        >
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              { label: t('hero.stats.donors'), value: 11240, suffix: '+', color: 'text-white' },
              { label: t('hero.stats.banks'), value: 412, suffix: '+', color: 'text-[#FF8FA3]' },
              { label: t('hero.stats.volunteers'), value: 2890, suffix: '+', color: 'text-white' },
              { label: t('hero.stats.fulfilled'), value: 4360, suffix: '+', color: 'text-[#FF355E]' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className={`font-display text-3xl font-extrabold sm:text-4xl ${stat.color}`}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs font-medium text-[#92929D] sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2 border-t border-white/8 pt-3 text-[11px] text-[#92929D]">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#FF8FA3]" />
            {t('hero.statsDisclaimer')}
          </p>
        </motion.div>
      </section>

      {/* ================= QUICK ACTIONS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8FA3]">Quick Access</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {t('quickActions.title')}
            </h2>
          </div>
          <Link to="/emergency" className="text-sm font-semibold text-[#FF8FA3] hover:underline">
            Need urgent emergency help? →
          </Link>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={card.to}
                  className={`group flex h-full flex-col justify-between rounded-3xl border bg-gradient-to-br p-6 transition duration-300 hover:-translate-y-1.5 ${card.gradient} ${card.border}`}
                >
                  <div>
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.07] text-[#FF8FA3] ring-1 ring-white/10 transition group-hover:scale-105 group-hover:bg-[#E63950] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#92929D]">{card.desc}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8FA3] group-hover:text-white">
                    {card.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= HOW RAKTSETU WORKS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8FA3]">Transparent Workflow</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {t('howItWorks.title')}
          </h2>
          <p className="mt-3 text-sm text-[#92929D] sm:text-base">{t('howItWorks.subtitle')}</p>
        </motion.div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-10 right-10 top-12 hidden h-px bg-gradient-to-r from-transparent via-[#E63950]/50 to-transparent lg:block" />
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass relative rounded-3xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold text-gradient-blood">
                    {step.num}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E63950]/15 text-[#FF8FA3] ring-1 ring-[#E63950]/30">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#92929D]">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= BLOOD GROUP AWARENESS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8FA3]">ABO / Rh Explorer</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {t('bloodGroups.title')}
            </h2>
            <p className="mt-2 text-sm text-[#92929D] sm:text-base">{t('bloodGroups.subtitle')}</p>
          </div>
          <Link
            to="/find-blood"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8FA3] hover:underline"
          >
            Browse all groups <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {BLOOD_GROUPS.map((group) => {
            const info = BLOOD_GROUP_INFO[group];
            return (
              <Link
                key={group}
                to={`/find-blood?group=${encodeURIComponent(group)}`}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br p-5 transition duration-300 hover:-translate-y-1 hover:border-[#FF355E]/60 ${info.accent}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-4xl font-extrabold text-white transition group-hover:text-[#FF8FA3]">
                    {group}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white/85">
                    {info.rarityLabel}
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold text-[#FF8FA3]">{info.trait}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F8F8FA]/72">{info.shortNote}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-white/80 group-hover:text-white">
                  Search {group} <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>

        <p className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-xs text-amber-200/90">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>{t('bloodGroups.disclaimer')}</span>
        </p>
      </section>

      {/* ================= COMMUNITY IMPACT ================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8FA3]">Humanity in Action</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {t('communityImpact.title')}
            </h2>
            <p className="mt-2 text-sm text-[#92929D]">{t('communityImpact.subtitle')}</p>
          </div>
          <Link to="/community" className="text-sm font-semibold text-[#FF8FA3] hover:underline">
            Explore Community Hub →
          </Link>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Upcoming Campaigns */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80">
              <Calendar className="h-4 w-4 text-[#FF8FA3]" /> Upcoming Donation Drives (Demo)
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {campaigns.slice(0, 2).map((camp) => (
                <div key={camp.id} className="glass rounded-3xl p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-[#E63950]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#FF8FA3]">
                      Sample Drive
                    </span>
                    <h4 className="mt-3 font-display text-lg font-bold text-white">{camp.title}</h4>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#92929D]">
                      <MapPin className="h-3.5 w-3.5 text-[#FF8FA3]" /> {camp.city}, {camp.state}
                    </p>
                    <p className="mt-1 text-xs text-[#92929D]">{camp.date} · {camp.time}</p>
                  </div>
                  <Link
                    to="/community"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#FF8FA3] hover:underline"
                  >
                    View & RSVP <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Community Story Highlight */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80">
              <Sparkles className="h-4 w-4 text-[#FF8FA3]" /> Stories & Awareness (Sample)
            </h3>
            <div className="glass-crimson rounded-3xl p-6 space-y-4">
              {stories.slice(0, 2).map((st) => (
                <div key={st.id} className="border-b border-white/8 pb-4 last:border-0 last:pb-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FF8FA3]">
                    {st.city} · Demo Story
                  </span>
                  <h4 className="mt-1 font-display text-base font-bold text-white">{st.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#92929D]">{st.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <motion.div
          {...fadeUp}
          className="glass-crimson relative overflow-hidden rounded-[2.5rem] px-6 py-14 text-center sm:px-12"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#FF355E]/25 blur-[90px]" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-[#FF8FA3]">
            Join the Bridge
          </p>
          <h2 className="relative mx-auto mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t('communityImpact.finalCtaTitle')}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm text-[#92929D] sm:text-base">
            Create your voluntary donor profile, explore upcoming community camps, or stand ready as an emergency volunteer.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/become-a-donor"
              className="btn-blood inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
            >
              <HeartHandshake className="h-4 w-4" />
              {t('communityImpact.finalCtaDonor')}
            </Link>
            <Link
              to="/community"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.12]"
            >
              {t('communityImpact.finalCtaCommunity')}
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
