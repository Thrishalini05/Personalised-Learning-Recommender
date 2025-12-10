# 🌐 Personalized Learning Recommender - Frontend

## 📋 Overview

This is the modern web frontend for the Personalized Learning Content Recommender system. Built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, featuring a responsive design, interactive charts, and a professional user interface.

---

## 🚀 Quick Start

### Option 1: Live Server (Recommended)

1. **Install Live Server Extension in VS Code**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install it

2. **Launch the Frontend**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Browser will open at `http://127.0.0.1:5500/frontend/`

### Option 2: Python HTTP Server

```powershell
# Navigate to frontend directory
cd frontend

# Start Python server
python -m http.server 8000

# Open browser to: http://localhost:8000
```

### Option 3: Node.js HTTP Server

```powershell
# Install http-server globally (one-time)
npm install -g http-server

# Navigate to frontend directory
cd frontend

# Start server
http-server -p 8000

# Open browser to: http://localhost:8000
```

### Option 4: Direct File Opening

Simply double-click `index.html` (some features like file uploads may not work).

---

## 📁 Project Structure

```
frontend/
│
├── index.html              # Main HTML file
│
├── css/
│   └── style.css          # Complete styling system (1500+ lines)
│
├── js/
│   ├── main.js            # Core application logic
│   ├── charts.js          # Chart.js visualizations
│   └── students.js        # Student management features
│
├── assets/                # Images, icons (add your files here)
│
└── README.md              # This file
```

---

## ✨ Features

### 🏠 Home Page
- **Hero Section** with animated floating cards
- **Features Grid** showcasing 6 key capabilities
- **About Section** with technology stack

### 📊 Dashboard
- **4 KPI Cards**: Total Students, Average Score, Active Courses, Completion Rate
- **4 Interactive Charts**:
  - Score Distribution (Bar Chart)
  - Interest Area Performance (Horizontal Bar Chart)
  - Format Preferences (Doughnut Chart)
  - Subject Performance (Bar Chart)

### 👥 Students Section
- **Student Cards Grid** with performance badges
- **Search & Filter** by name and interest area
- **Pagination** (6 students per page)
- **Detailed Student Modal** with:
  - Student information grid
  - Subject performance bars
  - Personalized recommendations
  - Learning path timeline
  - Export report functionality

### 📈 Analytics
- **3 Tabs**: Overview, Trends, Insights
- **Data Tables** with statistics
- **Performance Metrics**

### 🔧 Additional Features
- **Responsive Design** (mobile, tablet, desktop)
- **File Upload Modal** (drag-drop support)
- **Loading Overlay** with spinner
- **Notification System** (toast alerts)
- **Smooth Scrolling Navigation**
- **Intersection Observer Animations**

---

## 🎨 Design System

### Color Palette

```css
Primary:    #667eea (Purple-Blue)
Secondary:  #764ba2 (Deep Purple)
Accent:     #f093fb (Pink)
Green:      #10b981 (Success)
Orange:     #f59e0b (Warning)
Red:        #ef4444 (Danger)
```

### Gradients

- **Primary Gradient**: Purple-Blue
- **Secondary Gradient**: Pink-Red
- **Blue Gradient**: Indigo-Cyan

### Typography

- **Font Family**: 'Inter', sans-serif (Google Fonts)
- **Headings**: 600-700 weight
- **Body**: 400-500 weight

---

## 📊 Charts Configuration

### Technologies Used
- **Chart.js 4.4.0** - Main charting library

### Available Charts

1. **Score Distribution Chart**
   - Type: Bar Chart
   - Data: Student count across score ranges
   - Colors: Gradient from red (low) to green (high)

2. **Interest Area Chart**
   - Type: Horizontal Bar Chart
   - Data: Average scores by interest area
   - Sorted by performance

3. **Format Preference Chart**
   - Type: Doughnut Chart
   - Data: Content format distribution
   - Interactive tooltips with percentages

4. **Subject Performance Chart**
   - Type: Bar Chart
   - Data: Average scores by subject
   - Dynamic color coding

### Chart Export
- Click export buttons to download charts as PNG images
- File naming: `format-distribution.png`, `subject-performance.png`

---

## 🔌 Backend Integration

### Current State
Frontend uses **sample data** for demonstration purposes.

### Integration Steps

1. **Update API Endpoints** in `main.js`:

```javascript
// Replace sample data with API calls
async function loadDataFromBackend() {
    try {
        // Fetch students
        const studentsResponse = await fetch('/api/students');
        const students = await studentsResponse.json();
        
        // Fetch analytics
        const analyticsResponse = await fetch('/api/analytics');
        const analytics = await analyticsResponse.json();
        
        // Update UI
        initializeStudentData(students);
        updateCharts(analytics);
    } catch (error) {
        console.error('Error loading data:', error);
        showNotification('Failed to load data', 'error');
    }
}
```

2. **Backend API Requirements**:

```json
// GET /api/students
[
    {
        "id": "STU001",
        "name": "John Doe",
        "avgScore": 85.5,
        "performance": "Excellent",
        "interestArea": "Data Science",
        "preferredFormat": "Video",
        "studyHours": 15
    }
]

// GET /api/analytics
{
    "scoreDistribution": [2, 5, 15, 28, 35, 15],
    "interests": [
        {"area": "Data Science", "score": 82.5}
    ],
    "formats": [
        {"format": "Video", "count": 45}
    ],
    "subjects": [
        {"subject": "Machine Learning", "score": 85.2}
    ]
}
```

3. **File Upload Integration** in `main.js`:

```javascript
async function handleFileUpload(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            showNotification('File uploaded successfully!', 'success');
            // Reload data
            loadDataFromBackend();
        }
    } catch (error) {
        showNotification('Upload failed', 'error');
    }
}
```

---

## 🎯 Usage Guide

### Navigation
- Click navigation links to jump to sections
- Smooth scrolling enabled
- Active section highlighted

### Viewing Student Details
1. Click "View Details" button on any student card
2. Modal opens with comprehensive information
3. Click "Export Report" to download student data
4. Close with X button or "Close" button

### Filtering Students
1. Use search box to filter by name
2. Select interest area from dropdown
3. Results update in real-time
4. Pagination adjusts automatically

### Uploading Data
1. Click "Upload Data" button
2. Drag & drop Excel file or browse
3. File validation checks for .xlsx format
4. Success notification appears

### Exporting Charts
1. Navigate to dashboard section
2. Click export icon on chart card
3. PNG image downloads automatically

---

## 🔧 Customization

### Adding New Students

```javascript
// In main.js, update sampleData.students array
sampleData.students.push({
    id: 'STU006',
    name: 'Jane Smith',
    avgScore: 92.0,
    performance: 'Excellent',
    interestArea: 'AI',
    preferredFormat: 'Interactive',
    studyHours: 20
});
```

### Changing Color Theme

```css
/* In style.css, update CSS variables */
:root {
    --primary: #your-color;
    --secondary: #your-color;
    /* Update gradients */
    --gradient-primary: linear-gradient(135deg, #color1 0%, #color2 100%);
}
```

### Adding New Chart

```javascript
// In charts.js
function createNewChart() {
    const ctx = document.getElementById('newChartCanvas');
    
    new Chart(ctx, {
        type: 'line',  // or 'bar', 'pie', 'radar', etc.
        data: {
            labels: [...],
            datasets: [...]
        },
        options: {
            responsive: true,
            // Your options
        }
    });
}
```

---

## 📱 Responsive Breakpoints

```css
/* Large Screens (Desktop) */
> 1024px: 3-column grid, full navigation

/* Medium Screens (Tablet) */
768px - 1024px: 2-column grid, compact navigation

/* Small Screens (Mobile) */
< 768px: 1-column grid, hamburger menu, stacked layout
```

---

## 🐛 Troubleshooting

### Charts Not Rendering
- **Check**: Chart.js CDN loaded correctly
- **Fix**: Verify internet connection or use local Chart.js file
- **Console**: Open DevTools (F12) and check for errors

### Data Not Updating
- **Check**: Browser cache
- **Fix**: Hard reload (Ctrl+Shift+R)
- **Fix**: Clear cache in browser settings

### Styles Not Applied
- **Check**: CSS file path in `index.html`
- **Fix**: Verify `<link>` tag points to correct file
- **Check**: CSS syntax errors in style.css

### Student Modal Not Opening
- **Check**: JavaScript errors in console
- **Fix**: Ensure `students.js` is loaded
- **Check**: `showStudentDetail()` function exists

---

## 🚀 Performance Optimization

### Implemented Optimizations
- ✅ CSS animations use `transform` (GPU-accelerated)
- ✅ Intersection Observer for lazy animations
- ✅ Debounced search/filter functions
- ✅ Pagination limits DOM elements
- ✅ Chart canvas reuse

### Future Optimizations
- 🔲 Implement virtual scrolling for large datasets
- 🔲 Lazy load chart libraries
- 🔲 Service Worker for offline support
- 🔲 Image lazy loading
- 🔲 Code splitting with bundler

---

## 🔐 Security Considerations

### Current Implementation
- Client-side validation for file uploads
- XSS protection (no `innerHTML` with user input)
- HTTPS recommended for production

### Production Checklist
- [ ] Implement CORS policy
- [ ] Add authentication/authorization
- [ ] Sanitize user inputs server-side
- [ ] Use environment variables for API endpoints
- [ ] Enable CSP headers
- [ ] Implement rate limiting

---

## 📚 Dependencies

### External Libraries (CDN)
```html
<!-- Font Awesome 6.4.0 -->
https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css

<!-- Google Fonts - Inter -->
https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap

<!-- Chart.js 4.4.0 -->
https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js
```

### No Build Tools Required
This project uses vanilla JavaScript and doesn't require:
- ❌ Node.js modules
- ❌ Webpack/Vite bundling
- ❌ TypeScript compilation
- ❌ SASS/LESS preprocessing

---

## 🎓 Learning Resources

### HTML5
- [MDN Web Docs - HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [W3Schools HTML Tutorial](https://www.w3schools.com/html/)

### CSS3
- [MDN Web Docs - CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [CSS Tricks](https://css-tricks.com/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

### JavaScript
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [JavaScript.info](https://javascript.info/)

### Chart.js
- [Official Documentation](https://www.chartjs.org/docs/latest/)
- [Chart.js Samples](https://www.chartjs.org/samples/latest/)

---

## 🤝 Contributing

### How to Contribute
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Code Style
- Use consistent indentation (2 spaces)
- Add comments for complex logic
- Follow naming conventions:
  - camelCase for variables/functions
  - PascalCase for classes
  - kebab-case for CSS classes

---

## 📄 License

This project is part of the Personalized Learning Content Recommender system.

---

## 📞 Support

For issues or questions:
- Check the main project README
- Review browser console for errors
- Ensure all dependencies are loaded
- Verify file paths are correct

---

## 🎉 Credits

**Developed by**: Your Name/Team  
**Technologies**: HTML5, CSS3, JavaScript ES6+, Chart.js  
**Icons**: Font Awesome  
**Fonts**: Google Fonts (Inter)  

---

**Enjoy building with the Personalized Learning Recommender Frontend! 🚀**
