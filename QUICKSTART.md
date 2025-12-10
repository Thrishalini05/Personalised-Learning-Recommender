# 🚀 Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:

- [ ] **Python 3.8 or higher** installed
  ```bash
  python --version
  ```

- [ ] **Java 8 or 11** installed (required for PySpark)
  ```bash
  java -version
  ```

- [ ] **pip** package manager
  ```bash
  pip --version
  ```

---

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd PersonalizedLearningRecommender
```

### 2. Install Required Packages
```bash
pip install -r requirements.txt
```

**Expected packages:**
- pyspark
- pandas
- openpyxl
- matplotlib
- seaborn
- plotly
- streamlit
- numpy

---

## Running the Project

### 🎯 Option 1: Run Complete Pipeline (Recommended)

Execute all steps automatically:

```bash
python run_pipeline.py
```

This will:
1. ✅ Generate sample dataset (100 students)
2. ✅ Run PySpark recommendation engine
3. ✅ Create visualizations
4. ✅ Offer to launch Streamlit dashboard

**Total time:** ~2-3 minutes

---

### 🎯 Option 2: Run Steps Individually

#### Step 1: Generate Sample Data
```bash
python generate_sample_data.py
```
**Output:** `data/student_learning_data.xlsx`

#### Step 2: Run Recommendation Engine
```bash
python recommendation_engine.py
```
**Output:** `output/personalized_learning_recommendations.xlsx`

#### Step 3: Create Visualizations
```bash
python visualize_results.py
```
**Output:** Charts in `visualizations/` folder

#### Step 4: Launch Dashboard (Optional)
```bash
streamlit run app.py
```
**Opens:** Browser at `http://localhost:8501`

---

## 📂 Expected Output Files

After successful execution, you'll have:

```
PersonalizedLearningRecommender/
├── data/
│   ├── student_learning_data.xlsx      # Input dataset
│   └── student_learning_data.csv       # CSV conversion
│
├── output/
│   └── personalized_learning_recommendations.xlsx  # Main output
│
└── visualizations/
    ├── avg_score_by_interest.png
    ├── format_distribution.png
    ├── score_distribution.png
    ├── subject_performance.png
    └── interactive_dashboard.html
```

---

## 🎨 Viewing Results

### 1. Excel Report
Open `output/personalized_learning_recommendations.xlsx`

**Sheets:**
- Recommendations (summary)
- Detailed Data
- Subject Analysis
- Interest Analysis
- Format Distribution

### 2. Static Visualizations
Open PNG files in `visualizations/` folder

### 3. Interactive Dashboard
- **HTML:** Open `visualizations/interactive_dashboard.html` in browser
- **Streamlit:** Run `streamlit run app.py`

---

## ⚙️ Configuration

### Change Number of Students

Edit `run_pipeline.py` or `generate_sample_data.py`:

```python
generate_sample_dataset(num_students=200)  # Default: 100
```

### Customize Recommendations

Edit `recommendation_engine.py` in the `build_recommendations()` method.

### Modify Visualizations

Edit `visualize_results.py` to add/remove charts.

---

## 🐛 Common Issues

### Issue 1: "Java not found"
**Solution:**
```bash
# Windows
setx JAVA_HOME "C:\Program Files\Java\jdk-11"

# Mac/Linux
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk
```

### Issue 2: "ModuleNotFoundError: No module named 'pyspark'"
**Solution:**
```bash
pip install pyspark
```

### Issue 3: Streamlit port already in use
**Solution:**
```bash
streamlit run app.py --server.port 8502
```

### Issue 4: Excel file not opening
**Solution:**
```bash
pip install --upgrade openpyxl
```

---

## 💡 Tips

1. **First run takes longer** - PySpark initializes Java Virtual Machine
2. **Use virtual environment** - Keeps dependencies isolated
3. **Check Java version** - PySpark works best with Java 8 or 11
4. **Large datasets** - Increase Spark memory in `recommendation_engine.py`:
   ```python
   .config("spark.driver.memory", "8g")  # Default: 4g
   ```

---

## ✅ Success Checklist

After running, verify:

- [ ] `data/student_learning_data.xlsx` exists
- [ ] `output/personalized_learning_recommendations.xlsx` exists
- [ ] 4 PNG files in `visualizations/`
- [ ] `interactive_dashboard.html` in `visualizations/`
- [ ] Streamlit dashboard opens without errors

---

## 🎓 Next Steps

1. **Explore the code** - Each file has detailed comments
2. **Modify recommendations** - Customize rules for your use case
3. **Add more data** - Test with larger datasets
4. **Customize dashboard** - Add new visualizations
5. **Share insights** - Export filtered data from dashboard

---

## 📞 Need Help?

- Check `README.md` for detailed documentation
- Review code comments for implementation details
- Verify all prerequisites are installed

---

**Happy Learning! 🎉**
