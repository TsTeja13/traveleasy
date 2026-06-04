import React, { useState, useEffect, useRef } from 'react';
import { Send, Smile, Info, Compass, ShieldAlert } from 'lucide-react';

export default function ChatWindow({ group, onSendMessage }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState('');
  const chatEndRef = useRef(null);

  // Load chat history when group changes
  useEffect(() => {
    if (group) {
      setMessages(group.chatHistory || []);
    }
  }, [group]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      sender: "You (Explorer)",
      avatar: "🎒",
      text: inputText,
      time: "Just now"
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputText('');

    // Trigger simulated response logic
    simulateResponse(inputText);
  };

  const simulateResponse = (userText) => {
    if (!group.responses) return;

    // Search for keywords
    const textLower = userText.toLowerCase();
    let selectedResponse = null;

    // Find custom matches
    for (const resp of group.responses) {
      if (resp.keywords) {
        const matches = resp.keywords.some(keyword => textLower.includes(keyword));
        if (matches) {
          selectedResponse = resp;
          break;
        }
      }
    }

    // Default fallbacks if no keyword matches
    if (!selectedResponse) {
      const defaults = group.responses.find(r => r.default)?.default || [];
      if (defaults.length > 0) {
        const randomIndex = Math.floor(Math.random() * defaults.length);
        selectedResponse = defaults[randomIndex];
      }
    }

    if (selectedResponse) {
      // Simulate typing indicator after 1 second
      setTimeout(() => {
        setIsTyping(true);
        setTypingUser(selectedResponse.sender);
      }, 1000);

      // Deliver message after 2.5 seconds total
      setTimeout(() => {
        setIsTyping(false);
        const botMessage = {
          sender: selectedResponse.sender,
          avatar: selectedResponse.avatar,
          text: selectedResponse.text,
          time: "Just now"
        };
        setMessages(prev => [...prev, botMessage]);
      }, 2800);
    }
  };

  if (!group) {
    return (
      <div className="chat-empty glass">
        <Compass size={48} className="chat-empty-icon animate-bounce" />
        <h3>Group Comm Terminal</h3>
        <p>Select an active travel group from the left to join their discussion board and coordinate details.</p>
      </div>
    );
  }

  return (
    <div className="chat-window-container glass fade-in">
      <div className="chat-header">
        <div className="chat-header-info">
          <span className="chat-group-avatar">{group.hostAvatar}</span>
          <div>
            <h4>{group.title}</h4>
            <p className="chat-subheader">{group.destinationName} • {group.dates}</p>
          </div>
        </div>
        <div className="chat-header-badge">
          <span className="members-online-dot"></span>
          <span>{group.membersCount} Online</span>
        </div>
      </div>

      <div className="chat-messages-container">
        <div className="chat-info-alert glass">
          <ShieldAlert size={14} className="alert-icon" />
          <span>Keep chats friendly. Agree on safety checks before booking shared lodging!</span>
        </div>

        {messages.map((msg, index) => {
          const isUser = msg.sender === "You (Explorer)";
          return (
            <div key={index} className={`chat-bubble-wrapper ${isUser ? 'user' : 'other'}`}>
              <div className="bubble-avatar">{msg.avatar}</div>
              <div className="bubble-content-wrapper">
                <div className="bubble-sender">{msg.sender} <span className="bubble-time">{msg.time}</span></div>
                <div className={`bubble-text ${isUser ? 'user-text' : 'other-text'}`}>{msg.text}</div>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="chat-bubble-wrapper other typing">
            <div className="bubble-avatar">💬</div>
            <div className="bubble-content-wrapper">
              <div className="bubble-sender">{typingUser} is typing...</div>
              <div className="bubble-text other-text typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSend} className="chat-input-bar">
        <input 
          type="text" 
          placeholder={`Message the group about ${group.destinationName}...`} 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="chat-input"
        />
        <button type="submit" className="chat-send-btn">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
