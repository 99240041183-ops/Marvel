# 🎬 Marvel Cinematic Universe Collection - Quick Start Guide

## Installation & Setup

### 1. Start the Development Server
```bash
cd Marvel
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

### 2. Build for Production
```bash
npm run build
```

## 🏠 Home Page

**URL**: `/`

### Features:
- **Hero Banner**: MCU branding with statistics
- **Search Bar**: Real-time search for any MCU movie
  - Search by title
  - Search by actor name
  - Search by description
- **Phase Filter**: Filter movies by MCU Phase (1-5)
- **Movie Grid**: All 23 MCU movies with:
  - Movie poster
  - Title and release year
  - Duration
  - IMDB rating
  - Phase badge
  - Add to watchlist/favorites buttons

### Quick Tips:
- Click on any movie card to view full details
- Use search bar to find specific movies
- Click phase buttons to see movies from that era

## 🎥 Movie Detail Page

**URL**: `/movie/:id`

### Sections:

1. **Header Banner**
   - Large background image
   - Movie title and basic info
   - Watch Now button
   - Add to Watchlist button
   - Add to Favorites button

2. **Video Player**
   - Click thumbnail to start playing
   - Video controls for play/pause/volume
   - Watch progress is automatically saved
   - Resume from last position on reload

3. **Official Trailer**
   - Embedded YouTube trailer
   - Full-screen supported

4. **Movie Information**
   - Complete synopsis
   - Director name
   - All cast members
   - Release date
   - Genres

5. **Navigation**
   - Previous/Next buttons for chronological browsing
   - Up Next card showing the following MCU movie

## 📋 Watchlist Page

**URL**: `/watchlist`

### Tabs:
1. **Watchlist**: Movies you want to watch
2. **Favorites**: Your favorite MCU movies

### Features:
- Switch between tabs to view different collections
- Remove movies with one click
- Click any movie to view details
- Stats showing count in each collection

## 🎮 Admin Panel

**URL**: `/admin`

### Access Instructions:
1. Click "Admin" in the navigation bar
2. Enter password: `admin@mcu2024`
3. Click "Access Admin Panel"

### Admin Features:

#### Upload New Movie
1. Fill in movie details:
   - **Movie Title** (required)
   - **Director** (required)
   - **Description**: Movie synopsis
   - **Phase**: Select Phase 1-5
   - **Release Year**: Between 2000 and current year
   - **Duration**: Movie length in minutes

2. Upload Files:
   - **Poster Image**: Movie poster (JPG/PNG)
   - **Banner Image**: Large header image (JPG/PNG)
   - **Video File**: Movie video (MP4/WebM)

3. Click "Add Movie to Database" to upload

#### Manage Uploaded Movies
- View all uploaded movies
- See file status badges:
  - 📷 Poster image uploaded
  - 🖼️ Banner image uploaded
  - 🎬 Video file uploaded
- Delete movies with trash icon
- View upload timestamp

#### Statistics
- Total uploaded movies count
- Movies with videos count
- Movies with posters count

### Important Notes:
- Uploaded movies are stored in browser localStorage
- Data persists between sessions
- Maximum movie size depends on browser storage
- Password can be changed in `src/context/AppContext.jsx`

## 💾 Persistent Storage

All your data is saved locally in your browser:

### What Gets Saved:
1. **Watchlist**: Movies you add to watch later
2. **Favorites**: Movies you mark as favorites
3. **Watch Progress**: Video playback position per movie
4. **Uploaded Movies**: Custom movies added via admin panel
5. **Admin Status**: Whether you're logged in as admin

### Note:
- Data is stored per browser/device
- Clearing browser history may delete data
- Use export/import for data backup (future feature)

## 🔍 Search Tips

- **By Title**: Type movie name exactly or partial name
  - Example: "Iron" finds "Iron Man" movies
- **By Actor**: Search cast member names
  - Example: "Downey" finds all Robert Downey Jr. movies
- **By Description**: Search keywords in movie synopsis
  - Example: "time" finds time-related movies

## 🎨 Keyboard Shortcuts

Currently available shortcuts:
- **Navbar Search**: Focus search, type, press Enter
- **Navigation**: Click Previous/Next buttons on movie pages

## 📱 Mobile Experience

The site is fully responsive:
- **Mobile**: Optimized single column layout
- **Tablet**: Two-column grid
- **Desktop**: Multi-column grid with optimal spacing
- **All sizes**: Touch-friendly buttons and interactions

## 🐛 Troubleshooting

### Movies Not Appearing
- Refresh the page (Ctrl+R / Cmd+R)
- Clear browser cache
- Check browser console for errors

### Videos Not Playing
1. Ensure video file is uploaded via Admin panel
2. Check video format compatibility
3. Try different video format

### Watchlist Not Saving
1. Check if localStorage is enabled in browser
2. Disable extensions that block storage
3. Try incognito/private mode

### Admin Panel Not Accessible
1. Check password is correct: `admin@mcu2024`
2. Clear cookies and try again
3. Check browser console for errors

### Search Not Working
1. Ensure search box has focus (click it)
2. Check spelling and try again
3. Try searching by different fields

## 🎬 Movie Database

Currently includes 23 MCU movies:
- **Phase 1**: 6 movies (2008-2012)
- **Phase 2**: 1 movie (2015)
- **Phase 3**: 8 movies (2016-2019)
- **Phase 4**: 3 movies (2021)
- **Phase 5**: 5 movies (2022-2024)

Plus any movies you add via the Admin panel.

## 📱 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 💡 Tips & Tricks

1. **Resume Watching**: Your watch progress is automatically saved
2. **Quick Navigation**: Use Previous/Next buttons to browse MCU timeline
3. **Smart Search**: Combine filters and search for better results
4. **Organize Collections**: Use Watchlist for planned viewing and Favorites for top picks
5. **Mobile Friendly**: All features work perfectly on phones and tablets

## 🆘 Support

If you encounter issues:
1. Check this guide
2. Review README.md for detailed information
3. Check browser console (F12) for error messages
4. Try clearing cache and reloading

## 🔐 Privacy & Data

All data is stored locally on your device:
- No data is sent to external servers
- No tracking or analytics
- No personal information collected
- Your watchlist and favorites are private

---

**Enjoy exploring the Marvel Cinematic Universe! 🍿**
