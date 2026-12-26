import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Building2, Droplet, HeartHandshake, Home, Siren } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { t } = useTranslation();

  const items = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/find-blood', label: 'Find', icon: Droplet },
    { to: '/emergency', label: 'SOS', icon: Siren, emergency: true },
    { to: '/become-a-donor', label: 'Donate', icon: HeartHandshake },
    { to: '/hospitals', label: 'Banks', icon: Building2 },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0B0B10]/92 px-2 pt-1.5 backdrop-blur-2xl pb-safe md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex max-w-md items-center justify-around">
        {items.map(({ to, label, icon: Icon, emergency }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-medium transition ${
                emergency
                  ? 'text-white'
                  : isActive
                  ? 'text-[#FF8FA3]'
                  : 'text-[#92929D]'
              }`
            }
          >
            {({ isActive }) =>
              emergency ? (
                <>
                  <span className="-mt-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#09090D] bg-gradient-to-br from-[#FF355E] to-[#C8102E] shadow-[0_0_24px_rgba(255,53,94,0.6)]">
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                  <span className="font-bold text-[#FF8FA3]">{label}</span>
                </>
              ) : (
                <>
                  <Icon className={`h-5 w-5 ${isActive ? 'text-[#FF355E]' : ''}`} />
                  <span>{label}</span>
                </>
              )
            }
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
