import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Lock, Upload, LogOut, Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const { isAdmin, loginAsAdmin, logout } = useAppContext();
  const [isAuthenticating, setIsAuthenticating] = useState(!isAdmin);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [uploadedMovies, setUploadedMovies] = useState(JSON.parse(localStorage.getItem('uploadedMovies') || '[]'));
  const [formData, setFormData] = useState({
    title: '',
    director: '',
    description: '',
    phase: 1,
    duration: 120,
    releaseYear: new Date().getFullYear(),
    poster: null,
    video: null,
    banner: null
  });
  const [uploadSuccess, setUploadSuccess] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError('');
    if (loginAsAdmin(password)) {
      setIsAuthenticating(false);
      setPassword('');
    } else {
      setAuthError('Invalid password');
    }
  };

  const handleLogout = () => {
    logout();
    setIsAuthenticating(true);
    navigate('/');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        [field]: {
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date().toLocaleString()
        }
      }));
    }
  };

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.director) {
      setAuthError('Title and Director are required');
      return;
    }

    const newMovie = {
      id: uploadedMovies.length + 1,
      ...formData,
      createdAt: new Date().toLocaleString()
    };

    const updated = [...uploadedMovies, newMovie];
    setUploadedMovies(updated);
    localStorage.setItem('uploadedMovies', JSON.stringify(updated));

    setUploadSuccess('Movie uploaded successfully!');
    setTimeout(() => setUploadSuccess(''), 3000);

    setFormData({
      title: '',
      director: '',
      description: '',
      phase: 1,
      duration: 120,
      releaseYear: new Date().getFullYear(),
      poster: null,
      video: null,
      banner: null
    });
  };

  const handleDeleteMovie = (id) => {
    const updated = uploadedMovies.filter(m => m.id !== id);
    setUploadedMovies(updated);
    localStorage.setItem('uploadedMovies', JSON.stringify(updated));
  };

  if (isAuthenticating) {
    return (
      <div className="admin-login">
        <div className="login-container">
          <div className="login-card">
            <div className="login-icon">
              <Lock size={40} />
            </div>
            <h1>Admin Panel</h1>
            <p>Enter password to access the admin dashboard</p>

            <form onSubmit={handleLogin} className="login-form">
              <div className="password-input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="password-input"
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {authError && <p className="error-message">{authError}</p>}

              <button type="submit" className="login-btn">
                Access Admin Panel
              </button>

              <p className="hint-text">💡 Hint: admin@mcu2024</p>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="admin-page">
      <div className="admin-header">
        <div className="container header-content">
          <h1>🎬 Admin Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      <div className="container admin-content">
        <div className="admin-grid">
          {/* Upload Form */}
          <section className="upload-section">
            <h2>Upload Movie Content</h2>

            {uploadSuccess && <div className="success-message">{uploadSuccess}</div>}

            <form onSubmit={handleAddMovie} className="upload-form">
              <div className="form-group">
                <label>Movie Title *</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g., Iron Man"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Director *</label>
                  <input
                    type="text"
                    name="director"
                    placeholder="e.g., Jon Favreau"
                    value={formData.director}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phase</label>
                  <select name="phase" value={formData.phase} onChange={handleInputChange}>
                    {[1, 2, 3, 4, 5].map(p => <option key={p} value={p}>Phase {p}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Release Year</label>
                  <input
                    type="number"
                    name="releaseYear"
                    value={formData.releaseYear}
                    onChange={handleInputChange}
                    min="2000"
                    max={new Date().getFullYear()}
                  />
                </div>
                <div className="form-group">
                  <label>Duration (minutes)</label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    min="60"
                    max="300"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Movie synopsis..."
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                />
              </div>

              <div className="file-uploads">
                <div className="upload-group">
                  <label>Poster Image</label>
                  <label className="file-input">
                    <Upload size={16} /> Choose File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'poster')}
                    />
                  </label>
                  {formData.poster && <span className="file-name">{formData.poster.name}</span>}
                </div>

                <div className="upload-group">
                  <label>Banner Image</label>
                  <label className="file-input">
                    <Upload size={16} /> Choose File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'banner')}
                    />
                  </label>
                  {formData.banner && <span className="file-name">{formData.banner.name}</span>}
                </div>

                <div className="upload-group">
                  <label>Video File</label>
                  <label className="file-input">
                    <Upload size={16} /> Choose File
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => handleFileChange(e, 'video')}
                    />
                  </label>
                  {formData.video && <span className="file-name">{formData.video.name}</span>}
                </div>
              </div>

              <button type="submit" className="submit-btn">
                <Plus size={18} /> Add Movie to Database
              </button>
            </form>
          </section>

          {/* Uploaded Movies */}
          <section className="uploaded-section">
            <h2>Uploaded Movies ({uploadedMovies.length})</h2>

            {uploadedMovies.length === 0 ? (
              <div className="empty-uploads">
                <p>No movies uploaded yet. Add one to get started!</p>
              </div>
            ) : (
              <div className="uploaded-list">
                {uploadedMovies.map(movie => (
                  <div key={movie.id} className="uploaded-item">
                    <div className="item-info">
                      <h3>{movie.title}</h3>
                      <p>Director: {movie.director}</p>
                      <p>Phase {movie.phase} • {movie.releaseYear}</p>
                      <p className="item-date">Added: {movie.createdAt}</p>
                    </div>
                    <div className="item-files">
                      {movie.poster && <span className="file-badge">📷 Poster</span>}
                      {movie.banner && <span className="file-badge">🖼️ Banner</span>}
                      {movie.video && <span className="file-badge">🎬 Video</span>}
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteMovie(movie.id)}
                      title="Delete movie"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Stats */}
        <div className="admin-stats">
          <div className="stat-box">
            <span className="stat-label">Total Uploaded</span>
            <span className="stat-value">{uploadedMovies.length}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">With Videos</span>
            <span className="stat-value">{uploadedMovies.filter(m => m.video).length}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">With Posters</span>
            <span className="stat-value">{uploadedMovies.filter(m => m.poster).length}</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Admin;
