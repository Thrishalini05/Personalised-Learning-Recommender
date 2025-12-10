# 🎓 Personalized Learning Content Recommender

A sophisticated **PySpark-based recommendation system** that analyzes student performance data and provides personalized learning content recommendations based on interests, performance levels, and preferred learning formats.

---

## 🎯 Project Objective

Students often struggle to find study materials that match their learning style or performance level. This system processes student data using **PySpark** and recommends relevant learning content based on:

- 📊 **Subject performance** (scores)
- 🎯 **Interest areas** (data science, machine learning, web development, etc.)
- 📚 **Preferred learning format** (videos, PDFs, articles, interactive content)

---

## ✨ Features

### Core Functionality
✅ **PySpark Data Processing** - Scalable big data processing  
✅ **Intelligent Data Cleaning** - Removes duplicates, handles missing values, standardizes text  
✅ **Performance Analysis** - Identifies strong subjects and computes averages  
✅ **Rule-Based Recommendations** - Smart content matching based on interests  
✅ **Excel Export** - Professional output with multiple analysis sheets  

### Visualizations
📊 **Bar Chart** - Average scores by interest area  
🥧 **Pie Chart** - Format preference distribution  
📈 **Histogram** - Score distribution analysis  
📉 **Subject Performance** - Horizontal bar charts  
🌐 **Interactive Dashboard** - Plotly-powered HTML dashboard  

### Web Interface
🚀 **Streamlit Dashboard** - Interactive web interface  
🔍 **Student Lookup** - Search individual recommendations  
📊 **Real-time Analytics** - Dynamic filtering and exploration  
💾 **Data Export** - Download filtered results as CSV  

---

## 📁 Project Structure

```
PersonalizedLearningRecommender/
│
├── data/                               # Input data directory
│   └── student_learning_data.xlsx     # Sample dataset (generated)
│
├── output/                             # Output files
│   └── personalized_learning_recommendations.xlsx
│
├── visualizations/                     # Generated charts
│   ├── avg_score_by_interest.png
│   ├── format_distribution.png
│   ├── score_distribution.png
│   ├── subject_performance.png
│   └── interactive_dashboard.html
│
├── generate_sample_data.py            # Dataset generator
├── recommendation_engine.py           # Main PySpark engine
├── visualize_results.py              # Visualization module
├── app.py                            # Streamlit dashboard
├── requirements.txt                  # Python dependencies
└── README.md                         # This file
```

---

## 🚀 Quick Start

### 1️⃣ Prerequisites

- **Python 3.8+**
- **Java 8 or 11** (required for PySpark)

### 2️⃣ Installation

```bash
# Navigate to project directory
cd PersonalizedLearningRecommender

# Install dependencies
pip install -r requirements.txt
```

### 3️⃣ Running the Project

#### **Step 1: Generate Sample Dataset**
```bash
python generate_sample_data.py
```
This creates `data/student_learning_data.xlsx` with 100 sample students.

#### **Step 2: Run Recommendation Engine**
```bash
python recommendation_engine.py
```
This will:
- Load and clean the data
- Analyze performance patterns
- Generate personalized recommendations
- Export results to `output/personalized_learning_recommendations.xlsx`

#### **Step 3: Generate Visualizations**
```bash
python visualize_results.py
```
Creates charts in the `visualizations/` folder.

#### **Step 4: Launch Interactive Dashboard** (Optional)
```bash
streamlit run app.py
```
Opens a web interface at `http://localhost:8501`

---

## 📊 Dataset Schema

### Input Columns
| Column | Type | Description |
|--------|------|-------------|
| `student_id` | String | Unique student identifier (e.g., STU0001) |
| `name` | String | Student full name |
| `subject` | String | Subject name (e.g., Mathematics, Data Science) |
| `score` | Integer | Performance score (0-100) |
| `interest_area` | String | Area of interest (e.g., data science, machine learning) |
| `preferred_format` | String | Learning format preference (video, pdf, article, etc.) |

### Output Columns (Recommendations)
| Column | Type | Description |
|--------|------|-------------|
| `student_id` | String | Student identifier |
| `name` | String | Student name |
| `interest_area` | String | Interest area |
| `avg_score` | Float | Average performance score |
| `performance_level` | String | Performance category |
| `preferred_format` | String | Preferred learning format |
| `suggested_format` | String | Format-specific recommendations |
| `recommended_content` | String | Personalized content recommendation |

---

## 🧠 Recommendation Logic

### Interest-Based Recommendations

| Interest Area | Recommended Content |
|--------------|---------------------|
| Data Science | Python Data Science Video Course + Pandas/NumPy eBooks |
| Machine Learning | ML Specialization (Coursera) + ML Algorithm eBook |
| Web Development | Full Stack Bootcamp + React/Node.js Tutorials |
| Mobile Development | iOS/Android Development Course + Flutter Docs |
| Cybersecurity | Ethical Hacking Course + Network Security PDFs |
| Cloud Computing | AWS/Azure Certification Prep + Cloud Architecture Videos |
| AI | Deep Learning Specialization + AI Research Papers |
| Data Analytics | Business Analytics Course + Tableau/Power BI Tutorials |
| General Studies | General Study Resources + Interactive Learning Modules |

### Performance-Based Levels

- **Excellent** (90-100): Advanced materials
- **Good** (75-89): Intermediate materials
- **Average** (60-74): Foundational materials
- **Needs Improvement** (<60): Beginner materials

### Format-Based Suggestions

- **Video**: YouTube Playlists + Udemy Courses
- **PDF**: eBooks + Research Papers + Study Guides
- **Article**: Medium Articles + Blog Posts + Documentation
- **Interactive**: Coding Challenges + Interactive Labs

---

## 📈 Sample Outputs

### Console Output
```
================================================================================
🎓 PERSONALIZED LEARNING CONTENT RECOMMENDER SYSTEM
================================================================================

STEP 1: LOAD DATA
--------------------------------------------------------------------------------
📂 Loading data from: data/student_learning_data.xlsx
   Converting Excel to CSV for Spark processing...
   ✅ Converted to: data/student_learning_data.csv
✅ Data loaded successfully!
   Total records: 510
   Columns: ['student_id', 'name', 'subject', 'score', 'interest_area', 'preferred_format']

...

✅ Total students processed: 100
✅ Output file: output/personalized_learning_recommendations.xlsx
🎉 Recommendation system execution completed successfully!
```

### Excel Output Sheets
1. **Recommendations** - Personalized content for each student
2. **Detailed Data** - Complete cleaned dataset
3. **Subject Analysis** - Performance metrics by subject
4. **Interest Analysis** - Performance by interest area
5. **Format Distribution** - Learning format preferences

---

## 🎨 Visualizations

### 1. Average Score by Interest Area
Bar chart showing which interest areas have the highest average performance.

### 2. Format Preference Distribution
Pie chart displaying the distribution of preferred learning formats among students.

### 3. Score Distribution
Histogram showing the overall distribution of student scores with performance level color coding.

### 4. Subject Performance
Horizontal bar chart ranking subjects by average performance.

### 5. Interactive Dashboard
HTML dashboard with filterable charts and hover interactions.

---

## 🌐 Streamlit Dashboard Features

### 📊 Overview Page
- **KPI Metrics**: Total students, average score, top interest area
- **Visual Analytics**: 4 interactive charts in a grid layout
- **Real-time Updates**: Dynamic data filtering

### 🔍 Student Lookup
- **Search Functionality**: Find students by ID
- **Profile Display**: Complete student information
- **Subject Performance**: Individual subject breakdown
- **Personalized Recommendations**: Tailored content suggestions

### 📈 Analytics
- **Subject Analysis**: Deep dive into subject performance
- **Interest Trends**: Interest area statistics and trends
- **Performance Metrics**: Comprehensive score analytics

### 📋 Data Explorer
- **Advanced Filtering**: Multi-dimensional data filtering
- **Interactive Tables**: Sortable and searchable data grids
- **CSV Export**: Download filtered results

---

## 🛠️ Technical Stack

| Category | Technology |
|----------|-----------|
| **Big Data Processing** | Apache PySpark 3.5.0 |
| **Data Manipulation** | Pandas 2.1.4 |
| **Excel I/O** | openpyxl 3.1.2 |
| **Static Visualization** | Matplotlib 3.8.2, Seaborn 0.13.0 |
| **Interactive Visualization** | Plotly 5.18.0 |
| **Web Dashboard** | Streamlit 1.29.0 |
| **Numerical Computing** | NumPy 1.26.2 |

---

## 📝 Code Organization

### `generate_sample_data.py`
- Generates realistic student dataset
- Creates intentional data quality issues for cleaning demonstration
- Exports to Excel format

### `recommendation_engine.py`
- **LearningRecommender Class**
  - `__init__()`: Initializes PySpark session
  - `load_data()`: Loads Excel/CSV into Spark DataFrame
  - `clean_data()`: Comprehensive data cleaning pipeline
  - `analyze_data()`: Statistical analysis and aggregations
  - `build_recommendations()`: Rule-based recommendation logic
  - `export_results()`: Multi-sheet Excel export
  - `stop()`: Graceful Spark session termination

### `visualize_results.py`
- **LearningVisualizer Class**
  - Static chart generation (Matplotlib/Seaborn)
  - Interactive dashboard creation (Plotly)
  - Automated batch visualization

### `app.py`
- **Streamlit Web Application**
  - Multi-page navigation
  - Interactive filtering and searching
  - Real-time data exploration
  - CSV export functionality

---

## 🔧 Configuration & Customization

### Modify Recommendation Rules
Edit `recommendation_engine.py` in the `build_recommendations()` method:

```python
self.recommendations_df = self.cleaned_df.withColumn(
    'recommended_content',
    when(col('interest_area') == 'your_new_area', 
         'Your Custom Recommendation')
    # Add more rules...
)
```

### Adjust Performance Thresholds
Modify score thresholds in the performance level logic:

```python
.when(col('score') >= 90, 'Excellent - Advanced Materials')
.when(col('score') >= 75, 'Good - Intermediate Materials')
# Customize thresholds...
```

### Generate More Data
Change the number of students in `generate_sample_data.py`:

```python
generate_sample_dataset(num_students=500)  # Default: 100
```

---

## 🐛 Troubleshooting

### PySpark Issues
**Error**: `Java not found`  
**Solution**: Install Java 8 or 11 and set `JAVA_HOME` environment variable

```bash
# Windows
setx JAVA_HOME "C:\Program Files\Java\jdk-11.0.x"

# Linux/Mac
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk
```

### Excel Export Issues
**Error**: `openpyxl not installed`  
**Solution**: 
```bash
pip install openpyxl
```

### Streamlit Port Conflict
**Error**: `Port 8501 already in use`  
**Solution**: 
```bash
streamlit run app.py --server.port 8502
```

---

## 📦 Dependencies Explained

- **pyspark**: Distributed data processing framework
- **pandas**: Data manipulation and analysis
- **openpyxl**: Excel file reading/writing
- **matplotlib**: Static plotting library
- **seaborn**: Statistical data visualization
- **plotly**: Interactive visualization library
- **streamlit**: Web app framework for data science
- **numpy**: Numerical computing library

---

## 🎓 Learning Outcomes

By exploring this project, you'll learn:

✅ **PySpark fundamentals** - DataFrame operations, transformations, actions  
✅ **Data cleaning pipelines** - Handling missing data, duplicates, standardization  
✅ **Recommendation systems** - Rule-based content matching  
✅ **Data visualization** - Static and interactive chart creation  
✅ **Web dashboards** - Building interactive analytics interfaces  
✅ **Big data workflows** - Scalable data processing patterns  

---

## 🚀 Future Enhancements

- [ ] **Machine Learning Integration** - Collaborative filtering recommendations
- [ ] **Real-time Processing** - Spark Streaming for live data
- [ ] **Database Integration** - PostgreSQL/MongoDB for data persistence
- [ ] **Authentication** - User login and role-based access
- [ ] **API Development** - REST API for recommendations
- [ ] **A/B Testing** - Test different recommendation strategies
- [ ] **Performance Optimization** - Caching and query optimization

---

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed.

---

## 👨‍💻 Author

**Created as a demonstration of PySpark data processing and recommendation systems**

---

## 🙏 Acknowledgments

- Apache Spark community for the amazing framework
- Pandas team for seamless data manipulation
- Streamlit for making web apps incredibly easy
- All open-source contributors

---

## 📞 Support

For questions or issues:
1. Check the troubleshooting section
2. Review code comments for detailed explanations
3. Experiment with sample data to understand workflows

---

**Happy Learning! 🎓✨**
