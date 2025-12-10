"""
Run Learning Recommender with Persistent Spark UI
This script processes data and keeps the Spark UI running to view the jobs.
"""

from pyspark.sql import SparkSession
from pyspark.sql.functions import col, lower, trim, avg, count, when
import time

print("=" * 80)
print("Personalized Learning Recommender - With Spark UI")
print("=" * 80)
print("🚀 Initializing PySpark session...")
print("⚡ Spark UI will be available at: http://localhost:4040")
print("=" * 80)

# Initialize Spark session
spark = SparkSession.builder \
    .appName("PersonalizedLearningRecommender") \
    .config("spark.ui.port", "4040") \
    .config("spark.driver.host", "localhost") \
    .getOrCreate()

spark.sparkContext.setLogLevel("WARN")

print("✅ Spark session initialized!")
print("📊 Spark UI: http://localhost:4040")
print("🌐 Public URL: https://dwain-eaved-practisedly.ngrok-free.dev")
print("=" * 80)

# Load and process data
print("\n📂 Loading data from: data/large_student_data.csv")
df = spark.read.csv('data/large_student_data.csv', header=True, inferSchema=True)
print(f"✅ Loaded {df.count()} records")

# Clean data
print("\n🧹 Cleaning data...")
df_clean = df.filter(col("score").isNotNull()) \
    .withColumn("name", trim(col("name"))) \
    .withColumn("interest_area", lower(trim(col("interest_area")))) \
    .withColumn("preferred_format", lower(trim(col("preferred_format"))))

clean_count = df_clean.count()
print(f"✅ Cleaned data: {clean_count} records")

# Analyze by interest area
print("\n📊 Analyzing by interest area...")
interest_analysis = df_clean.groupBy("interest_area") \
    .agg(
        avg("score").alias("avg_score"),
        count("*").alias("total_students")
    ) \
    .orderBy(col("avg_score").desc())

interest_analysis.show(10, truncate=False)

# Analyze by subject
print("\n📊 Analyzing by subject...")
subject_analysis = df_clean.groupBy("subject") \
    .agg(
        avg("score").alias("avg_score"),
        count("*").alias("total_records")
    ) \
    .orderBy(col("avg_score").desc())

subject_analysis.show(10, truncate=False)

# Format distribution
print("\n📊 Format preferences...")
format_dist = df_clean.groupBy("preferred_format").count().orderBy(col("count").desc())
format_dist.show()

# Generate recommendations
print("\n🎯 Generating recommendations...")
recommendations = df_clean.withColumn(
    "performance_level",
    when(col("score") >= 90, "Excellent - Advanced Materials")
    .when(col("score") >= 80, "Good - Intermediate Materials")
    .when(col("score") >= 70, "Average - Foundational Materials")
    .otherwise("Needs Improvement - Beginner Materials")
).withColumn(
    "recommended_content",
    when(col("interest_area") == "machine learning", "Machine Learning Specialization (Coursera) + ML Algorithm eBook")
    .when(col("interest_area") == "web development", "Full Stack Web Development Bootcamp + React/Node.js Tutorials")
    .when(col("interest_area") == "artificial intelligence", "Deep Learning Specialization + AI Research Papers")
    .otherwise("General Study Resources + Interactive Learning Modules")
)

rec_count = recommendations.count()
print(f"✅ Generated {rec_count} recommendations")

print("\n📊 Sample recommendations:")
recommendations.select("student_id", "name", "interest_area", "score", "performance_level", "recommended_content") \
    .show(10, truncate=False)

# Save results
print("\n💾 Saving results...")
recommendations.coalesce(1).write.mode("overwrite").option("header", True).csv("output/spark_recommendations")
print("✅ Results saved to: output/spark_recommendations/")

print("\n" + "=" * 80)
print("✅ Processing Complete!")
print("📊 Spark UI: http://localhost:4040")
print("🌐 Public: https://dwain-eaved-practisedly.ngrok-free.dev")
print("🔥 Keeping Spark UI running... Press Ctrl+C to stop")
print("=" * 80)

try:
    # Keep the session alive
    while True:
        time.sleep(30)
        # Heartbeat - show session is still active
        print(f"⚡ Spark UI active | Jobs completed: {spark.sparkContext._jsc.sc().statusTracker().getJobIdsForGroup(None).length}")
except KeyboardInterrupt:
    print("\n\n🛑 Shutting down...")
    spark.stop()
    print("✅ Stopped successfully!")
