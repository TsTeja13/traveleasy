import React, { useState } from 'react';
import { Compass, Users, Globe, BookOpen, Menu, X } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Explore', icon: Globe },
    { id: 'destinations', label: 'Destinations', icon: Compass },
    { id: 'matchmaker', label: 'Co-Travelers', icon: Users },
    { id: 'about', label: 'Travel Philosophy', icon: BookOpen },
  ];

  return (
    <nav className="navbar-container">
      <div className="navbar-content glass">
        <div className="navbar-logo" onClick={() => setActiveTab('home')}>
          <Compass className="logo-icon animate-spin-slow" />
          <span className="logo-text">Travel<span className="accent">Easy</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-links">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {activeTab === item.id && <span className="active-indicator" />}
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="mobile-menu glass fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`mobile-nav-link ${activeTab === item.id ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
