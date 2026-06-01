import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AlumniSidebar from './AlumniSidebar';

axios.defaults.baseURL = 'http://localhost:8080';

const AlumniProfile = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    course: '',
    batch: '',
    company: '',
    designation: '',
    profileImage: null,
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [isEditing, setIsEditing] = useState(true);
  const [alumniId, setAlumniId] = useState(null);

  useEffect(() => {
    const targetId = 8; 

    axios.get(`/api/alumni/${targetId}`)
      .then(async (res) => {
        setProfile(res.data);
        setAlumniId(res.data.id);
        setIsEditing(false);

        try {
          const imageRes = await axios.get(`/api/alumni/${targetId}/image`);
          if (imageRes.data) {
            setImageBase64(`data:image/jpeg;base64,${imageRes.data}`);
          }
        } catch {
          setImageBase64(null);
        }
      })
      .catch(() => {
        setProfile(null);
        setIsEditing(true);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, profileImage: files[0] });
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) {
        const fieldName = key === 'fullName' ? 'name' : key;
        payload.append(fieldName, value);
      }
    });

    try {
      const endpoint = profile ? `/api/alumni/update/${alumniId}` : '/api/alumni/create';
      await axios.post(endpoint, payload);

      const refreshed = await axios.get(`/api/alumni/${alumniId}`);
      setProfile(refreshed.data);
      setIsEditing(false);

      try {
        const imageRes = await axios.get(`/api/alumni/${alumniId}/image`);
        if (imageRes.data) {
          setImageBase64(`data:image/jpeg;base64,${imageRes.data}`);
        }
      } catch {
        setImageBase64(null);
      }

      alert('Profile saved successfully!');
    } catch {
      alert('Error saving profile.');
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/alumni/delete/${alumniId}`);
      setProfile(null);
      setFormData({
        fullName: '',
        email: '',
        course: '',
        batch: '',
        company: '',
        designation: '',
        profileImage: null,
      });
      setPreviewImage(null);
      setImageBase64(null);
      setIsEditing(true);
      alert('Profile deleted.');
    } catch {
      alert('Delete failed.');
    }
  };

  const startEditing = () => {
    setFormData({
      fullName: profile.name || '',
      email: profile.email || '',
      course: profile.course || '',
      batch: profile.batch || '',
      company: profile.company || '',
      designation: profile.designation || '',
      profileImage: null,
    });
    setPreviewImage(null);
    setIsEditing(true);
  };

  const renderImage = () => {
    const style = {
      margin: '0 auto',
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '3px solid #6a1b9a',
      boxShadow: '0 0 10px rgba(106,27,154,0.3)'
    };
    if (previewImage) return <img src={previewImage} alt="Preview" style={style} />;
    if (imageBase64) return <img src={imageBase64} alt="Profile" style={style} />;
    return null;
  };

  const styles = {
    container: { display: 'flex', backgroundColor: '#e6f0ff', minHeight: '100vh', fontFamily: 'Arial, sans-serif' },
    content: { flex: 1, padding: '30px' },
    heading: { fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#333' },
    form: { display: 'flex', flexWrap: 'wrap', gap: '30px' },
    column: { flex: '1', minWidth: '280px' },
    label: { display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#555' },
    input: { width: '100%', padding: '8px', marginTop: '4px', marginBottom: '12px', borderRadius: '4px', border: '1px solid #ccc' },
    button: { padding: '8px 16px', marginRight: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
    delete: { backgroundColor: '#dc3545' },
  };

  return (
    <div style={styles.container}>
      <AlumniSidebar />
      <div style={styles.content}>
        <h2 style={styles.heading}>My Profile</h2>

        {isEditing ? (
          <form onSubmit={handleSubmit} encType="multipart/form-data" style={styles.form}>
            <div style={styles.column}>
              {['fullName', 'email', 'course', 'batch', 'company', 'designation'].map((field) => (
                <label key={field} style={styles.label}>
                  {field.charAt(0).toUpperCase() + field.slice(1)}:
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    required={field === 'fullName' || field === 'email'}
                    style={styles.input}
                  />
                </label>
              ))}
            </div>

            <div style={styles.column}>
              <label style={styles.label}>Profile Image:
                <input type="file" name="profileImage" accept="image/*" onChange={handleChange} style={styles.input} />
              </label>
              {renderImage()}
            </div>

            <div style={{ marginTop: '20px' }}>
              <button type="submit" style={styles.button}>Submit</button>
            </div>
          </form>
        ) : (
          <div style={{
            backgroundColor: '#e6f0ff',
            borderRadius: '12px',
            padding: '30px',
            maxWidth: '700px',
            margin: '0 auto',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              {renderImage()}
              <h2 style={{ fontSize: '30px', margin: '10px 0', color: '#333' }}>{profile.name}</h2>
              <p style={{ fontSize: '20px', color: '#555' }}>{profile.designation} at {profile.company}</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              marginBottom: '20px'
            }}>
              {[
                { label: 'Email', value: profile.email },
                { label: 'Course', value: profile.course },
                { label: 'Batch', value: profile.batch },
                { label: 'Company', value: profile.company },
                { label: 'Designation', value: profile.designation }
              ].map((item, index) => (
                <div key={index} style={{ backgroundColor: '#fff', padding: '12px', borderRadius: '8px', border: '1px solid #cce0ff' }}>
                  <label style={{ fontSize: '13px', color: '#888' }}>{item.label}</label>
                  <div style={{ fontSize: '15px', fontWeight: '500', color: '#222', marginTop: '4px' }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button onClick={startEditing} style={styles.button}>Edit</button>
              
              <button onClick={handleDelete} style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'background 0.3s'
              }}>Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlumniProfile;