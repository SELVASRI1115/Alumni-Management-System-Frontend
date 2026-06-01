import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AlumniSidebar from '../alumni/AlumniSidebar';

function AlumniMentorship() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [participantsMap, setParticipantsMap] = useState({});
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    maxParticipants: 0,
    registeredCount: 0,
    joinLink: ''
  });

  useEffect(() => {
    axios.get('http://localhost:8080/api/mentorship-events')
      .then(res => {
        setEvents(res.data);
        setLoading(false);
        res.data.forEach(event => {
          axios.get(`http://localhost:8080/api/mentorship-events/${event.id}/participants`)
            .then(resp => {
              setParticipantsMap(prev => ({ ...prev, [event.id]: resp.data }));
            })
            .catch(err => {
              console.error(`Error fetching participants for event ${event.id}:`, err);
            });
        });
      })
      .catch(err => {
        console.error('Error fetching events:', err);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent(prev => ({ ...prev, [name]: value }));
  };

  const handleAddEvent = () => {
    const { title, description, startDate, endDate, maxParticipants, joinLink } = newEvent;
    if (!title || !description || !startDate || !endDate || maxParticipants <= 0 || !joinLink) {
      alert('Please fill in all fields correctly.');
      return;
    }

    axios.post('http://localhost:8080/api/mentorship-events', newEvent)
      .then(res => {
        setEvents(prev => [...prev, res.data]);
        setShowForm(false);
        setNewEvent({
          title: '',
          description: '',
          startDate: '',
          endDate: '',
          maxParticipants: 0,
          registeredCount: 0,
          joinLink: ''
        });
      })
      .catch(err => {
        console.error('Error adding event:', err);
      });
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f6f8' }}>
      <AlumniSidebar />
      <div style={{ flex: 1, padding: '30px' }}>
        <h1 style={{ color: '#2c3e50' }}>Alumni Mentorship Events</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            marginBottom: '20px',
            padding: '10px 20px',
            backgroundColor: '#2c3e50',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {showForm ? 'Cancel' : 'Add New Event'}
        </button>

        {showForm && (
          <div style={{
            marginBottom: '30px',
            padding: '20px',
            border: '1px solid #ccc',
            backgroundColor: '#ffffff',
            color: '#000000',
            borderRadius: '8px',
            maxWidth: '600px'
          }}>
            <h3 style={{ marginBottom: '10px' }}>Create New Mentorship Event</h3>
            <input type="text" name="title" placeholder="Title" value={newEvent.title} onChange={handleInputChange} /><br /><br />
            <textarea name="description" placeholder="Description" value={newEvent.description} onChange={handleInputChange} /><br /><br />
            <input type="date" name="startDate" value={newEvent.startDate} onChange={handleInputChange} /><br /><br />
            <input type="date" name="endDate" value={newEvent.endDate} onChange={handleInputChange} /><br /><br />
            <input type="number" name="maxParticipants" placeholder="Max Participants" value={newEvent.maxParticipants} onChange={handleInputChange} /><br /><br />
            <input type="text" name="joinLink" placeholder="Join Link (Zoom/Meet)" value={newEvent.joinLink} onChange={handleInputChange} /><br /><br />
            <button
              onClick={handleAddEvent}
              style={{
                padding: '8px 16px',
                backgroundColor: '#27ae60',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Submit Event
            </button>
          </div>
        )}

        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p>No mentorship events available.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {events.map(event => (
              <div key={event.id} style={{
                border: '1px solid #ccc',
                padding: '20px',
                borderRadius: '8px',
                backgroundColor: '#ffffff',
                color: '#000000',
                fontSize: '16px',
                fontWeight: '400',
                lineHeight: '1.6',
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                width: '100%',
                maxWidth: '800px'
              }}>
                <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '10px' }}>{event.title}</h2>
                <p>{event.description}</p>
                <p><strong>Start:</strong> {event.startDate}</p>
                <p><strong>End:</strong> {event.endDate}</p>
                <p><strong>Max Participants:</strong> {event.maxParticipants}</p>
                <p><strong>Registered:</strong> {event.registeredCount}</p>
                <p><strong>Spots Left:</strong> {event.maxParticipants - event.registeredCount}</p>
                <p>
                  <strong>Join Link:</strong>{' '}
                  <a href={event.joinLink} target="_blank" rel="noopener noreferrer" style={{ color: '#0077cc', fontWeight: '500' }}>
                    {event.joinLink}
                  </a>
                </p>

                <div style={{ marginTop: '10px' }}>
                  <strong>Participants:</strong>
                  {participantsMap[event.id] && participantsMap[event.id].length > 0 ? (
                    <ul>
                      {participantsMap[event.id].map((student, index) => (
                        <li key={index}>
                          {student.name} ({student.email})
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p></p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AlumniMentorship;