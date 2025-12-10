# 🚀 FRONTEND LAUNCH GUIDE

## ⚡ Quickest Way to Launch

### Method 1: VS Code Live Server (EASIEST - RECOMMENDED)

1. **Install Live Server Extension**:
   - Open VS Code
   - Click Extensions icon (or press `Ctrl+Shift+X`)
   - Search for "Live Server" by Ritwick Dey
   - Click "Install"

2. **Launch**:
   - Navigate to `frontend/index.html` in VS Code Explorer
   - **Right-click** on `index.html`
   - Select **"Open with Live Server"**
   - ✨ Browser opens automatically at `http://127.0.0.1:5500/frontend/`

3. **Benefits**:
   - ✅ Auto-reload on file changes
   - ✅ No terminal commands needed
   - ✅ Works perfectly with all features
   - ✅ Supports file uploads and AJAX

---

### Method 2: Python HTTP Server (NO INSTALLATION NEEDED)

```powershell
# Open PowerShell in the frontend directory
cd "C:\Users\thris\OneDrive\Documents\Desktop\THRISHALINI\PersonalizedLearningRecommender\frontend"

# Start server (Python 3)
python -m http.server 8000

# Or if using Python 2
python -m SimpleHTTPServer 8000

# Open browser manually to: http://localhost:8000
```

**Stop Server**: Press `Ctrl+C` in PowerShell

---

### Method 3: Node.js HTTP Server

```powershell
# Install http-server globally (one-time only)
npm install -g http-server

# Navigate to frontend directory
cd "C:\Users\thris\OneDrive\Documents\Desktop\THRISHALINI\PersonalizedLearningRecommender\frontend"

# Start server
http-server -p 8000

# Open browser to: http://localhost:8000
```

---

### Method 4: Direct File Open (LIMITED FEATURES)

1. Navigate to: `C:\Users\thris\OneDrive\Documents\Desktop\THRISHALINI\PersonalizedLearningRecommender\frontend\`
2. **Double-click** `index.html`
3. Opens in default browser

⚠️ **Limitations**:
- File uploads may not work
- Some AJAX features disabled
- CORS restrictions apply

---

## 🎯 What You'll See

### Home Section
- Animated hero with floating cards
- 6 feature cards
- About section with tech stack

### Dashboard Section
- 4 KPI cards (Total Students, Avg Score, Active Courses, Completion Rate)
- 4 interactive charts:
  - Score Distribution
  - Interest Area Performance
  - Format Preferences
  - Subject Performance

### Students Section
- 5 sample student cards
- Search and filter functionality
- Pagination controls
- Click "View Details" for comprehensive student modal

### Analytics Section
- 3 tabs: Overview, Trends, Insights
- Performance metrics tables

---

## 🧪 Testing Features

### 1. Navigation
- Click nav links → Smooth scroll to sections
- Scroll down → Nav becomes sticky

### 2. Student Cards
- Click "View Details" → Opens detailed modal
- Modal shows: student info, subject bars, recommendations, learning path
- Click "Export Report" → Downloads JSON file

### 3. Search & Filter
- Type in search box → Filters students by name
- Select interest area → Filters by category
- Pagination updates automatically

### 4. File Upload
- Click "Upload Data" button in nav
- Drag & drop `.xlsx` file OR click to browse
- See notification on success

### 5. Charts
- Hover over charts → Interactive tooltips
- Click export buttons → Download as PNG

---

## 📊 Sample Data Included

**5 Students**:
- Alice Johnson - Data Science (88%)
- Bob Smith - AI (92%)
- Carol White - ML (85%)
- David Brown - Analytics (78%)
- Emma Davis - Web Dev (95%)

**Analytics**:
- Score distribution across 6 ranges
- 8 interest areas with performance metrics
- 5 format types with usage data
- 8 subjects with average scores

---

## 🔗 Connecting to Backend

### Current State
Frontend uses **sample data** in `main.js`

### To Connect to PySpark Backend:

1. **Run Backend First**:
```powershell
# In project root
streamlit run app.py
```

2. **Start Spark UI (optional, recommended for monitoring jobs)**:
```powershell
# In project root
python start_spark_ui.py

# The script starts a Spark session and keeps it alive so the UI is available at:
# http://localhost:4040
```

2. **Create API Layer** (future enhancement):
   - Add Flask/FastAPI endpoints
   - Expose student data as JSON
   - Enable file upload processing

3. **Update Frontend** (`main.js`):
```javascript
// Replace sampleData with API calls
async function loadData() {
    const response = await fetch('http://localhost:8501/api/students');
    const data = await response.json();
    initializeStudentData(data);
}
```

---

## 🐛 Troubleshooting

### Charts Not Showing
**Problem**: Blank chart areas  
**Solution**: 
- Check internet connection (Chart.js loads from CDN)
- Open DevTools (F12) → Console tab → Look for errors
- Verify Chart.js CDN URL is accessible

### File Upload Not Working
**Problem**: Upload modal doesn't accept files  
**Solution**:
- Use Live Server or HTTP server (not direct file open)
- Check browser console for CORS errors
- Ensure file is `.xlsx` format

### Students Not Filtering
**Problem**: Search/filter doesn't work  
**Solution**:
- Check `students.js` is loaded (view page source)
- Verify no JavaScript errors in console
- Refresh page (Ctrl+F5)

### Styles Look Broken
**Problem**: No colors, wrong layout  
**Solution**:
- Verify `style.css` path in `index.html`
- Check CSS file loaded (DevTools → Network tab)
- Clear browser cache (Ctrl+Shift+Delete)

---

## 📁 File Checklist

Ensure these files exist:

```
frontend/
├── ✅ index.html          (HTML structure)
├── ✅ README.md           (Full documentation)
├── ✅ LAUNCH.md           (This file)
├── css/
│   └── ✅ style.css       (All styles)
├── js/
│   ├── ✅ main.js         (Core logic)
│   ├── ✅ charts.js       (Chart rendering)
│   └── ✅ students.js     (Student management)
└── assets/
    └── (add your images here)
```

---

## 🎨 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full Support |
| Firefox | 88+ | ✅ Full Support |
| Edge | 90+ | ✅ Full Support |
| Safari | 14+ | ✅ Full Support |
| Opera | 76+ | ✅ Full Support |

---

## 📱 Responsive Testing

Test on different screen sizes:

1. **Desktop**: Full experience with 3-column grid
2. **Tablet**: 2-column grid, compact navigation
3. **Mobile**: 1-column grid, hamburger menu

**Chrome DevTools**:
- Press `F12` → Click device toolbar icon
- Select device: iPhone 12, iPad, Galaxy S20, etc.
- Test all breakpoints

---

## ⌨️ Keyboard Shortcuts (VS Code)

| Action | Shortcut |
|--------|----------|
| Open Live Server | Right-click index.html |
| Open DevTools | F12 |
| Refresh Page | Ctrl+R |
| Hard Refresh | Ctrl+Shift+R |
| Search in Page | Ctrl+F |
| View Page Source | Ctrl+U |

---

## 🎯 Next Steps

1. ✅ **Launch frontend** using Live Server
2. ✅ **Test all features** (navigation, students, charts)
3. ✅ **Explore student details** modal
4. ✅ **Try search/filter** functionality
5. ⬜ **Connect to backend** API (future)
6. ⬜ **Add real data** from PySpark output
7. ⬜ **Customize colors** and branding
8. ⬜ **Deploy to web server** (optional)

---

## 🌐 Deployment Options (Future)

### GitHub Pages
```bash
git add frontend/
git commit -m "Add frontend"
git push origin main
# Enable GitHub Pages in repo settings → select main branch → /frontend
```

### Netlify
- Drag & drop `frontend` folder to netlify.com
- Instant deployment with custom domain

### Vercel
- Connect GitHub repo
- Auto-deploy on push

---

## 📞 Quick Help

**Issue**: Can't find `index.html`  
**Location**: `C:\Users\thris\OneDrive\Documents\Desktop\THRISHALINI\PersonalizedLearningRecommender\frontend\index.html`

**Issue**: Charts not interactive  
**Check**: Mouse hover over bars/slices

**Issue**: Modal won't close  
**Click**: X button (top right) or "Close" button (bottom right)

---

**Ready to Launch? Choose Method 1 (Live Server) and start exploring! 🚀**

---

Last Updated: $(Get-Date)
Version: 1.0.0
