import React, { useState, useEffect } from 'react';
import { MapPin, Sparkles, Utensils, Plane, Info, ArrowRight, PlusCircle, Search } from 'lucide-react';
import { destinationsData } from '../data/travelData';

export default function Destinations({ activeDestinationId, setActiveDestinationId, setActiveTab, onOpenCreateTrip }) {
  const [selectedDest, setSelectedDest] = useState(destinationsData[0]);
  const [activeSubTab, setActiveSubTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle selected destination syncing
  useEffect(() => {
    if (activeDestinationId) {
      const dest = destinationsData.find(d => d.id === activeDestinationId);
      if (dest) {
        setSelectedDest(dest);
      }
    }
  }, [activeDestinationId]);

  const filteredDestinations = destinationsData.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectDest = (dest) => {
    setSelectedDest(dest);
    setActiveDestinationId(dest.id);
    setActiveSubTab('overview');
  };

  return (
    <div className="destinations-page fade-in">
      <div className="destinations-layout">
        
        {/* Left Side: Destination Directory */}
        <div className="destinations-sidebar glass">
          <div className="sidebar-search">
            <h3>Explore Worlds</h3>
            <div className="search-box glass">
              <Search size={16} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search country/city..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="sidebar-list">
            {filteredDestinations.map(dest => (
              <button 
                key={dest.id}
                onClick={() => handleSelectDest(dest)}
                className={`sidebar-item ${selectedDest.id === dest.id ? 'active' : ''}`}
              >
                <img src={dest.image} alt={dest.name} className="sidebar-thumb" />
                <div className="sidebar-item-info">
                  <h4>{dest.name}</h4>
                  <p>{dest.country}</p>
                </div>
              </button>
            ))}
            {filteredDestinations.length === 0 && (
              <div className="empty-search">No destinations found.</div>
            )}
          </div>
        </div>

        {/* Right Side: Rich Details Display */}
        <div className="destination-details-container glass">
          <div className="details-hero">
            <img src={selectedDest.image} alt={selectedDest.name} className="details-hero-img" />
            <div className="details-hero-overlay"></div>
            <div className="details-hero-content">
              <div className="details-badge">
                <MapPin size={14} />
                <span>{selectedDest.country}</span>
              </div>
              <h1>{selectedDest.name}</h1>
              <p className="details-specialty-highlight">✨ {selectedDest.specialty}</p>
            </div>
          </div>

          {/* Sub-tabs Navigation */}
          <div className="details-tabs">
            {['overview', 'packages', 'places', 'restaurants'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`details-tab-btn ${activeSubTab === tab ? 'active' : ''}`}
              >
                {tab === 'overview' && <Info size={16} />}
                {tab === 'packages' && <Plane size={16} />}
                {tab === 'places' && <Sparkles size={16} />}
                {tab === 'restaurants' && <Utensils size={16} />}
                <span className="capitalize">{tab}</span>
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          <div className="details-body">
            
            {/* Overview Tab */}
            {activeSubTab === 'overview' && (
              <div className="tab-content overview-tab fade-in">
                <h3 className="tab-section-title">About the Destination</h3>
                <p className="destination-description">{selectedDest.description}</p>
                
                <h3 className="tab-section-title mt-4">Local Traveler Tip</h3>
                <div className="tip-box glass">
                  <span className="tip-avatar">🌍</span>
                  <div>
                    <h5>Insider Knowledge</h5>
                    <p>When booking {selectedDest.name}, look into co-traveler group packages to save on tours. Split a rental car or boat cruise with other TravelEasy members in the Co-Traveler tab to maximize budgets.</p>
                  </div>
                </div>

                <div className="details-action-banner glass">
                  <div>
                    <h4>Want to go here with others?</h4>
                    <p>Find co-travelers planning itineraries to {selectedDest.name}.</p>
                  </div>
                  <div className="action-buttons">
                    <button 
                      className="btn-primary"
                      onClick={() => {
                        setActiveTab('matchmaker');
                      }}
                    >
                      <span>Find Group Buddies</span>
                      <ArrowRight size={16} />
                    </button>
                    <button 
                      className="btn-secondary"
                      onClick={() => onOpenCreateTrip(selectedDest.id)}
                    >
                      <PlusCircle size={16} />
                      <span>Start a Group</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Packages Tab */}
            {activeSubTab === 'packages' && (
              <div className="tab-content packages-tab fade-in">
                <h3 className="tab-section-title">Coordinated Tour Packages</h3>
                <p className="tab-section-subtitle">Book as a group and save up to 25% on these curated itineraries.</p>
                
                <div className="packages-grid">
                  {selectedDest.packages.map((pkg, idx) => (
                    <div key={idx} className="package-card glass">
                      <div className="package-header">
                        <span className="package-tag">{pkg.type}</span>
                        <span className="package-price">{pkg.price}</span>
                      </div>
                      <h3>{pkg.title}</h3>
                      <p className="package-duration">⏱️ {pkg.duration}</p>
                      <p className="package-desc">{pkg.description}</p>
                      <button 
                        className="btn-primary w-full justify-center mt-4"
                        onClick={() => alert(`Redirecting to custom booking form for "${pkg.title}" with group discount. Gather 3+ members in Co-Travelers to activate!`)}
                      >
                        Inquire Group Discount
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Places Tab */}
            {activeSubTab === 'places' && (
              <div className="tab-content places-tab fade-in">
                <h3 className="tab-section-title">Must-Visit Hotspots</h3>
                <p className="tab-section-subtitle">The top monuments, sights, and hidden gems you cannot miss.</p>
                
                <div className="places-list">
                  {selectedDest.places.map((place, idx) => (
                    <div key={idx} className="place-item glass">
                      <img src={place.image} alt={place.name} className="place-item-img" />
                      <div className="place-item-info">
                        <div className="place-item-header">
                          <h4>{place.name}</h4>
                          <span className="place-badge">{place.tag}</span>
                        </div>
                        <p>{place.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Restaurants Tab */}
            {activeSubTab === 'restaurants' && (
              <div className="tab-content restaurants-tab fade-in">
                <h3 className="tab-section-title">Local Dining & Food Secrets</h3>
                <p className="tab-section-subtitle">Where to eat, what to try, and how much it costs.</p>
                
                <div className="restaurants-grid">
                  {selectedDest.restaurants.map((rest, idx) => (
                    <div key={idx} className="restaurant-card glass">
                      <div className="rest-header">
                        <div>
                          <h4>{rest.name}</h4>
                          <p className="rest-cuisine">{rest.cuisine} • {rest.type}</p>
                        </div>
                        <span className="rest-price">{rest.priceRange}</span>
                      </div>
                      <p className="rest-desc">{rest.desc}</p>
                      <div className="rest-specialty">
                        <span>⭐ Signature:</span> {rest.special}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
