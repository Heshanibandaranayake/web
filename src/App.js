import logo from './logo.svg';
import './App.css';
import React, { useEffect, useState } from 'react';
function App() {
const [messages, setMessages] = useState([]);

  useEffect(() => {
    const eventSource = new EventSource('http://localhost:9000/api/v1/events');

  eventSource.onmessage = (event) => {
    setMessages((prev) => [...prev, event.data]);
  };

  eventSource.onerror = (err) => {
    console.error('EventSource failed:', err);
    eventSource.close();
  };

  return () => {
    eventSource.close();
  };
}, []);


  return (
    <div>
      <h2>Modulator Server-Sent Events</h2>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
