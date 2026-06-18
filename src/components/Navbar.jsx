import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Film, Bookmark, Settings } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/');
    }
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-logo">
          <Film className="logo-icon" />
          <span className="logo-text">MCU <span className="text-red">COLLECTION</span></span>
        </Link>
        
        <form onSubmit={handleSearch} className="search-form">
          <input 
            type="text" 
            placeholder="Search movies..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            <Search size={18} />
          </button>
        </form>

        <div className="navbar-links">
          <Link to="/watchlist" className="nav-link" title="View Watchlist">
            <Bookmark size={20} />
            <span>Watchlist</span>
          </Link>
          <Link to="/admin" className="nav-link admin-link" title="Admin Panel">
            <Settings size={20} />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
