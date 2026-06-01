import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StudentSidebar from './StudentSidebar';

axios.defaults.baseURL = 'http://localhost:8080';

const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    year: '',
  });
  const [isEditing, setIsEditing] = useState(true);
  const [studentId, setStudentId] = useState(null);

  useEffect(() => {
    axios.get('/api/students')
      .then((res) => {
        if (res.data.length > 0) {
          const latest = res.data[res.data.length - 1];
          setProfile(latest);
          setStudentId(latest.id);
          setIsEditing(false);
        }
      })
      .catch(() => setProfile(null));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (profile) {
        await axios.put(`/api/students/${studentId}`, formData);
      } else {
        await axios.post('/api/students', formData);
      }

      const refreshed = await axios.get('/api/students');
      const latest = refreshed.data[refreshed.data.length - 1];
      setProfile(latest);
      setStudentId(latest.id);
      setIsEditing(false);
      alert('Profile saved successfully!');
    } catch (err) {
      alert('Error saving profile.');
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/students/${studentId}`);
      setProfile(null);
      setFormData({
        name: '',
        email: '',
        department: '',
        year: '',
      });
      setIsEditing(true);
      alert('Profile deleted.');
    } catch (err) {
      alert('Delete failed.');
    }
  };

  const startEditing = () => {
    setFormData({
      name: profile.name,
      email: profile.email,
      department: profile.department,
      year: profile.year,
    });
    setIsEditing(true);
  };

  const styles = {
    container: { display: 'flex', backgroundColor: '#e6f2ff', minHeight: '100vh', fontFamily: 'Arial, sans-serif', color: '#222' },
    content: { flex: 1, padding: '30px', backgroundColor: '#fff', borderRadius: '10px', margin: '20px' },
    heading: { fontSize: '26px', fontWeight: 'bold', marginBottom: '30px', color: '#003366' },
    form: { display: 'flex', flexWrap: 'wrap', gap: '30px' },
    column: { flex: '1', minWidth: '280px' },
    label: { display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#003366' },
    input: { width: '100%', padding: '8px', marginTop: '4px', marginBottom: '12px', borderRadius: '4px', border: '1px solid #0077cc' },
    button: { padding: '10px 16px', marginRight: '10px', backgroundColor: '#0077cc', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    delete: { backgroundColor: '#cc0000' },
  };

  return (
    <div style={styles.container}>
      <StudentSidebar />
      <div style={styles.content}>
        {isEditing ? (
          <>
            <h2 style={styles.heading}>Edit Profile</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.column}>
                {['name', 'email', 'department', 'year'].map((field) => (
                  <label key={field} style={styles.label}>
                    {field.charAt(0).toUpperCase() + field.slice(1)}:
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      required={field === 'name' || field === 'email'}
                      style={styles.input}
                    />
                  </label>
                ))}
              </div>
              <div style={{ marginTop: '20px' }}>
                <button type="submit" style={styles.button}>Save Changes</button>
              </div>
            </form>
          </>
        ) : (
          <div style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '10px', border: '2px solid #0077cc' }}>
            <h2 style={styles.heading}>My Profile</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <p><strong>Name:</strong> {profile.name}</p>
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Department:</strong> {profile.department}</p>
              <p><strong>Year:</strong> {profile.year}</p>
            </div>
            <div style={{ marginTop: '30px' }}>
              <button onClick={startEditing} style={styles.button}>Edit</button>
              <button onClick={handleDelete} style={{ ...styles.button, ...styles.delete }}>Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;