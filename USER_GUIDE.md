# 🎓 Complete User Guide

## Table of Contents
1. [Introduction](#introduction)
2. [System Requirements](#system-requirements)
3. [Installation](#installation)
4. [Running the Project](#running-the-project)
5. [Understanding the Output](#understanding-the-output)
6. [Customization Guide](#customization-guide)
7. [Troubleshooting](#troubleshooting)
8. [Advanced Usage](#advanced-usage)

---

## Introduction

### What is This Project?

This is a **Personalized Learning Content Recommender System** that uses **PySpark** (a big data processing framework) to analyze student performance and provide customized study material recommendations.

### What Does It Do?

1. ✅ Processes student performance data (scores, interests, preferences)
2. ✅ Cleans and standardizes the data automatically
3. ✅ Analyzes performance patterns and trends
4. ✅ Generates personalized content recommendations for each student
5. ✅ Creates professional visualizations and reports
6. ✅ Provides an interactive web dashboard for exploration

### Who Is This For?

- 🎓 Students learning PySpark and data science
- 👨‍🏫 Educators building learning analytics systems
- 💼 Data analysts working on recommendation systems
- 🚀 Developers creating EdTech applications

---

## System Requirements

### Minimum Requirements

- **Operating System**: Windows 10/11, macOS 10.15+, or Linux
- **Python**: Version 3.8 or higher
- **Java**: Version 8 or 11 (required for PySpark)
- **RAM**: 4 GB minimum (8 GB recommended)
- **Disk Space**: 2 GB free space
- **Internet**: Required for initial package installation

### Checking Your System

#### Check Python Version
```bash
python --version
# Should show: Python 3.8.x or higher
```

#### Check Java Version
```bash
java -version
# Should show: java version "1.8.x" or "11.x"
```

If Java is not installed:
- **Windows**: Download from https://adoptium.net/
- **Mac**: `brew install openjdk@11`
- **Linux**: `sudo apt-get install openjdk-11-jdk`

---

## Installation

### Step-by-Step Installation

#### 1. Open Terminal/Command Prompt

- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac/Linux**: Open Terminal application

#### 2. Navigate to Project Directory

```bash
cd PersonalizedLearningRecommender
```

#### 3. Install Python Packages

```bash
pip install -r requirements.txt
```

This will install:
- ✅ PySpark (big data processing)
- ✅ Pandas (data manipulation)
- ✅ Matplotlib (charts)
- ✅ Seaborn (statistical visualizations)
- ✅ Plotly (interactive charts)
- ✅ Streamlit (web dashboard)
- ✅ OpenPyXL (Excel support)

**Installation time**: 2-5 minutes depending on internet speed

#### 4. Verify Installation

```bash
python -c "import pyspark; print('PySpark installed successfully!')"
```

If you see "PySpark installed successfully!", you're ready to go! ✅

---

## Running the Project

### 🚀 Quick Start (Recommended for First Time)

Run the complete pipeline with one command:

```bash
python run_pipeline.py
```

**What happens:**
1. Generates 100 sample students with performance data
2. Processes data using PySpark
3. Creates personalized recommendations
4. Generates 5 visualizations
5. Asks if you want to launch the dashboard

**Expected output:**
```
================================================================================
🎓 PERSONALIZED LEARNING CONTENT RECOMMENDER - FULL PIPELINE
================================================================================

⏰ Started at: 2025-11-06 14:30:15

================================================================================
STEP 1/4: Generating Sample Dataset
================================================================================
✅ Sample data generated successfully!
   Total records: 510
   ...

[Process continues through all 4 steps]

🎉 All tasks completed successfully!
```

### 📝 Step-by-Step Execution

If you prefer to run each step individually:

#### Step 1: Generate Data
```bash
python generate_sample_data.py
```
**Output**: Creates `data/student_learning_data.xlsx`

**What to check:**
- ✅ File created in `data/` folder
- ✅ Console shows "Sample dataset generated successfully!"

#### Step 2: Run Recommendations
```bash
python recommendation_engine.py
```
**Output**: Creates `output/personalized_learning_recommendations.xlsx`

**What to check:**
- ✅ File created in `output/` folder
- ✅ Console shows "Recommendation system execution completed successfully!"

#### Step 3: Create Visualizations
```bash
python visualize_results.py
```
**Output**: Creates 5 files in `visualizations/` folder

**What to check:**
- ✅ 4 PNG images created
- ✅ 1 HTML file created
- ✅ Console shows "All visualizations generated successfully!"

#### Step 4: Launch Dashboard
```bash
streamlit run app.py
```
**Output**: Opens browser at http://localhost:8501

**What to check:**
- ✅ Browser opens automatically
- ✅ Dashboard loads without errors
- ✅ Data displays correctly

---

## Understanding the Output

### 📊 Excel Report (Main Output)

**Location**: `output/personalized_learning_recommendations.xlsx`

**Contents**: 5 sheets

#### Sheet 1: Recommendations (Summary)
One row per student with their personalized recommendation.

**Columns:**
- `student_id`: Unique identifier (e.g., STU0001)
- `name`: Student name
- `interest_area`: Area of interest (e.g., data science)
- `avg_score`: Average score across all subjects
- `performance_level`: Classification (Excellent/Good/Average/Needs Improvement)
- `preferred_format`: Preferred learning format (video/pdf/article)
- `suggested_format`: Platform suggestions for preferred format
- `recommended_content`: Personalized learning resources

**Example row:**
```
STU0001 | Emma Johnson | data science | 85.5 | Good - Intermediate Materials | 
video | YouTube Playlists + Udemy Courses | Python Data Science Video Course + 
Pandas/NumPy eBooks
```

#### Sheet 2: Detailed Data
All subject records for all students (500+ rows).

**Use case**: See individual subject performance

#### Sheet 3: Subject Analysis
Average scores by subject with record counts.

**Use case**: Identify which subjects are easiest/hardest

#### Sheet 4: Interest Analysis
Average scores by interest area with student counts.

**Use case**: Understand which interests correlate with better performance

#### Sheet 5: Format Distribution
Count of students preferring each format.

**Use case**: Plan content creation priorities

### 🖼️ Visualizations

**Location**: `visualizations/` folder

#### 1. avg_score_by_interest.png
**Bar chart** showing average score for each interest area.

**How to read:**
- Taller bars = higher average scores
- Colors indicate score magnitude (darker = higher)
- Numbers on bars show exact averages

**Insights:**
- Which interest areas have best/worst performance
- Target areas needing more support

#### 2. format_distribution.png
**Pie chart** showing distribution of learning format preferences.

**How to read:**
- Larger slices = more popular formats
- Percentages show exact distribution
- Legend shows counts

**Insights:**
- Most/least popular learning formats
- Content creation priorities

#### 3. score_distribution.png
**Histogram** showing distribution of all scores.

**How to read:**
- X-axis: Score ranges
- Y-axis: Number of students
- Colors indicate performance levels:
  - 🟢 Green: Excellent (90-100)
  - 🟡 Yellow-green: Good (75-89)
  - 🟡 Yellow: Average (60-74)
  - 🔴 Red: Needs improvement (<60)

**Insights:**
- Overall performance distribution
- Mean, median, standard deviation
- Identify if scores are normally distributed

#### 4. subject_performance.png
**Horizontal bar chart** ranking subjects by average performance.

**How to read:**
- Longer bars = higher average scores
- Color gradient from red (low) to green (high)
- Subjects ordered from lowest to highest

**Insights:**
- Which subjects are most challenging
- Where students need more help

#### 5. interactive_dashboard.html
**Interactive Plotly dashboard** with 4 panels.

**How to use:**
- Open in any web browser
- Hover over charts for details
- Click and drag to zoom
- Double-click to reset view

**Panels:**
- Top-left: Interest area performance
- Top-right: Format distribution
- Bottom-left: Score histogram
- Bottom-right: Top 10 subjects

---

## Customization Guide

### Change Number of Students

**File**: `generate_sample_data.py` or `run_pipeline.py`

**Line to modify:**
```python
generate_sample_dataset(num_students=200)  # Change 100 to any number
```

**Effect**: Creates more/fewer student records

### Add New Interest Area

**File**: `recommendation_engine.py`

**Section**: `build_recommendations()` method

**Add this:**
```python
.when(col('interest_area') == 'your_new_interest',
      'Your Custom Recommendation Content')
```

**Example:**
```python
.when(col('interest_area') == 'game development',
      'Unity Game Development Course + C# Programming Guide')
```

### Modify Performance Thresholds

**File**: `recommendation_engine.py`

**Find this section:**
```python
.when(col('score') >= 90, 'Excellent - Advanced Materials')
.when(col('score') >= 75, 'Good - Intermediate Materials')
```

**Change the numbers (90, 75, 60) to your preferred thresholds**

### Add New Subjects

**File**: `generate_sample_data.py`

**Find the subjects list:**
```python
subjects = ['Mathematics', 'Physics', 'Chemistry', ...]
```

**Add your subjects:**
```python
subjects = ['Mathematics', 'Physics', 'Your New Subject', ...]
```

### Customize Dashboard Colors

**File**: `app.py`

**Find the CSS section:**
```python
st.markdown("""
    <style>
    .main-header {
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        # Change these color codes
    }
    </style>
""", unsafe_allow_html=True)
```

---

## Troubleshooting

### Problem 1: "Java not found" Error

**Symptoms:**
```
Exception: Java gateway process exited before sending its port number
```

**Solution:**
1. Install Java 8 or 11
2. Set JAVA_HOME environment variable

**Windows:**
```cmd
setx JAVA_HOME "C:\Program Files\Java\jdk-11.0.x"
```

**Mac/Linux:**
```bash
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk
```

3. Restart terminal and try again

### Problem 2: "Module not found" Error

**Symptoms:**
```
ModuleNotFoundError: No module named 'pyspark'
```

**Solution:**
```bash
pip install pyspark
# or install all dependencies
pip install -r requirements.txt
```

### Problem 3: Excel File Won't Open

**Symptoms:**
- File created but can't open in Excel
- "File is corrupted" error

**Solution:**
```bash
pip install --upgrade openpyxl
python recommendation_engine.py  # Re-run to regenerate
```

### Problem 4: Streamlit Port Already in Use

**Symptoms:**
```
OSError: [Errno 48] Address already in use
```

**Solution:**
Use a different port:
```bash
streamlit run app.py --server.port 8502
```

### Problem 5: Slow Performance

**Symptoms:**
- Takes more than 2 minutes to complete
- High memory usage

**Solutions:**

**Reduce data size:**
```python
generate_sample_dataset(num_students=50)  # Instead of 100
```

**Increase Spark memory:**

**File**: `recommendation_engine.py`
```python
.config("spark.driver.memory", "8g")  # Increase from 4g
```

**Close other applications** to free up RAM

### Problem 6: Charts Not Displaying

**Symptoms:**
- PNG files created but appear blank
- Dashboard shows empty charts

**Solution:**
```bash
pip install --upgrade matplotlib seaborn plotly
python visualize_results.py  # Re-run visualizations
```

---

## Advanced Usage

### Using Real Data

Replace the sample dataset with your own:

1. **Prepare your Excel file** with these columns:
   - student_id
   - name
   - subject
   - score (0-100)
   - interest_area
   - preferred_format

2. **Place it in the `data/` folder**

3. **Update the file path** in `recommendation_engine.py`:
```python
recommender.load_data('data/your_file.xlsx')
```

4. **Run normally**

### Batch Processing Multiple Files

Create a script to process multiple datasets:

```python
datasets = ['data/class_A.xlsx', 'data/class_B.xlsx']

for dataset in datasets:
    recommender = LearningRecommender()
    recommender.load_data(dataset)
    recommender.clean_data()
    recommender.analyze_data()
    recommender.build_recommendations()
    
    output_name = dataset.replace('.xlsx', '_recommendations.xlsx')
    recommender.export_results(output_name)
    recommender.stop()
```

### Scheduling Automated Runs

**Windows Task Scheduler:**
1. Open Task Scheduler
2. Create Basic Task
3. Set trigger (daily, weekly, etc.)
4. Action: Start a program
5. Program: `python.exe`
6. Arguments: `C:\path\to\run_pipeline.py`

**Linux/Mac Cron:**
```bash
crontab -e
# Add line (runs daily at 2 AM):
0 2 * * * cd /path/to/project && python run_pipeline.py
```

### Exporting to Database

Add database export to `recommendation_engine.py`:

```python
import sqlite3

def export_to_database(self, db_path='recommendations.db'):
    conn = sqlite3.connect(db_path)
    
    # Convert to Pandas and export
    pandas_df = self.recommendations_df.toPandas()
    pandas_df.to_sql('recommendations', conn, if_exists='replace')
    
    conn.close()
```

### Creating API Endpoint

Use Flask to create a REST API:

```python
from flask import Flask, jsonify
import pandas as pd

app = Flask(__name__)

@app.route('/recommendations/<student_id>')
def get_recommendation(student_id):
    df = pd.read_excel('output/personalized_learning_recommendations.xlsx')
    student = df[df['student_id'] == student_id]
    return jsonify(student.to_dict('records'))

if __name__ == '__main__':
    app.run(debug=True)
```

### Performance Tuning

For large datasets (10,000+ students):

```python
# In recommendation_engine.py
self.spark = SparkSession.builder \
    .appName("PersonalizedLearningRecommender") \
    .config("spark.driver.memory", "8g") \
    .config("spark.executor.memory", "4g") \
    .config("spark.sql.shuffle.partitions", "200") \
    .config("spark.default.parallelism", "100") \
    .getOrCreate()
```

---

## Best Practices

### 1. Always Use Version Control
```bash
git init
git add .
git commit -m "Initial commit"
```

### 2. Create Virtual Environment
```bash
python -m venv venv
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate
```

### 3. Document Your Changes
Update `README.md` when you customize the project

### 4. Test with Small Data First
Before processing large datasets, test with 10-20 students

### 5. Backup Your Data
Keep copies of important datasets before processing

---

## Next Steps

### Beginner Level
1. ✅ Run the pipeline successfully
2. ✅ Explore the Excel output
3. ✅ View all visualizations
4. ✅ Navigate the dashboard

### Intermediate Level
1. ✅ Modify number of students
2. ✅ Add new interest areas
3. ✅ Customize recommendation rules
4. ✅ Change performance thresholds

### Advanced Level
1. ✅ Use your own dataset
2. ✅ Add database export
3. ✅ Create REST API
4. ✅ Deploy to cloud (Streamlit Cloud, Heroku)

---

## Getting Help

### Resources
- 📖 **README.md** - Comprehensive documentation
- 🚀 **QUICKSTART.md** - Quick reference guide
- 📊 **PROJECT_SUMMARY.md** - Technical overview
- 💬 **Code Comments** - Every file is well-commented

### Common Questions

**Q: How long does it take to run?**  
A: 1-2 minutes for 100 students on a modern computer.

**Q: Can I use this for real students?**  
A: Yes! Just replace the sample data with real data following the same format.

**Q: Do I need internet connection?**  
A: Only for initial package installation. After that, it runs offline.

**Q: Can I share the output?**  
A: Yes! Excel files and visualizations are ready for presentation.

**Q: Is this production-ready?**  
A: It's a great starting point. For production, add authentication, database integration, and error logging.

---

## Conclusion

You now have everything you need to:
- ✅ Run the complete recommendation system
- ✅ Understand all outputs
- ✅ Customize for your needs
- ✅ Troubleshoot common issues
- ✅ Extend functionality

**Happy Learning! 🎓✨**

---

**Document Version**: 1.0  
**Last Updated**: November 6, 2025
