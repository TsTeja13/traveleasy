import React, { useState } from 'react';
import ChatWindow from '../components/ChatWindow';
import { Search, Filter, Plus, Calendar, DollarSign, Tag, Users, Check } from 'lucide-react';
import { initialGroupsData } from '../data/travelData';

export default function Matchmaker({ searchQuery, setSearchQuery, groups, setGroups, onOpenCreateTrip }) {
  const [selectedGroupId, setSelectedGroupId] = useState(initialGroupsData[0]?.id || null);
  const [styleFilter, setStyleFilter] = useState('All');
  const [budgetFilter, setBudgetFilter] = useState('All');
  const [joinedGroups, setJoinedGroups] = useState({}); // Tracking which groups user joined { groupId: true }

  const handleJoinGroup = (groupId) => {
    // Add user as a member in state
    setGroups(prevGroups => {
      return prevGroups.map(group => {
        if (group.id === groupId && !joinedGroups[groupId]) {
          const updatedMembers = [
            ...group.members,
            { name: "You (Explorer)", avatar: "🎒", role: "Member" }
          ];
          return {
            ...group,
            membersCount: group.membersCount + 1,
            members: updatedMembers,
            chatHistory: [
              ...group.chatHistory,
              { sender: "System", avatar: "🤖", text: "You have joined the group! Say hello to your co-travelers.", time: "Just now" }
            ]
          };
        }
        return group;
      });
    });

    setJoinedGroups(prev => ({ ...prev, [groupId]: true }));
  };

  const selectedGroup = groups.find(g => g.id === selectedGroupId);

  // Filters logic
  const filteredGroups = groups.filter(group => {
    const matchesSearch = 
      group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.destinationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStyle = styleFilter === 'All' || group.style === styleFilter;
    const matchesBudget = budgetFilter === 'All' || group.budget.includes(budgetFilter) || (budgetFilter === 'Under $1,000' && group.budget.includes('Under'));

    return matchesSearch && matchesStyle && matchesBudget;
  });

  return (
    <div className="matchmaker-page fade-in">
      {/* Filtering and Controls Bar */}
      <div className="matchmaker-controls glass">
        <div className="search-and-filters">
          <div className="search-box glass">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search groups or destinations..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-dropdowns">
            <div className="filter-item">
              <Tag size={14} className="filter-icon" />
              <select value={styleFilter} onChange={(e) => setStyleFilter(e.target.value)}>
                <option value="All">All Styles</option>
                <option value="Adventure">Adventure</option>
                <option value="Culture">Culture</option>
                <option value="Wellness">Wellness</option>
                <option value="Leisure">Leisure</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>

            <div className="filter-item">
              <DollarSign size={14} className="filter-icon" />
              <select value={budgetFilter} onChange={(e) => setBudgetFilter(e.target.value)}>
                <option value="All">All Budgets</option>
                <option value="Under $1,000">Under $1,000</option>
                <option value="$1,500">$1,500 - $2,500</option>
                <option value="$2,000">$2,000 - $2,500</option>
              </select>
            </div>
          </div>
        </div>

        <button className="btn-primary" onClick={() => onOpenCreateTrip()}>
          <Plus size={16} />
          <span>Launch Trip Group</span>
        </button>
      </div>

      {/* Main Grid: Groups Sidebar and Active Chat Workspace */}
      <div className="matchmaker-workspace">
        
        {/* Left Side: Matching Groups */}
        <div className="groups-sidebar glass">
          <h3>Active Expeditions</h3>
          <div className="groups-list">
            {filteredGroups.map(group => {
              const isSelected = selectedGroupId === group.id;
              const hasJoined = joinedGroups[group.id] || group.host === "Alex Mercer"; // if created, user is host
              return (
                <div 
                  key={group.id} 
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`group-item-card glass ${isSelected ? 'active' : ''}`}
                >
                  <div className="group-item-header">
                    <span className="group-badge">{group.style}</span>
                    <span className="group-budget-text">{group.budget}</span>
                  </div>
                  <h4>{group.title}</h4>
                  <p className="group-dest-text">📍 {group.destinationName}</p>
                  
                  <div className="group-meta">
                    <div className="group-dates-info">
                      <Calendar size={12} />
                      <span>{group.dates}</span>
                    </div>
                    <div className="group-members-count">
                      <Users size={12} />
                      <span>{group.membersCount}/{group.maxMembers}</span>
                    </div>
                  </div>

                  <div className="group-item-footer">
                    <div className="group-host-avatar">
                      <span>{group.hostAvatar}</span>
                      <span>Hosted by {group.host}</span>
                    </div>
                    {hasJoined && (
                      <span className="joined-indicator">
                        <Check size={12} />
                        <span>Joined</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            
            {filteredGroups.length === 0 && (
              <div className="empty-groups">
                <p>No trip cohorts match your filters.</p>
                <button className="btn-secondary mt-2" onClick={() => { setStyleFilter('All'); setBudgetFilter('All'); setSearchQuery(''); }}>
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Social Workspace Area */}
        <div className="chat-workspace-area">
          {selectedGroup ? (
            <div className="selected-group-detail-panel">
              {/* Detailed specs prior to joining chat */}
              <div className="group-details-banner glass fade-in">
                <h3>{selectedGroup.title}</h3>
                <p className="group-description-full">{selectedGroup.description}</p>
                
                <div className="members-avatars-row">
                  <span>Co-Travelers:</span>
                  <div className="avatars-list">
                    {selectedGroup.members.map((m, idx) => (
                      <span key={idx} className="member-avatar-icon" title={`${m.name} (${m.role})`}>
                        {m.avatar}
                      </span>
                    ))}
                  </div>
                </div>

                {!joinedGroups[selectedGroup.id] && selectedGroup.host !== "Alex Mercer" ? (
                  <button 
                    className="btn-primary join-action-btn mt-3"
                    onClick={() => handleJoinGroup(selectedGroup.id)}
                  >
                    <Plus size={16} />
                    <span>Join Group & Enter Chat</span>
                  </button>
                ) : (
                  <div className="joined-alert-bar glass mt-3">
                    <Check size={16} className="emerald-check" />
                    <span>You are a member of this trip! Send messages below to coordinate.</span>
                  </div>
                )}
              </div>

              {/* Chat Interface */}
              <ChatWindow 
                group={selectedGroup}
                onSendMessage={(text) => {
                  // This is wired to feed message list inside ChatWindow and trigger replies
                }}
              />
            </div>
          ) : (
            <div className="chat-empty glass">
              <h3>No Expedition Selected</h3>
              <p>Select one of the active groups on the left to review their travel style, dates, and join their planning lobby.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
