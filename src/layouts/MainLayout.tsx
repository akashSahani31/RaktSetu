import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BloodCellBackground } from '../components/BloodCellBackground';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BottomNav } from '../components/BottomNav';
import { WelcomeLanguageModal } from '../components/WelcomeLanguageModal';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const alreadyPicked = localStorage.getItem('raktsetu_lang_selected');
    if (!alreadyPicked) {
      const timer = setTimeout(() => setShowWelcome(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#09090D] text-[#F8F8FA]">
      <BloodCellBackground />
      <Navbar />
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <WelcomeLanguageModal open={showWelcome} onClose={() => setShowWelcome(false)} />
    </div>
  );
};
