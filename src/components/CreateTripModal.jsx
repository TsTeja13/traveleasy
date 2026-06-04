import React, { useState } from 'react';
import { X, Calendar, DollarSign, Tag, FileText, Send } from 'lucide-react';
import { destinationsData } from '../data/travelData';

export default function CreateTripModal({ isOpen, onClose, onCreateTrip }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    destination: 'kyoto',
    title: '',
    host: 'Alex Mercer', // default user name
    hostAvatar: '🌍',
    dates: '',
    budget: '$1,000 - $1,500',
    style: 'Adventure',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.dates || !formData.description) {
      alert('Please fill out all required fields!');
      return;
    }
    onCreateTrip(formData);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content glass fade-in">
        <div className="modal-header">
          <h2>Create a New <span className="text-gradient">Travel Group</span></h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="destination">Destination</label>
            <div className="input-with-icon">
              <Tag size={16} className="field-icon" />
              <select 
                id="destination" 
                name="destination" 
                value={formData.destination} 
                onChange={handleChange}
              >
                {destinationsData.map(d => (
                  <option key={d.id} value={d.id}>{d.name}, {d.country}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label htmlFor="title">Group Name / Trip Goal</label>
              <input 
                type="text" 
                id="title"
                name="title" 
                placeholder="e.g. Kyoto Autumn Foliage & Ramen crawl"
                value={formData.title} 
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group flex-1">
              <label htmlFor="dates">Travel Dates</label>
              <div className="input-with-icon">
                <Calendar size={16} className="field-icon" />
                <input 
                  type="text" 
                  id="dates"
                  name="dates" 
                  placeholder="e.g. Oct 12 - Oct 20, 2026"
                  value={formData.dates} 
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label htmlFor="budget">Budget Range</label>
              <div className="input-with-icon">
                <DollarSign size={16} className="field-icon" />
                <select 
                  id="budget" 
                  name="budget" 
                  value={formData.budget} 
                  onChange={handleChange}
                >
                  <option value="Under $1,000">Under $1,000</option>
                  <option value="$1,000 - $1,500">$1,000 - $1,500</option>
                  <option value="$1,500 - $2,500">$1,500 - $2,500</option>
                  <option value="$2,500 - $4,000">$2,500 - $4,000</option>
                  <option value="$4,000+">$4,000+</option>
                </select>
              </div>
            </div>

            <div className="form-group flex-1">
              <label htmlFor="style">Travel Style</label>
              <select 
                id="style" 
                name="style" 
                value={formData.style} 
                onChange={handleChange}
              >
                <option value="Adventure">Adventure</option>
                <option value="Culture">Culture</option>
                <option value="Wellness">Wellness</option>
                <option value="Leisure">Leisure</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Trip Description & Ideal Co-Traveler</label>
            <div className="textarea-with-icon">
              <FileText size={16} className="textarea-field-icon" />
              <textarea 
                id="description" 
                name="description" 
                rows="4"
                placeholder="Describe your itinerary, activities, and who you'd like to travel with..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">
              <span>Launch Group</span>
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
