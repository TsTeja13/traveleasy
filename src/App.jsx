import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Matchmaker from './pages/Matchmaker';
import About from './pages/About';
import CreateTripModal from './components/CreateTripModal';
import { initialGroupsData, destinationsData } from './data/travelData';
import { Compass, Github, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeDestinationId, setActiveDestinationId] = useState('kyoto');
  const [searchQuery, setSearchQuery] = useState('');
  const [groups, setGroups] = useState(initialGroupsData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPreselectDest, setModalPreselectDest] = useState('kyoto');

  const handleOpenCreateTrip = (destId = 'kyoto') => {
    setModalPreselectDest(destId);
    setIsModalOpen(true);
  };

  const handleCreateTrip = (formData) => {
    const destDetails = destinationsData.find(d => d.id === formData.destination);
    const destName = destDetails ? `${destDetails.name}, ${destDetails.country}` : formData.destination;

    const newGroup = {
      id: `group-${Date.now()}`,
      destination: formData.destination,
      destinationName: destName,
      title: formData.title,
      host: formData.host,
      hostAvatar: formData.hostAvatar,
      membersCount: 1,
      maxMembers: 6,
      members: [
        { name: formData.host, avatar: formData.hostAvatar, role: "Host" }
      ],
      dates: formData.dates,
      budget: formData.budget,
      style: formData.style,
      description: formData.description,
      chatHistory: [
        { sender: "System", avatar: "🤖", text: `Trip group launched! Share details about itinerary plans for ${destName}.`, time: "Just now" }
      ],
      responses: [
        {
          keywords: ["hi", "hello", "welcome", "join"],
          sender: "Co-Traveler Bot",
          avatar: "🤖",
          text: "Welcome to this new trip lobby! I am your itinerary helper. Feel free to ask anything about dining or tourist spots."
        },
        {
          keywords: ["plan", "itinerary", "do"],
          sender: "Co-Traveler Bot",
          avatar: "🤖",
          text: `We should explore the local sights of ${destDetails?.name || 'our destination'} and make a day-by-day plan.`
        },
        {
          default: [
            { sender: "Simulated Explorer", avatar: "🚶", text: "Nice group! I might join you. Let me check my flight options." },
            { sender: "Simulated Explorer", avatar: "🚶", text: "Is anyone planning to book accommodation together to share the bills?" }
          ]
        }
      ]
    };

    setGroups([newGroup, ...groups]);
    setActiveTab('matchmaker');
  };

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content">
        {activeTab === 'home' && (
          <Home 
            setActiveTab={setActiveTab} 
            onSearch={(query) => {
              setSearchQuery(query);
              // Find matching destination or group
              const matchingDest = destinationsData.find(d => 
                d.name.toLowerCase().includes(query.toLowerCase()) || 
                d.country.toLowerCase().includes(query.toLowerCase())
              );
              if (matchingDest) {
                setActiveDestinationId(matchingDest.id);
              }
            }} 
          />
        )}
        
        {activeTab === 'destinations' && (
          <Destinations 
            activeDestinationId={activeDestinationId}
            setActiveDestinationId={setActiveDestinationId}
            setActiveTab={setActiveTab}
            onOpenCreateTrip={handleOpenCreateTrip}
          />
        )}
        
        {activeTab === 'matchmaker' && (
          <Matchmaker 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            groups={groups}
            setGroups={setGroups}
            onOpenCreateTrip={handleOpenCreateTrip}
          />
        )}
        
        {activeTab === 'about' && (
          <About />
        )}
      </main>

      <footer className="footer glass">
        <div className="footer-content">
          <div className="footer-brand">
            <Compass className="footer-logo-icon" />
            <span>TravelEasy Platform</span>
          </div>
          <p className="footer-credits">Created with <Heart size={12} className="footer-heart" /> by Senior World Travelers © 2026. All rights reserved.</p>
          <div className="footer-links">
            <span className="footer-link-tag">Privacy Policy</span>
            <span className="footer-link-tag">Terms of Service</span>
            <span className="footer-link-tag">Community Rules</span>
          </div>
        </div>
      </footer>

      <CreateTripModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateTrip={handleCreateTrip}
        defaultDest={modalPreselectDest}
      />
    </div>
  );
}
