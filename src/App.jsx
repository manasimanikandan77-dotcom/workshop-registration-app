import { useState } from 'react';
import './App.css';

function App() {
  // State to hold list of registrations
  const [registrations, setRegistrations] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', workshop: 'React Basics', status: 'Confirmed' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', workshop: 'Advanced CSS', status: 'Pending' }
  ]);

  // State for form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    workshop: 'React Basics'
  });

  // State for notification/confirmation messages
  const [alertMessage, setAlertMessage] = useState({ text: '', type: '' });

  // Helper to trigger temporary alert messages
  const showAlert = (text, type) => {
    setAlertMessage({ text, type });
    setTimeout(() => {
      setAlertMessage({ text: '', type: '' });
    }, 4000); // Message disappears after 4 seconds
  };

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (!formData.name || !formData.email) {
      showAlert('Please fill out all fields!', 'error');
      return;
    }

    // FEATURE: Prevent Duplicate Entries by checking Email
    const emailExists = registrations.some(
      (reg) => reg.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (emailExists) {
      showAlert(`Error: The email "${formData.email}" is already registered!`, 'error');
      return;
    }

    // Create New Registration
    const newRegistration = {
      id: Date.now(),
      ...formData,
      status: 'Pending'
    };

    setRegistrations([newRegistration, ...registrations]);
    
    // FEATURE: Success Confirmation Message
    showAlert(`Successfully registered ${formData.name}!`, 'success');
    
    // Reset Form
    setFormData({ name: '', email: '', workshop: 'React Basics' });
  };

  // Toggle confirmation status
  const toggleStatus = (id, name) => {
    let newStatus = '';
    setRegistrations(registrations.map(reg => {
      if (reg.id === id) {
        newStatus = reg.status === 'Pending' ? 'Confirmed' : 'Pending';
        return { ...reg, status: newStatus };
      }
      return reg;
    }));
    
    // FEATURE: Confirmation message when status flips
    showAlert(`Updated status for ${name} to ${newStatus}!`, 'success');
  };

  return (
    <div className="container">
      <h1>Workshop Registration</h1>

      {/* FEATURE: Confirmation / Error Message Banner */}
      {alertMessage.text && (
        <div className={`alert-banner ${alertMessage.type}`}>
          {alertMessage.text}
        </div>
      )}
      
      {/* Registration Form */}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Full Name" 
          value={formData.name} 
          onChange={handleChange} 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Email Address" 
          value={formData.email} 
          onChange={handleChange} 
        />
        <select name="workshop" value={formData.workshop} onChange={handleChange}>
          <option value="React Basics">React Basics Workshop</option>
          <option value="Advanced CSS">Advanced CSS Workshop</option>
          <option value="Node.js Backends">Node.js Backends Workshop</option>
        </select>
        <button type="submit">Register</button>
      </form>

      <hr />

      {/* Registrations List */}
      <h2>Registered Attendees</h2>
      <ul className="attendee-list">
        {registrations.map((reg) => (
          <li key={reg.id} className="attendee-item">
            <div className="attendee-info">
              <h3>{reg.name}</h3>
              <p>{reg.email}</p>
              <p><strong>Workshop:</strong> {reg.workshop}</p>
            </div>
            <button 
              className={`status-badge ${reg.status.toLowerCase()}`}
              onClick={() => toggleStatus(reg.id, reg.name)}
              title="Click to toggle status"
            >
              {reg.status}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;