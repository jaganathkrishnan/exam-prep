import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { storage } from '../../utils/storage';
import {
  LayoutDashboard, BookOpen, CalendarDays, ClipboardList,
  Info, Newspaper, Menu, X, Sun, Moon, Download, Upload
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/syllabus', icon: BookOpen, label: 'Syllabus Tracker' },
  { to: '/planner', icon: CalendarDays, label: 'Study Planner' },
  { to: '/mock-tests', icon: ClipboardList, label: 'Mock Tests' },
  { to: '/exam-info', icon: Info, label: 'Exam Info' },
  { to: '/current-affairs', icon: Newspaper, label: 'Current Affairs' },
];

export default function Layout({ children }) {
  const { state, dispatch } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleTheme = () => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });
  };

  const handleExport = () => {
    const data = storage.exportAll();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exam-prep-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (storage.importAll(ev.target.result)) {
          window.location.reload();
        } else {
          alert('Invalid backup file');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div className="layout">
      <div className="mobile-header">
        <button className="hamburger" onClick={() => setSidebarOpen(true)}>
          <Menu size={22} />
        </button>
        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>ExamPrep</span>
        <button className="btn-icon" onClick={toggleTheme}>
          {state.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <div className={`overlay ${sidebarOpen ? 'visible' : ''}`} onClick={() => setSidebarOpen(false)} />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>ExamPrep</h1>
              <p>SBI PO · RBI Grade B</p>
            </div>
            <button className="btn-icon" onClick={() => setSidebarOpen(false)} style={{ display: sidebarOpen ? 'flex' : 'none' }}>
              <X size={18} />
            </button>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
              end={to === '/'}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {state.theme === 'dark' ? 'Dark' : 'Light'} Mode
            </span>
            <button className="theme-toggle" onClick={toggleTheme}>
              <div className="theme-toggle-knob" />
            </button>
          </div>
          <div className="backup-actions">
            <button className="btn btn-secondary btn-sm" onClick={handleExport} style={{ flex: 1 }}>
              <Download size={14} /> Export
            </button>
            <button className="btn btn-secondary btn-sm" onClick={handleImport} style={{ flex: 1 }}>
              <Upload size={14} /> Import
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content fade-in" key={location.pathname}>
        {children}
      </main>
    </div>
  );
}
