from pyspark.sql import SparkSession
from pyspark.sql.functions import col, avg, count, when
import time
import os

# Disable excessive warnings
os.environ['PYSPARK_PYTHON'] = 'python'
os.environ['PYSPARK_DRIVER_PYTHON'] = 'python'

print("=" * 80)
print("Starting Spark Session with Job Execution")
print("=" * 80)

# Create Spark session
spark = SparkSession.builder \
    .appName("Learning Recommender - Active Processing") \
    .config("spark.ui.port", "4040") \
    .config("spark.driver.host", "localhost") \
    .config("spark.sql.shuffle.partitions", "4") \
    .getOrCreate()

spark.sparkContext.setLogLevel("WARN")

print(f"✅ Spark UI available at: http://localhost:4040")
print("=" * 80)

# Keep running jobs in a loop
while True:
    try:
        print("\n📂 Loading student data...")
        df = spark.read.csv(
            "data/large_student_data.csv",
            header=True,
            inferSchema=True
        )
        print(f"✅ Loaded {df.count()} records")
        
        print("\n🧹 Cleaning data...")
        cleaned_df = df.filter(
            (col("score").isNotNull()) & 
            (col("interest_area").isNotNull()) &
            (col("preferred_format").isNotNull())
        )
        record_count = cleaned_df.count()
        print(f"✅ Cleaned data: {record_count} valid records")
        
        print("\n📊 Performance level analysis...")
        performance_df = cleaned_df.withColumn(
            "performance_level",
            when(col("score") >= 85, "Excellent")
            .when(col("score") >= 70, "Good")
            .when(col("score") >= 50, "Average")
            .otherwise("Needs Improvement")
        )
        
        performance_stats = performance_df.groupBy("performance_level").count()
        print("Performance distribution:")
        performance_stats.show()
        
        print("\n📈 Interest area analysis...")
        interest_analysis = performance_df.groupBy("interest_area") \
            .agg(
                avg("score").alias("avg_score"),
                count("*").alias("total_students")
            ) \
            .orderBy(col("avg_score").desc())
        
        print("Top 10 interest areas by average score:")
        interest_analysis.show(10)
        
        print("\n📚 Subject performance analysis...")
        subject_analysis = performance_df.groupBy("subject") \
            .agg(
                avg("score").alias("avg_score"),
                count("*").alias("total_students")
            ) \
            .orderBy(col("avg_score").desc())
        
        print("Top 10 subjects by average score:")
        subject_analysis.show(10)
        
        print("\n🎯 Format preference analysis...")
        format_analysis = performance_df.groupBy("preferred_format") \
            .agg(
                avg("score").alias("avg_score"),
                count("*").alias("total_students")
            ) \
            .orderBy(col("total_students").desc())
        
        print("Format preferences:")
        format_analysis.show()
        
        print("\n🔄 Cross-analysis: Performance × Interest × Format...")
        cross_analysis = performance_df.groupBy(
            "performance_level", 
            "interest_area", 
            "preferred_format"
        ).agg(
            avg("score").alias("avg_score"),
            count("*").alias("count")
        ).orderBy(col("count").desc())
        
        print("Top 15 combinations:")
        cross_analysis.show(15)
        
        print("\n✅ Job cycle completed!")
        print("🔄 Waiting 30 seconds before next cycle...")
        print("📊 Spark UI: http://localhost:4040")
        print("=" * 80)
        
        time.sleep(30)
        
    except KeyboardInterrupt:
        print("\n\n⏹️  Stopping Spark session...")
        break
    except Exception as e:
        print(f"\n❌ Error: {str(e)}")
        print("Retrying in 30 seconds...")
        time.sleep(30)

spark.stop()
print("✅ Spark session stopped")
