import React, { useState, useEffect } from 'react';
import './App.css';
function App() {
  const [participants, setParticipants] = useState(() => {
    const saved = localStorage.getItem('workshop_participants');
    return saved ? JSON.parse(saved) : [];
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    workshop: ''
  });
  const [alert, setAlert] = useState({ message: '', type: '' });
  useEffect(() => {
    localStorage.setItem('workshop_participants', JSON.stringify(participants));
  }, [participants]);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.workshop) {
      setAlert({ message: '🚨 Please fill all the fields!', type: 'error' });
      return;
    }
    const isDuplicate = participants.some(
      (p) => p.email.toLowerCase() === formData.email.toLowerCase()
    );
    if (isDuplicate) {
      setAlert({ message: '❌ This email is already registered for a workshop!', type: 'error' });
      return;
    }
    const newParticipant = {
      id: Date.now(),
      ...formData
    };
    setParticipants([...participants, newParticipant]);
    setAlert({ message: '🎉 Registration Confirmed successfully!', type: 'success' });
  
    setFormData({ name: '', email: '', phone: '', workshop: '' });
    setTimeout(() => setAlert({ message: '', type: '' }), 4000);
  };
  return (
    <div className="app-container">
      <h1>Workshop Registration & Confirmation APP</h1>
      
      {/* Dynamic Alert Message Container */}
      {alert.message && (
        <div className={`alert ${alert.type}`}>
          {alert.message}
        </div>
      )}

      <div className="main-content">
        {/* LEFT SIDE: Registration Form */}
        <div className="card">
          <h2>Register Here</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" name="name" 
                value={formData.name} onChange={handleChange} 
                placeholder="Enter your name" 
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" name="email" 
                value={formData.email} onChange={handleChange} 
                placeholder="Enter email address" 
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel" name="phone" 
                value={formData.phone} onChange={handleChange} 
                placeholder="Enter mobile number" 
              />
            </div>

            <div className="form-group">
              <label>Select Workshop</label>
              <select name="workshop" value={formData.workshop} onChange={handleChange}>
                <option value="">-- Choose Workshop --</option>
                <option value="React & Vite Development">React & Vite Development</option>
                <option value="Python for AI & ML">Python for AI & ML</option>
                <option value="UI/UX Design Essentials">UI/UX Design Essentials</option>
              </select>
            </div>

            <button type="submit">Confirm Registration</button>
          </form>
        </div>

        {/* RIGHT SIDE: Participants List Dashboard */}
        <div className="card">
          <h2>Registered Participants ({participants.length})</h2>
          {participants.length === 0 ? (
            <p className="no-data">No registrations yet. Be the first to register!</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Workshop</th>
                  </tr>
                </thead>
                <tbody>
                  {participants.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.email}</td>
                      <td>{p.phone}</td>
                      <td><strong>{p.workshop}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;