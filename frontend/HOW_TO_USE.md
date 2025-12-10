# 📖 How to Use the Frontend Application

## 🚀 Quick Start Guide

### Step 1: Start the Local Server

The frontend is already running! Access it at:
**http://localhost:8000**

If you need to restart it:
```powershell
cd c:\Users\vishn\OneDrive\Desktop\PersonalizedLearningRecommender\frontend
python -m http.server 8000
```

### Step 2: Understand the Initial View

When you first open the application, you'll see:
- ✅ **Home Section** - Always visible
- ✅ **About Section** - Information about the system
- ❌ **Dashboard** - Hidden until data is uploaded
- ❌ **Students** - Hidden until data is uploaded
- ❌ **Analytics** - Hidden until data is uploaded

### Step 3: Prepare Your Dataset

The system expects data from the PySpark backend. To generate recommendations:

1. **Place your student data** in the `data/` folder
2. **Run the recommendation pipeline**:
   ```powershell
   cd c:\Users\vishn\OneDrive\Desktop\PersonalizedLearningRecommender
   python run_pipeline.py
   ```
3. This generates `output/personalized_learning_recommendations.xlsx`

### Step 4: View Results (Current Limitation)

**Current Status:** The frontend is ready but needs backend integration to load the Excel data.

**Two Options:**

#### Option A: Use Streamlit Dashboard (Recommended)
```powershell
cd c:\Users\vishn\OneDrive\Desktop\PersonalizedLearningRecommender
streamlit run app.py
```
This will open a full dashboard that reads the Excel file directly.

#### Option B: Frontend Development (Future)
The HTML/CSS/JS frontend is ready but needs:
1. A REST API to serve the Excel data as JSON
2. Or client-side Excel parsing library (like SheetJS)

---

## 🎯 What the Frontend Currently Does

### ✅ Working Features:
- Beautiful responsive UI
- Upload modal (accepts files)
- Navigation system
- Chart framework (Chart.js integrated)
- Student card layouts
- Search and filter UI
- Analytics tabs
- Export functionality framework

### ⏳ Needs Integration:
- Loading Excel data from `output/` folder
- Parsing recommendations into JSON
- Populating charts with real data
- Displaying actual student information

---

## 🔧 For Developers: Adding Backend Integration

### Option 1: Python Backend API

Create `api.py`:
```python
from flask import Flask, jsonify
import pandas as pd

app = Flask(__name__)

@app.route('/api/students')
def get_students():
    df = pd.read_excel('output/personalized_learning_recommendations.xlsx', 
                       sheet_name='Recommendations')
    return jsonify(df.to_dict('records'))

@app.route('/api/analytics')
def get_analytics():
    # Process and return analytics data
    pass

if __name__ == '__main__':
    app.run(port=5000)
```

Update `main.js`:
```javascript
async function loadDataFromBackend() {
    const response = await fetch('http://localhost:5000/api/students');
    const data = await response.json();
    appData.students = data;
    loadUploadedData(appData);
}
```

### Option 2: Client-Side Excel Parsing

Add SheetJS library:
```html
<script src="https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js"></script>
```

Parse uploaded Excel:
```javascript
function handleFileUpload(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, {type: 'array'});
        
        // Parse sheets
        const recommendations = XLSX.utils.sheet_to_json(
            workbook.Sheets['Recommendations']
        );
        
        appData.students = recommendations;
        loadUploadedData(appData);
    };
    
    reader.readAsArrayBuffer(file);
}
```

---

## 📊 Data Structure Expected

The frontend expects data in this format:

```javascript
{
    students: [
        {
            id: "STU001",
            name: "Student Name",
            interestArea: "data science",
            avgScore: 85.5,
            performanceLevel: "Good",
            preferredFormat: "video",
            recommendedContent: "Course recommendations",
            suggestedFormat: "Format details"
        }
    ],
    analytics: {
        totalStudents: 100,
        avgScore: 78.5,
        totalSubjects: 10,
        topPerformers: 25
    },
    interestData: [
        { area: "data science", avgScore: 82.5, students: 18 }
    ],
    formatData: [
        { format: "video", count: 45 }
    ]
}
```

---

## 🎨 Current User Experience

1. **Open** http://localhost:8000
2. **See** beautiful landing page
3. **Click** "Get Started" or "Upload Data"
4. **Upload** Excel/CSV file
5. **Get** notification about processing
6. **Currently**: User is informed to use backend
7. **Future**: Data loads automatically into dashboard

---

## 🚦 Next Steps for Full Integration

1. ✅ Frontend UI - **COMPLETE**
2. ✅ Chart system - **COMPLETE**
3. ✅ Responsive design - **COMPLETE**
4. ⏳ Backend API - **NEEDED**
5. ⏳ Data loading - **NEEDED**
6. ⏳ Real-time updates - **FUTURE**

---

## 💡 Tips

- Use **Streamlit app** (`app.py`) for immediate visualization
- Use **HTML frontend** for custom branding and deployment
- The frontend is production-ready once backend API is connected
- All mock data has been removed - clean slate!

---

## 🐛 Troubleshooting

**Q: Why don't I see any data?**
A: By design! Upload a dataset or run the backend pipeline first.

**Q: Upload button doesn't work?**
A: It works but needs backend integration to process files.

**Q: How do I add real data?**
A: Follow "For Developers" section above or use Streamlit app.

**Q: Can I see a demo?**
A: Run the Streamlit app: `streamlit run app.py`

---

**Status**: Frontend Ready • Backend Integration Needed • Streamlit Alternative Available
