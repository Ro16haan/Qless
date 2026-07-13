/**
 * App.jsx — Root application component.
 * 
 * Sets up routing and context providers.
 * Routes:
 *   /                    → Landing Page
 *   /join                → Patient: Join Queue
 *   /queue/:token        → Patient: Track Queue
 *   /dashboard           → Reception: Overview
 *   /dashboard/analytics → Analytics
 *   /dashboard/settings  → Settings
 */
import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { QueueProvider } from './contexts/QueueContext';
import { ToastProvider } from './contexts/ToastContext';

// Layout
import DashboardLayout from './components/layout/DashboardLayout';

// Lazy load pages for route-based code splitting
const LandingPage = lazy(() => import('./components/landing/LandingPage'));
const JoinQueue = lazy(() => import('./components/patient/JoinQueue'));
const QueueTracker = lazy(() => import('./components/patient/QueueTracker'));
const Overview = lazy(() => import('./components/dashboard/Overview'));
const Analytics = lazy(() => import('./components/dashboard/Analytics'));
const Settings = lazy(() => import('./components/dashboard/Settings'));

// Premium, brand-aligned loading fallback spinner
const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#ffffff',
  }}>
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '16px',
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        border: '3px solid #e2e8f0',
        borderTopColor: '#0284c7',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
      }} />
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '14px',
        color: '#64748b',
        fontWeight: 500,
      }}>
        Loading...
      </span>
    </div>
  </div>
);

function App() {
  return (
    <ToastProvider>
      <QueueProvider>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            {/* Marketing */}
            <Route path="/" element={<LandingPage />} />

            {/* Patient Flow */}
            <Route path="/join" element={<JoinQueue />} />
            <Route path="/queue/:token" element={<QueueTracker />} />

            {/* Dashboard (wrapped in layout) */}
            <Route path="/dashboard" element={<DashboardLayout><Overview /></DashboardLayout>} />
            <Route path="/dashboard/queue" element={<DashboardLayout><Overview /></DashboardLayout>} />
            <Route path="/dashboard/analytics" element={<DashboardLayout><Analytics /></DashboardLayout>} />
            <Route path="/dashboard/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
          </Routes>
        </Suspense>
      </QueueProvider>
    </ToastProvider>
  );
}

export default App;
