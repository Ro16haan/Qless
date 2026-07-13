/**
 * Sidebar — Dashboard navigation panel.
 *
 * Sections: Main (Overview, Queue, Analytics), Settings
 * Mobile: slide-in overlay with close button
 */
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ListOrdered,
  BarChart3,
  Settings,
  X,
} from 'lucide-react';
import '../../App.css';

const MAIN_NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Overview', end: true },
  { to: '/dashboard/queue', icon: ListOrdered, label: 'Queue' },
  { to: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
];

const SETTINGS_NAV = [
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar({ isOpen = false, onToggle }) {
  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay${isOpen ? ' open' : ''}`}
        onClick={onToggle}
      />

      <aside className={`sidebar${isOpen ? ' open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-header">
          <span className="navbar-logo" style={{ fontSize: 20 }}>
            <span className="navbar-logo-q">Q</span>Line
          </span>

          {/* Mobile close */}
          <button
            className="sidebar-mobile-close"
            onClick={onToggle}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="sidebar-section">
            <div className="sidebar-section-label">Main</div>
            {MAIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `sidebar-link${isActive ? ' active' : ''}`
                }
                onClick={onToggle}
              >
                <item.icon className="sidebar-link-icon" />
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="sidebar-section">
            <div className="sidebar-section-label">Settings</div>
            {SETTINGS_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-link${isActive ? ' active' : ''}`
                }
                onClick={onToggle}
              >
                <item.icon className="sidebar-link-icon" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-clinic-name">QLine Clinic</div>
          <span className="sidebar-demo-badge">● Demo Mode</span>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
