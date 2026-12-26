import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MainLayout } from './layouts/MainLayout';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { HomePage } from './pages/HomePage';

// Lazy-loaded routes for fast initial load
const FindBloodPage = lazy(() => import('./pages/FindBloodPage').then((m) => ({ default: m.FindBloodPage })));
const BecomeDonorPage = lazy(() => import('./pages/BecomeDonorPage').then((m) => ({ default: m.BecomeDonorPage })));
const EmergencyHelpPage = lazy(() => import('./pages/EmergencyHelpPage').then((m) => ({ default: m.EmergencyHelpPage })));
const VolunteersPage = lazy(() => import('./pages/VolunteersPage').then((m) => ({ default: m.VolunteersPage })));
const HospitalsPage = lazy(() => import('./pages/HospitalsPage').then((m) => ({ default: m.HospitalsPage })));
const FacilityDetailsPage = lazy(() => import('./pages/FacilityDetailsPage').then((m) => ({ default: m.FacilityDetailsPage })));
const CommunityPage = lazy(() => import('./pages/CommunityPage').then((m) => ({ default: m.CommunityPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const FAQSupportPage = lazy(() => import('./pages/FAQSupportPage').then((m) => ({ default: m.FAQSupportPage })));
const LoginPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.RegisterPage })));
const ProfilePage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.ProfilePage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));

const PageLoader: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-5">
    <div className="skeleton h-10 w-64 rounded-2xl" />
    <div className="skeleton h-5 w-96 max-w-full rounded-xl" />
    <div className="grid gap-4 md:grid-cols-3 pt-4">
      <div className="skeleton h-48 rounded-3xl" />
      <div className="skeleton h-48 rounded-3xl" />
      <div className="skeleton h-48 rounded-3xl" />
    </div>
  </div>
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <AppDataProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route
                    path="/find-blood"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <FindBloodPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/become-a-donor"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <BecomeDonorPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/emergency"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <EmergencyHelpPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/volunteers"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <VolunteersPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/hospitals"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <HospitalsPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/hospitals/:id"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <FacilityDetailsPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/community"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <CommunityPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/about"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <AboutPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/faq"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <FAQSupportPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/login"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <LoginPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/register"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <RegisterPage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <ProfilePage />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      <Suspense fallback={<PageLoader />}>
                        <AdminDashboardPage />
                      </Suspense>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </AppDataProvider>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  );
};

export default App;
