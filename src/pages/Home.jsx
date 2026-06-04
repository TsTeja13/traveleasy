import React from 'react';
import Hero from '../components/Hero';
import { Compass, Users, Sparkles, Navigation, DollarSign, Heart } from 'lucide-react';
import { destinationsData } from '../data/travelData';

export default function Home({ setActiveTab, onSearch }) {
  // Take first 3 destinations for trending
  const trendingDestinations = destinationsData.slice(0, 3);

  return (
    <div className="home-page fade-in">
      <Hero 
        onSearch={(q) => {
          onSearch(q);
          setActiveTab('matchmaker');
        }}
      />

      {/* Feature Grid Section */}
      <section className="home-section">
        <h2 className="section-title text-center">Why Travel <span className="text-gradient">Together</span>?</h2>
        <p className="section-subtitle text-center">Embarking on journeys with others opens doors that solo travel simply cannot.</p>
        
        <div className="features-grid">
          <div className="feature-card glass">
            <div className="feature-icon-wrapper cyan">
              <DollarSign size={24} />
            </div>
            <h3>Shared Expenses</h3>
            <p>Split costs on accommodation, private charters, transport, food tours, and bundle packages to save up to 40%.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon-wrapper emerald">
              <Users size={24} />
            </div>
            <h3>Safety in Numbers</h3>
            <p>Explore unfamiliar cities, hike remote mountains, or navigate chaotic local markets with a supportive crew.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon-wrapper gold">
              <Sparkles size={24} />
            </div>
            <h3>Instant Friendships</h3>
            <p>Share spectacular sunset views, bucket-list achievements, and legendary dining tables with like-minded globetrotters.</p>
          </div>
        </div>
      </section>

      {/* Trending Destinations Section */}
      <section className="home-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Trending <span className="text-gradient">Destinations</span></h2>
            <p className="section-subtitle">The most popular spots on our matching radar right now.</p>
          </div>
          <button className="btn-secondary" onClick={() => setActiveTab('destinations')}>
            View All Destinations
          </button>
        </div>

        <div className="trending-grid">
          {trendingDestinations.map(dest => (
            <div 
              key={dest.id} 
              className="trending-card glass" 
              onClick={() => {
                onSearch(dest.id);
                setActiveTab('destinations');
              }}
            >
              <div className="trending-image-container">
                <img src={dest.image} alt={dest.name} className="trending-image" />
                <span className="trending-badge">{dest.country}</span>
              </div>
              <div className="trending-info">
                <h3>{dest.name}</h3>
                <p className="trending-desc">{dest.description.slice(0, 100)}...</p>
                <div className="trending-footer">
                  <span className="trending-specialty">✨ {dest.places[0].name}</span>
                  <span className="trending-link">Explore Details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Step by Step Flow */}
      <section className="home-section flow-section glass">
        <h2 className="section-title text-center">Your Path to <span className="text-gradient">Adventure</span></h2>
        <div className="flow-steps">
          <div className="flow-step">
            <div className="step-number">1</div>
            <h4>Explore Places</h4>
            <p>Pick Kyoto shrines, Santorini beaches, or Cairo tombs.</p>
          </div>
          <div className="flow-arrow"></div>
          <div className="flow-step">
            <div className="step-number">2</div>
            <h4>Join a Cohort</h4>
            <p>Browse active groups or launch your own customized trip.</p>
          </div>
          <div className="flow-arrow"></div>
          <div className="flow-step">
            <div className="step-number">3</div>
            <h4>Chat & Book</h4>
            <p>Converse in real-time and secure group tour packages.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-section">
        <h2 className="section-title text-center">Travelers <span className="text-gradient-gold">Stories</span></h2>
        <div className="testimonials-grid">
          <div className="testimonial-card glass">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"I was skeptical about travel buddies, but joining the Zen Seekers group to Kyoto changed my life. We booked a private temple meditation, split a gorgeous machiya villa, and made lifelong friends."</p>
            <div className="testimonial-user">
              <span className="user-avatar">🎒</span>
              <div>
                <h5>Mark Robinson</h5>
                <p className="user-tag">Joined Kyoto Group, Oct 2025</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card glass">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"The catamaran tour in Santorini was booked out everywhere, but Elena in our TravelEasy group had pre-secured 4 seats! Joining the group saved my vacation and gave me incredible friends."</p>
            <div className="testimonial-user">
              <span className="user-avatar">🍷</span>
              <div>
                <h5>Sophia Martinez</h5>
                <p className="user-tag">Joined Santorini Sunset Group, Sep 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
