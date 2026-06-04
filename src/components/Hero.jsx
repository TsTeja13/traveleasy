import React, { useState } from 'react';
import { Search, MapPin, Calendar, ArrowRight } from 'lucide-react';

export default function Hero({ onSearch, onExploreGroups }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="hero-container fade-in">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge glass">
          <span className="badge-dot"></span>
          <span>World Tour Matchmaking Platform</span>
        </div>
        
        <h1 className="hero-title">
          Travel Farther. <br />
          Travel <span className="text-gradient">Together</span>.
        </h1>
        
        <p className="hero-subtitle">
          Join thousands of global explorers coordinate itineraries, share packages, discover local culinary secrets, and embark on group adventures of a lifetime.
        </p>

        <form onSubmit={handleSubmit} className="hero-search-bar glass">
          <div className="search-input-wrapper">
            <MapPin className="input-icon" />
            <input 
              type="text" 
              placeholder="Where is your next destination?" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <button type="submit" className="btn-primary search-btn">
            <span>Find Co-Travelers</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">12,400+</span>
            <span className="stat-label">Active Groups</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">140+</span>
            <span className="stat-label">Countries</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Safety Rating</span>
          </div>
        </div>
      </div>
      
      {/* Visual background details */}
      <div className="floating-sphere sphere-1"></div>
      <div className="floating-sphere sphere-2"></div>
    </div>
  );
}
