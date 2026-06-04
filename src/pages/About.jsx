import React from 'react';
import { ShieldCheck, Flame, Compass, Coffee, Award, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="about-page fade-in">
      <div className="about-hero glass">
        <h1 className="text-gradient">The Co-Traveler Philosophy</h1>
        <p>At TravelEasy, we believe traveling is more than just sightseeing—it is about the shared laughs, the collective problem solving, and the friendships forged over street food and overnight trains.</p>
      </div>

      <div className="about-layout-grid">
        
        {/* Core Principles */}
        <div className="about-section-panel glass">
          <h2><ShieldCheck className="accent-teal-icon" /> Traveler Code of Conduct</h2>
          <div className="code-list">
            <div className="code-item">
              <h5>1. Respect Local Ecosystems</h5>
              <p>Leave zero trace. Support locally-owned homestays, shops, and restaurants to ensure tourism dollars go straight back to the host communities.</p>
            </div>
            <div className="code-item">
              <h5>2. Clear Budget Communication</h5>
              <p>Be transparent about what you can afford. Establish group kitty funds early for joint cabs, dynamic tours, and groceries.</p>
            </div>
            <div className="code-item">
              <h5>3. Cultural Humility</h5>
              <p>Research cultural expectations of your destination. Learn simple local greetings and dress appropriately for historical sites.</p>
            </div>
            <div className="code-item">
              <h5>4. Safety First</h5>
              <p>Never leave a co-traveler alone in unfamiliar conditions. Coordinate meeting points and check-in schedules regularly.</p>
            </div>
          </div>
        </div>

        {/* Pro Travel Tips */}
        <div className="about-section-panel glass">
          <h2><Flame className="accent-gold-icon" /> Insider Travel Hacks</h2>
          <div className="hacks-list">
            <div className="hack-card glass">
              <span className="hack-icon">🎒</span>
              <div>
                <h4>Pack Light & Smart</h4>
                <p>One primary backpack and a small daypack are all you need. You can wash clothes anywhere, and dragging heavy luggage through stone alleys in Santorini or subway gates in Kyoto is a nightmare.</p>
              </div>
            </div>
            
            <div className="hack-card glass">
              <span className="hack-icon">📱</span>
              <div>
                <h4>Offline Navigation & Translate</h4>
                <p>Always download local Google Translate databases and Google Maps offline regions. In rural temples or desert safaris, connection is spotty.</p>
              </div>
            </div>

            <div className="hack-card glass">
              <span className="hack-icon">💳</span>
              <div>
                <h4>Backup Cards & Currency</h4>
                <p>Store one visa/mastercard credit card separate from your main wallet. Keep a tiny stash of emergency USD cash tucked inside your daypack lining.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Dev Bios / World Traveler Credits */}
      <div className="about-dev-section glass">
        <div className="dev-header">
          <Award size={36} className="dev-header-icon" />
          <div>
            <h2>Created By <span className="text-gradient">Senior Globetrotters</span></h2>
            <p>Designed and programmed by developers who have clocked miles on code compilation and flights across 40+ countries.</p>
          </div>
        </div>

        <div className="dev-stats-row">
          <div className="dev-stat-card glass">
            <h3>48</h3>
            <p>Countries Traveled</p>
          </div>
          <div className="dev-stat-card glass">
            <h3>120k+</h3>
            <p>Lines of Code Written</p>
          </div>
          <div className="dev-stat-card glass">
            <h3>10+</h3>
            <p>Mountain Passes Crossed</p>
          </div>
          <div className="dev-stat-card glass">
            <h3>8,000+</h3>
            <p>Cups of Coffee Shared</p>
          </div>
        </div>
        
        <p className="dev-closing-text">"Travel is fatal to prejudice, bigotry, and narrow-mindedness. Go far, stay safe, and let TravelEasy help you gather your next travel family."</p>
      </div>
    </div>
  );
}
