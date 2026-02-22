import React, { useState, useEffect } from 'react';

function App() {
  // ** ---> NEW: We use an object to hold all form fields at once <--- **
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    mobileNumber: '',
    content: ''
  });
  
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/messages');
      const data = await response.json();
      setMessages(data); 
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // ** ---> NEW: This function handles typing in ANY of the text boxes <--- **
  const handleChange = (e) => {
    // It updates only the specific field being typed in, keeping the others unchanged
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    // Basic validation to check if name is empty
    if (!formData.name) {
      alert("Please enter a name!");
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData) // ** CHANGED: Send the whole formData object **
      });

      if (response.ok) {
        // ** CHANGED: Clear all fields after successful submission **
        setFormData({ name: '', address: '', mobileNumber: '', content: '' }); 
        fetchMessages(); 
      } else {
        alert("Failed to save.");
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
    }
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Save and View User Details</h2>
      
      {/* ** ---> NEW: Multiple Input Fields <--- ** */}
      <div style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '10px', width: '300px' }}>
        <input 
          type="text" name="name" placeholder="Name" 
          value={formData.name} onChange={handleChange} 
          style={{ padding: '10px' }}
        />
        <input 
          type="text" name="address" placeholder="Address" 
          value={formData.address} onChange={handleChange} 
          style={{ padding: '10px' }}
        />
        <input 
          type="text" name="mobileNumber" placeholder="Mobile Number" 
          value={formData.mobileNumber} onChange={handleChange} 
          style={{ padding: '10px' }}
        />
        <input 
          type="text" name="content" placeholder="Message Content" 
          value={formData.content} onChange={handleChange} 
          style={{ padding: '10px' }}
        />
        <button onClick={handleSubmit} style={{ padding: '10px', cursor: 'pointer', background: '#007bff', color: 'white', border: 'none' }}>
          Submit
        </button>
      </div>

      {/* ** ---> CHANGED: Display the new fields in the list <--- ** */}
      <h3>Saved Entries:</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {messages.map((msg) => (
          <li key={msg.id} style={{ background: '#f4f4f4', margin: '10px 0', padding: '15px', borderRadius: '5px', width: '400px' }}>
            <strong>Name:</strong> {msg.name} <br/>
            <strong>Address:</strong> {msg.address} <br/>
            <strong>Mobile:</strong> {msg.mobileNumber} <br/>
            <strong>Message:</strong> {msg.content}
          </li>
        ))}
      </ul>
      {messages.length === 0 && <p>No entries yet. Try submitting one!</p>}
    </div>
  );
}

export default App;