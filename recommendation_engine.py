"""
🎓 Personalized Learning Content Recommender
Main recommendation engine using PySpark for big data processing
"""

from pyspark.sql import SparkSession
from pyspark.sql.functions import (
    col, lower, trim, regexp_replace, when, avg, count, round as spark_round
)
from pyspark.sql.types import IntegerType
import pandas as pd
import os
from datetime import datetime


class LearningRecommender:
    """
    A PySpark-based recommendation system for personalized learning content
    """
    
    def __init__(self, app_name="PersonalizedLearningRecommender"):
        """Initialize Spark session"""
        print("🚀 Initializing PySpark session...")
        self.spark = SparkSession.builder \
            .appName(app_name) \
            .config("spark.driver.memory", "4g") \
            .getOrCreate()
        
        # Set log level to reduce noise
        self.spark.sparkContext.setLogLevel("ERROR")
        print("✅ Spark session initialized successfully!\n")
        
        # Initialize data containers
        self.df = None
        self.cleaned_df = None
        self.recommendations_df = None
        
    def load_data(self, file_path):
        """
        Load data from Excel/CSV file into Spark DataFrame
        
        Args:
            file_path: Path to the Excel or CSV file
        """
        print(f"📂 Loading data from: {file_path}")
        
        # Convert Excel to CSV if needed (Spark doesn't natively support Excel)
        if file_path.endswith('.xlsx') or file_path.endswith('.xls'):
            print("   Converting Excel to CSV for Spark processing...")
            pandas_df = pd.read_excel(file_path)
            csv_path = file_path.replace('.xlsx', '.csv').replace('.xls', '.csv')
            pandas_df.to_csv(csv_path, index=False)
            file_path = csv_path
            print(f"   ✅ Converted to: {csv_path}")
        
        # Load into Spark DataFrame
        self.df = self.spark.read.csv(
            file_path,
            header=True,
            inferSchema=True
        )
        
        print(f"✅ Data loaded successfully!")
        print(f"   Total records: {self.df.count()}")
        print(f"   Columns: {self.df.columns}\n")
        
        # Show sample data
        print("📊 Sample Data:")
        self.df.show(5, truncate=False)
        
        return self.df
    
    def clean_data(self):
        """
        Perform comprehensive data cleaning:
        - Remove duplicates
        - Handle missing values
        - Standardize text fields
        - Convert data types
        """
        print("🧹 Starting data cleaning process...\n")
        
        if self.df is None:
            raise ValueError("No data loaded. Please load data first.")
        
        # Store original count
        original_count = self.df.count()
        print(f"   Original records: {original_count}")
        
        # 1. Remove duplicates
        self.cleaned_df = self.df.dropDuplicates()
        duplicates_removed = original_count - self.cleaned_df.count()
        print(f"   ✓ Removed duplicates: {duplicates_removed}")
        
        # 2. Handle missing values
        # Check missing values
        print("\n   Missing values per column:")
        for column in self.cleaned_df.columns:
            missing_count = self.cleaned_df.filter(col(column).isNull()).count()
            if missing_count > 0:
                print(f"      - {column}: {missing_count}")
        
        # Drop rows with missing scores (critical field)
        before_drop = self.cleaned_df.count()
        self.cleaned_df = self.cleaned_df.filter(col('score').isNotNull())
        rows_dropped = before_drop - self.cleaned_df.count()
        if rows_dropped > 0:
            print(f"   ✓ Dropped rows with missing scores: {rows_dropped}")
        
        # Fill missing text fields with defaults
        self.cleaned_df = self.cleaned_df.fillna({
            'interest_area': 'general studies',
            'preferred_format': 'article'
        })
        
        # 3. Standardize text fields (lowercase, trim, clean)
        self.cleaned_df = self.cleaned_df \
            .withColumn('interest_area', lower(trim(col('interest_area')))) \
            .withColumn('subject', trim(col('subject'))) \
            .withColumn('preferred_format', lower(trim(col('preferred_format')))) \
            .withColumn('name', trim(col('name')))
        
        print(f"   ✓ Standardized text fields (lowercase, trimmed)")
        
        # 4. Convert score to integer
        self.cleaned_df = self.cleaned_df.withColumn(
            'score', 
            col('score').cast(IntegerType())
        )
        print(f"   ✓ Converted score to integer type")
        
        # 5. Remove any invalid scores (negative or > 100)
        before_filter = self.cleaned_df.count()
        self.cleaned_df = self.cleaned_df.filter(
            (col('score') >= 0) & (col('score') <= 100)
        )
        invalid_removed = before_filter - self.cleaned_df.count()
        if invalid_removed > 0:
            print(f"   ✓ Removed invalid scores: {invalid_removed}")
        
        final_count = self.cleaned_df.count()
        print(f"\n✅ Data cleaning completed!")
        print(f"   Final records: {final_count}")
        print(f"   Total records removed: {original_count - final_count}\n")
        
        # Show cleaned sample
        print("📊 Cleaned Data Sample:")
        self.cleaned_df.show(5, truncate=False)
        
        return self.cleaned_df
    
    def analyze_data(self):
        """
        Perform data analysis:
        - Identify strong subjects
        - Group by interest area and format
        - Compute averages
        """
        print("📈 Analyzing student performance data...\n")
        
        if self.cleaned_df is None:
            raise ValueError("No cleaned data available. Please clean data first.")
        
        # 1. Identify strong subjects (score > 75)
        strong_performers = self.cleaned_df.filter(col('score') > 75)
        print(f"   Strong performers (score > 75): {strong_performers.count()}")
        
        # 2. Average performance by subject
        print("\n   📊 Average Score by Subject:")
        subject_avg = self.cleaned_df.groupBy('subject') \
            .agg(
                spark_round(avg('score'), 2).alias('avg_score'),
                count('*').alias('total_records')
            ) \
            .orderBy(col('avg_score').desc())
        
        subject_avg.show(truncate=False)
        
        # 3. Average performance by interest area
        print("   📊 Average Score by Interest Area:")
        interest_avg = self.cleaned_df.groupBy('interest_area') \
            .agg(
                spark_round(avg('score'), 2).alias('avg_score'),
                count('*').alias('total_students')
            ) \
            .orderBy(col('avg_score').desc())
        
        interest_avg.show(truncate=False)
        
        # 4. Preferred format distribution
        print("   📊 Preferred Format Distribution:")
        format_dist = self.cleaned_df.groupBy('preferred_format') \
            .agg(count('*').alias('count')) \
            .orderBy(col('count').desc())
        
        format_dist.show(truncate=False)
        
        print("✅ Analysis completed!\n")
        
        # Store analysis results for visualization
        self.analysis_results = {
            'subject_avg': subject_avg.toPandas(),
            'interest_avg': interest_avg.toPandas(),
            'format_dist': format_dist.toPandas()
        }
        
        return self.analysis_results
    
    def build_recommendations(self):
        """
        Build rule-based recommendation system
        """
        print("🎯 Building personalized recommendations...\n")
        
        if self.cleaned_df is None:
            raise ValueError("No cleaned data available. Please clean data first.")
        
        # Define recommendation rules
        self.recommendations_df = self.cleaned_df.withColumn(
            'recommended_content',
            when(col('interest_area') == 'data science', 
                 'Python Data Science Video Course + Pandas/NumPy eBooks')
            .when(col('interest_area') == 'machine learning',
                  'Machine Learning Specialization (Coursera) + ML Algorithm eBook')
            .when(col('interest_area') == 'web development',
                  'Full Stack Web Development Bootcamp + React/Node.js Tutorials')
            .when(col('interest_area') == 'mobile development',
                  'iOS/Android Development Course + Flutter Documentation')
            .when(col('interest_area') == 'cybersecurity',
                  'Ethical Hacking Course + Network Security PDFs')
            .when(col('interest_area') == 'cloud computing',
                  'AWS/Azure Certification Prep + Cloud Architecture Videos')
            .when(col('interest_area') == 'artificial intelligence',
                  'Deep Learning Specialization + AI Research Papers')
            .when(col('interest_area') == 'data analytics',
                  'Business Analytics Course + Tableau/Power BI Tutorials')
            .otherwise('General Study Resources + Interactive Learning Modules')
        )
        
        # Add performance-based recommendations
        self.recommendations_df = self.recommendations_df.withColumn(
            'performance_level',
            when(col('score') >= 90, 'Excellent - Advanced Materials')
            .when(col('score') >= 75, 'Good - Intermediate Materials')
            .when(col('score') >= 60, 'Average - Foundational Materials')
            .otherwise('Needs Improvement - Beginner Materials')
        )
        
        # Add format-specific suggestion
        self.recommendations_df = self.recommendations_df.withColumn(
            'suggested_format',
            when(col('preferred_format') == 'video', 'YouTube Playlists + Udemy Courses')
            .when(col('preferred_format') == 'pdf', 'eBooks + Research Papers + Study Guides')
            .when(col('preferred_format') == 'article', 'Medium Articles + Blog Posts + Documentation')
            .when(col('preferred_format') == 'interactive', 'Coding Challenges + Interactive Labs')
            .otherwise('Mixed Format Resources')
        )
        
        print("✅ Recommendations generated successfully!\n")
        print("📊 Sample Recommendations:")
        self.recommendations_df.select(
            'student_id', 'name', 'interest_area', 'score', 
            'performance_level', 'recommended_content'
        ).show(10, truncate=False)
        
        return self.recommendations_df
    
    def export_results(self, output_path='output/personalized_learning_recommendations.xlsx'):
        """
        Export recommendations to Excel file
        """
        print(f"💾 Exporting results to: {output_path}\n")
        
        if self.recommendations_df is None:
            raise ValueError("No recommendations available. Please build recommendations first.")
        
        # Convert Spark DataFrame to Pandas for Excel export
        pandas_df = self.recommendations_df.toPandas()
        
        # Create summary DataFrame (one row per student with aggregated info)
        summary_df = pandas_df.groupby(['student_id', 'name', 'interest_area', 'preferred_format']).agg({
            'score': 'mean',
            'recommended_content': 'first',
            'performance_level': 'first',
            'suggested_format': 'first'
        }).reset_index()
        
        summary_df['avg_score'] = summary_df['score'].round(2)
        summary_df = summary_df.drop('score', axis=1)
        
        # Reorder columns
        summary_df = summary_df[[
            'student_id', 'name', 'interest_area', 'avg_score',
            'performance_level', 'preferred_format', 'suggested_format',
            'recommended_content'
        ]]
        
        # Ensure output directory exists
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        
        # Export to Excel with formatting
        with pd.ExcelWriter(output_path, engine='openpyxl') as writer:
            # Write summary recommendations
            summary_df.to_excel(writer, sheet_name='Recommendations', index=False)
            
            # Write detailed data
            pandas_df.to_excel(writer, sheet_name='Detailed Data', index=False)
            
            # Write analysis results if available
            if hasattr(self, 'analysis_results'):
                self.analysis_results['subject_avg'].to_excel(
                    writer, sheet_name='Subject Analysis', index=False
                )
                self.analysis_results['interest_avg'].to_excel(
                    writer, sheet_name='Interest Analysis', index=False
                )
                self.analysis_results['format_dist'].to_excel(
                    writer, sheet_name='Format Distribution', index=False
                )
        
        print(f"✅ Results exported successfully!")
        print(f"   Summary records: {len(summary_df)}")
        print(f"   Detailed records: {len(pandas_df)}")
        print(f"   File location: {output_path}\n")
        
        return summary_df
    
    def stop(self):
        """Stop Spark session"""
        print("🛑 Stopping Spark session...")
        self.spark.stop()
        print("✅ Spark session stopped.\n")


def main():
    """
    Main execution function
    """
    print("\n" + "="*80)
    print("🎓 PERSONALIZED LEARNING CONTENT RECOMMENDER SYSTEM")
    print("="*80 + "\n")
    
    # Initialize recommender
    recommender = LearningRecommender()
    
    try:
        # 1. Load data
        print("STEP 1: LOAD DATA")
        print("-" * 80)
        recommender.load_data('data/student_learning_data.xlsx')
        
        # 2. Clean data
        print("\nSTEP 2: CLEAN DATA")
        print("-" * 80)
        recommender.clean_data()
        
        # 3. Analyze data
        print("\nSTEP 3: ANALYZE DATA")
        print("-" * 80)
        recommender.analyze_data()
        
        # 4. Build recommendations
        print("\nSTEP 4: BUILD RECOMMENDATIONS")
        print("-" * 80)
        recommender.build_recommendations()
        
        # 5. Export results
        print("\nSTEP 5: EXPORT RESULTS")
        print("-" * 80)
        summary = recommender.export_results()
        
        # Print final summary
        print("\n" + "="*80)
        print("📊 FINAL SUMMARY")
        print("="*80)
        print(f"✅ Total students processed: {len(summary)}")
        print(f"✅ Output file: output/personalized_learning_recommendations.xlsx")
        print(f"✅ Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print("\n🎉 Recommendation system execution completed successfully!")
        print("="*80 + "\n")
        
    except Exception as e:
        print(f"\n❌ Error occurred: {str(e)}")
        raise
    
    finally:
        # Clean up
        recommender.stop()


if __name__ == "__main__":
    main()
