# 🎬 Marvel Cinematic Universe Collection

A modern, feature-rich movie streaming website dedicated to the Marvel Cinematic Universe. Built with React, Vite, and styled with a dark theme featuring MCU-inspired red and blue colors.

## ✨ Features

### 🏠 Home Page
- **Hero Section**: Eye-catching banner with MCU branding and statistics
- **Advanced Search**: Real-time search across all MCU movies
- **Phase Filtering**: Filter movies by MCU Phase (1-5)
- **Movie Grid**: Responsive grid display of all 23 MCU movies
- **Statistics**: Display total movies, phases, and timeline

### 🎥 Movie Detail Page
- **Large Banner & Poster**: High-quality movie artwork
- **Video Player**: Built-in player for streaming (ready for video uploads)
- **Official Trailer**: YouTube embedded trailers
- **Complete Information**:
  - Movie synopsis/description
  - Director and cast information
  - Release date and duration
  - IMDB-style ratings
- **Watch Progress Tracking**: Resume watching from where you left off
- **Next/Previous Navigation**: Easy chronological navigation through MCU timeline

### 📋 Watchlist & Favorites
- **Dual Features**:
  - Watchlist: Movies you want to watch
  - Favorites: Your favorite MCU movies
- **Persistent Storage**: Data saved in localStorage
- **Easy Management**: Add/remove movies with one click
- **Tab Navigation**: Switch between watchlist and favorites

### 🎮 Admin Panel
- **Secure Access**: Password-protected admin dashboard
- **Movie Upload**: Add custom movies to the database
- **File Management**: Upload movie posters, banners, and video files
- **Database Management**: View, edit, and delete uploaded content
- **Statistics**: Track uploaded movies and associated files

## 🎨 Design Features

### Dark Theme
- **Primary Colors**: MCU Red (#e62429) and MCU Blue (#007bff)
- **Backgrounds**: Dark gradient backgrounds for immersive experience
- **Accent Colors**: Gold highlights for ratings and special elements

### Responsive Design
- **Desktop**: Full-featured experience with optimal layout
- **Tablet**: Optimized grid and layout adjustments
- **Mobile**: Touch-friendly interface with responsive grids

### Smooth Animations
- **Fade-in effects**: Smooth page transitions
- **Hover animations**: Interactive element feedback
- **Card animations**: Movie cards scale and glow on hover
- **Transitions**: Smooth color and transform transitions throughout

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
   ```bash
   cd Marvel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.jsx      # Navigation bar with search
│   ├── MovieCard.jsx   # Movie card component
│   └── PhaseFilter.jsx # Phase filter buttons
├── pages/              # Page components
│   ├── Home.jsx        # Home/Browse page
│   ├── MovieDetail.jsx # Movie detail page
│   ├── Watchlist.jsx   # Watchlist page
│   └── Admin.jsx       # Admin panel
├── context/            # React Context
│   └── AppContext.jsx  # Global state management
├── data/              # Data files
│   └── moviesData.js   # MCU movies database
├── App.jsx            # Main app component
└── index.css          # Global styles
```

## 🔐 Admin Panel Access

### Login Credentials
- **URL**: `/admin`
- **Password**: `admin@mcu2024`

### Admin Panel Features
1. **Movie Upload Form**:
   - Title, Director, Description
   - Phase and Release Year
   - Duration
   - File uploads (Poster, Banner, Video)

2. **Upload Management**:
   - View all uploaded movies
   - File status indicators
   - Quick delete functionality
   - Upload statistics

## 💾 Local Storage

The application uses browser localStorage to persist:
- **Watchlist**: Saved movies for later viewing
- **Favorites**: Marked favorite movies
- **Watch Progress**: Video playback progress per movie
- **Admin Status**: Admin login state

## 🎬 MCU Movies Database

The application includes all 23 MCU movies across 5 phases:

### Phase 1 (2008-2012)
- Iron Man, The Incredible Hulk, Iron Man 2, Thor, Captain America: The First Avenger, The Avengers

### Phase 2 (2015)
- Avengers: Age of Ultron

### Phase 3 (2016-2019)
- Captain America: Civil War, Doctor Strange, Guardians of the Galaxy Vol. 2, Spider-Man: Homecoming, Thor: Ragnarok, Black Panther, Avengers: Infinity War, Avengers: Endgame

### Phase 4 (2021-2022)
- Black Widow, Shang-Chi and the Legend of the Ten Rings, Spider-Man: No Way Home

### Phase 5 (2022-2024)
- Doctor Strange in the Multiverse of Madness, Thor: Love and Thunder, Black Panther: Wakanda Forever, Ant-Man and the Wasp: Quantumania, Guardians of the Galaxy Vol. 3

## 🔧 Technologies Used

- **React 19**: Modern UI library
- **React Router 7**: Client-side routing
- **Vite**: Fast build tool
- **Lucide React**: Beautiful icons
- **CSS3**: Modern styling with animations and gradients
- **LocalStorage API**: Client-side persistence

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎯 Features Breakdown

### Search Functionality
- Real-time search across movie titles, descriptions, and cast
- Instant results as you type
- Search across watchlist and favorites

### Watch Progress
- Automatic tracking of video playback
- Progress bar display on movie cards
- Resume from last watched position

### Responsive Grid
- Auto-fill responsive grid system
- Adapts to different screen sizes
- Maintains aspect ratio for movie cards

### Animation System
- CSS keyframe animations
- Smooth transitions
- Hover effects for interactivity

## 🐛 Troubleshooting

### Videos Not Playing
- Upload video files in the Admin panel
- Ensure video format is supported (MP4, WebM)
- Check browser compatibility

### Search Not Working
- Clear browser cache
- Check search query spelling
- Ensure movies are loaded in database

### Watchlist Not Saving
- Enable localStorage in browser
- Check browser storage quota
- Verify privacy/incognito mode is not enabled

## 🎓 Learning Resources

This project demonstrates:
- React hooks (useState, useEffect, useContext)
- React Router for navigation
- Context API for state management
- CSS Grid and Flexbox
- Responsive design principles
- File upload handling
- LocalStorage management

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project. Some potential improvements:
- Backend API integration
- User authentication system
- Movie recommendations
- Social sharing features
- Multiple language support

## 📞 Support

For issues or questions, please create an issue in the project repository.

---

**Enjoy your MCU streaming experience! 🍿**
