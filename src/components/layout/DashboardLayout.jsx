/**
 * DashboardLayout — Wrapper for all dashboard pages.
 *
 * Renders Sidebar + main content area + ToastContainer.
 * Mobile hamburger toggles sidebar visibility.
 */
import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { ToastContainer } from '../ui/Toast';
import '../../App.css';

export function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleToggle = () => setSidebarOpen((prev) => !prev);

  return (
    <div className="dashboard-layout">
      <Sidebar isOpen={sidebarOpen} onToggle={handleToggle} />

      {/* Mobile toggle */}
      <button
        className="dashboard-mobile-toggle"
        onClick={handleToggle}
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      <main className="dashboard-main">{children}</main>

      <ToastContainer />
    </div>
  );
}

export default DashboardLayout;
