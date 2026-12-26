import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall, Search, Send } from 'lucide-react';
import { APP_CONFIG } from '../config/constants';
import { useToast } from '../context/ToastContext';

const FAQS = [
  {
    q: 'How can I register as a blood donor?',
    a: 'Visit Become a Donor, complete the voluntary profile form with your consent preferences, and complete the OTP verification step (simulated in Demo Mode). Final medical eligibility is always checked by qualified staff at a blood centre.',
  },
  {
    q: 'How can I request blood?',
    a: 'Use the Find Blood page to search consenting potential donors and blood-bank directory listings, or submit a request via the Emergency Help Center. Sensitive patient names and numbers are kept masked publicly.',
  },
  {
    q: 'Is RaktSetu free?',
    a: 'Yes. RaktSetu is a community-first coordination platform and never charges patients or donors to connect. Blood transfusion and screening at licensed facilities follow official hospital/government rules.',
  },
  {
    q: 'How can I become an emergency volunteer?',
    a: 'Open the Volunteers page to choose among 6 categories—emergency coordination, donation camps, hospital help desks, awareness, donor outreach, or transport logistics—and join open tasks.',
  },
  {
    q: 'How do I find nearby blood banks?',
    a: 'Go to Hospitals & Blood Banks to filter by state, city, district, PIN code, or category, and switch between List View and the interactive OpenStreetMap view.',
  },
  {
    q: 'How is donor information protected?',
    a: 'RaktSetu follows privacy-first DPDP principles: phone numbers and private addresses are never displayed publicly, contact happens through opt-in alerts, and users can withdraw consent or delete their account anytime.',
  },
  {
    q: 'How do I change my language?',
    a: 'Click the language selector in the top navigation bar to switch among 13 Indian languages, including Urdu with full Right-to-Left (RTL) layout. Your preference is saved across visits.',
  },
  {
    q: 'How do I report incorrect information?',
    a: 'Use the Contact & Support form below to flag an outdated facility listing, suspicious request, or broken detail so platform administrators can review it.',
  },
];

export const FAQSupportPage: React.FC = () => {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [contact, setContact] = useState({ name: '', email: '', subject: 'Incorrect Info Report', message: '' });

  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Support ticket received (Demo)', 'Thank you for helping keep RaktSetu accurate.', 'success');
    setContact({ name: '', email: '', subject: 'Incorrect Info Report', message: '' });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63950]/35 bg-[#E63950]/12 px-3 py-1 text-xs font-semibold text-[#FF8FA3]">
          <HelpCircle className="h-3.5 w-3.5" /> Help Centre
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
          FAQ & Support
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#92929D]">
          Everything you need to know about RaktSetu, privacy protection, and emergency disclaimers.
        </p>

        <div className="relative mx-auto mt-6 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#92929D]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full rounded-full border border-white/12 bg-[#111116] py-2.5 pl-10 pr-4 text-sm text-white focus:border-[#FF355E] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 space-y-3">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="glass overflow-hidden rounded-2xl">
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-display text-sm font-bold text-white sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#FF8FA3] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-white/6 px-5 py-4 text-sm leading-relaxed text-[#92929D]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Form */}
      <div id="contact" className="glass-crimson mt-12 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Contact & Report Center</h2>
            <p className="text-xs text-[#92929D]">Do not use this form for medical emergencies.</p>
          </div>
          <a
            href={`tel:${APP_CONFIG.emergencyNumber}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-4 py-2 text-xs font-bold text-white"
          >
            <PhoneCall className="h-3.5 w-3.5" /> Call 112 for Emergency
          </a>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <input
            required
            value={contact.name}
            onChange={(e) => setContact({ ...contact, name: e.target.value })}
            placeholder="Your Name"
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
          />
          <input
            required
            type="email"
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            placeholder="Email Address"
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none"
          />
          <select
            value={contact.subject}
            onChange={(e) => setContact({ ...contact, subject: e.target.value })}
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none sm:col-span-2"
          >
            <option>Incorrect Info Report</option>
            <option>Hospital / Blood Bank Partnership</option>
            <option>Privacy / DPDP Request</option>
            <option>General Feedback</option>
          </select>
          <textarea
            required
            rows={3}
            value={contact.message}
            onChange={(e) => setContact({ ...contact, message: e.target.value })}
            placeholder="Describe how we can help..."
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white focus:border-[#FF355E] focus:outline-none sm:col-span-2"
          />
          <div className="sm:col-span-2">
            <button type="submit" className="btn-blood inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white">
              <Send className="h-4 w-4" /> Send Message (Demo)
            </button>
          </div>
        </form>
      </div>

      <div id="terms" className="glass mt-8 rounded-3xl p-6 text-xs leading-relaxed text-[#92929D]">
        <h3 className="font-display text-base font-bold text-white">Terms, Disclaimers & DPDP Commitment</h3>
        <p className="mt-2">
          RaktSetu operates as a community coordination interface. In this frontend preview, all sample records are stored locally in your browser and clearly marked as Demo Mode. Always confirm blood compatibility, donor eligibility, and hospital stock directly with qualified healthcare professionals or official portals such as e-RaktKosh.
        </p>
      </div>
    </div>
  );
};
