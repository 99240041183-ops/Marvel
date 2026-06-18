# 🚀 Development & Customization Guide

This guide helps you understand the codebase and customize the application.

## Project Architecture

### Folder Structure
```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Top navigation bar
│   ├── Navbar.css
│   ├── MovieCard.jsx   # Movie preview card
│   ├── MovieCard.css
│   ├── PhaseFilter.jsx # Filter buttons
│   └── PhaseFilter.css
├── pages/              # Full page components
│   ├── Home.jsx        # Browse/home page
│   ├── Home.css
│   ├── MovieDetail.jsx # Movie details page
│   ├── MovieDetail.css
│   ├── Watchlist.jsx   # Watchlist & favorites
│   ├── Watchlist.css
│   ├── Admin.jsx       # Admin panel
│   └── Admin.css
├── context/            # Global state management
│   └── AppContext.jsx  # Redux-like context
├── data/              # Static data
│   └── moviesData.js   # MCU movies database
├── App.jsx            # Main app component
├── main.jsx           # React entry point
└── index.css          # Global styles
```

## Key Technologies

### Frontend Framework
- **React 19**: Component-based UI
- **Hooks**: useState, useEffect, useContext
- **React Router 7**: Client-side routing

### Styling
- **CSS3**: Flexbox, Grid, Animations
- **CSS Variables**: Theme colors and spacing
- **Responsive Design**: Mobile-first approach

### Icons
- **Lucide React**: Beautiful SVG icons

### Storage
- **localStorage API**: Client-side persistence

## Component Structure

### Navbar Component
```jsx
- Displays app logo
- Search input with submit button
- Navigation links (Watchlist, Admin)
```

### MovieCard Component
```jsx
- Movie poster image
- Title with link to detail
- Meta information (year, duration)
- Rating display
- Phase badge
- Watchlist/Favorites buttons
- Progress bar for watched percentage
```

### PhaseFilter Component
```jsx
- Buttons for each phase (All, 1-5)
- Active state styling
- Callback on phase selection
```

## Context Structure

### AppContext Provides
```javascript
{
  // State
  watchlist: [],           // Array of watchlist movies
  favorites: [],           // Array of favorite movies
  watchProgress: {},       // Object: {movieId: percentage}
  isAdmin: boolean,        // Admin authentication state
  
  // Methods
  toggleWatchlist(movie),
  isInWatchlist(movieId),
  toggleFavorites(movie),
  isInFavorites(movieId),
  updateProgress(movieId, percentage),
  getProgress(movieId),
  loginAsAdmin(password),
  logout()
}
```

## Customization Guide

### Change Theme Colors

Edit `src/index.css`:
```css
:root {
  --mcu-red: #e62429;      /* Primary color */
  --mcu-blue: #007bff;     /* Secondary color */
  --bg-dark: #0f1115;      /* Background */
  --bg-card: #1c1e26;      /* Card background */
  /* ... other colors ... */
}
```

### Change Admin Password

Edit `src/context/AppContext.jsx`:
```javascript
const loginAsAdmin = (password) => {
  if (password === 'YOUR_NEW_PASSWORD') {  // Change this
    setIsAdmin(true);
    return true;
  }
  return false;
};
```

### Add New Movies

Edit `src/data/moviesData.js`:
```javascript
{
  id: 24,  // Unique ID
  title: "Movie Title",
  releaseYear: 2024,
  releaseDate: "2024-05-01",
  phase: 5,
  duration: 130,
  genre: ["Action", "Adventure"],
  director: "Director Name",
  cast: ["Actor 1", "Actor 2"],
  description: "Movie description",
  poster: "https://image-url.com/poster.jpg",
  banner: "https://image-url.com/banner.jpg",
  trailer: "https://www.youtube.com/embed/VIDEO_ID",
  videoUrl: "https://video-url.com/movie.mp4",
  rating: 8.0,
  imdbId: "tt1234567"
}
```

### Customize Navigation Links

Edit `src/components/Navbar.jsx`:
```jsx
<Link to="/your-new-page" className="nav-link">
  <IconName size={20} />
  <span>Label</span>
</Link>
```

### Add New Pages

1. Create new file in `src/pages/`:
```jsx
// src/pages/YourPage.jsx
import React from 'react';
import './YourPage.css';

const YourPage = () => {
  return (
    <div className="your-page">
      {/* Content */}
    </div>
  );
};

export default YourPage;
```

2. Add route in `src/App.jsx`:
```jsx
import YourPage from './pages/YourPage';

<Route path="/your-page" element={<YourPage />} />
```

### Customize Styling

Global styles in `src/index.css`:
- CSS variables for colors, spacing, fonts
- Utility classes (.text-red, .flex, .grid-2, etc.)
- Animation keyframes
- Responsive breakpoints

Component styles in individual CSS files:
- Component-specific styling
- BEM naming convention
- Mobile-first approach

## API Integration

### Replace LocalStorage with Backend

Current flow (LocalStorage):
```
User Action → Context → localStorage
            ↓
        Retrieve from localStorage
```

To use a backend API:
```
User Action → Context → API Call
            ↓
        Store response in state
            ↓
        Cache in localStorage (optional)
```

Example API integration:
```javascript
// In AppContext.jsx
const addToWatchlist = async (movie) => {
  try {
    const response = await fetch('/api/watchlist', {
      method: 'POST',
      body: JSON.stringify(movie)
    });
    const data = await response.json();
    setWatchlist(data);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

## State Management Enhancement

### From Context to Redux (if needed):
```bash
npm install redux react-redux @reduxjs/toolkit
```

Create Redux slices for:
- Watchlist state
- Favorites state
- Movies state
- UI state

## Performance Optimization

### Lazy Loading
```javascript
import { lazy, Suspense } from 'react';

const Admin = lazy(() => import('./pages/Admin'));

<Suspense fallback={<Loading />}>
  <Admin />
</Suspense>
```

### Code Splitting by Route
```javascript
// React Router automatically code-splits by route
<Route path="/admin" element={<Admin />} />
```

### Image Optimization
- Use WebP format where possible
- Add loading="lazy" to images
- Use responsive image sizes

## Testing

### Unit Testing (with Vitest)
```bash
npm install vitest @testing-library/react
```

Example test:
```javascript
import { render, screen } from '@testing-library/react';
import MovieCard from './MovieCard';

test('renders movie title', () => {
  render(<MovieCard movie={mockMovie} />);
  expect(screen.getByText('Iron Man')).toBeInTheDocument();
});
```

### Integration Testing
Test Context behavior:
```javascript
test('adds movie to watchlist', () => {
  // Test addToWatchlist functionality
});
```

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`

## Environment Variables

Create `.env.local`:
```
VITE_API_URL=https://api.example.com
VITE_ADMIN_PASSWORD=admin@mcu2024
VITE_MAX_FILE_SIZE=52428800
```

Use in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Future Enhancement Ideas

### Features to Add
- [ ] User authentication system
- [ ] Backend API for data persistence
- [ ] Movie recommendations algorithm
- [ ] Social sharing features
- [ ] Advanced filtering and sorting
- [ ] User reviews and ratings
- [ ] Watching history
- [ ] Personalized playlists
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

### Technical Improvements
- [ ] TypeScript migration
- [ ] Unit test coverage
- [ ] Storybook for components
- [ ] Performance monitoring
- [ ] Error boundary implementation
- [ ] Service worker for offline support
- [ ] Progressive Web App (PWA) features
- [ ] Accessibility audit (WCAG compliance)

## Debugging Tips

### Check Component Props
```javascript
console.log('Props:', props);
```

### Monitor Context Changes
```javascript
const context = useAppContext();
useEffect(() => {
  console.log('Watchlist updated:', context.watchlist);
}, [context.watchlist]);
```

### Check LocalStorage
In browser DevTools Console:
```javascript
// View all stored data
console.log(localStorage);

// View specific item
console.log(localStorage.getItem('mcu_watchlist'));

// Clear all data
localStorage.clear();
```

### Enable React DevTools
Install React Developer Tools browser extension to inspect:
- Component tree
- Props and state
- Render performance

## Code Style & Best Practices

### File Naming
- Components: PascalCase (`MovieCard.jsx`)
- Files: lowercase with dash if multi-word (`movie-card.jsx`)
- CSS: match component name (`MovieCard.css`)

### Component Structure
```javascript
import { statements }
import components
import utilities

const MyComponent = () => {
  // Hooks (state, effects)
  const [state, setState] = useState();
  
  // Event handlers
  const handleClick = () => {};
  
  // Render
  return <JSX />
};

export default MyComponent;
```

### CSS Organization
```css
/* Imports and variables */
@import 'utils.css';

/* Component/Page name comment */
.component-name {
  /* Layout */
  display: flex;
  gap: 1rem;
  
  /* Sizing */
  width: 100%;
  height: auto;
  
  /* Styling */
  background: var(--bg-card);
  color: var(--text-main);
  
  /* Animation */
  transition: all 0.3s ease;
}

.component-name:hover {
  /* Hover state */
}

/* Responsive */
@media (max-width: 768px) {
  /* Mobile styles */
}
```

## Documentation

### Document Components
```javascript
/**
 * MovieCard Component
 * 
 * @param {Object} movie - Movie object with id, title, poster, etc.
 * @param {boolean} isInWatchlist - Whether movie is in user's watchlist
 * @returns {JSX} Movie card component
 * 
 * Usage:
 * <MovieCard movie={movieObject} />
 */
```

### Document Functions
```javascript
/**
 * Searches movies by query string
 * 
 * @param {string} query - Search query
 * @returns {Array} Array of matching movies
 */
const searchMovies = (query) => {
  // Implementation
};
```

---

**Happy coding! 🚀**
