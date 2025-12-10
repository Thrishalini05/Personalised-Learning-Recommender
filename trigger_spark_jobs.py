"""
Trigger Jobs in Running Spark Session
This connects to the existing Spark session and runs data processing jobs
"""

from pyspark.sql import SparkSession
from pyspark.sql.functions import col, lower, trim, avg, count, when

"""
Functions to run processing jobs. Exposes `run_jobs(spark)` so the
jobs can be executed inside an existing Spark session (so the UI shows them).
If run as a script, it will create its own Spark session.
"""

def run_jobs(spark: SparkSession):
    """Run the data processing and recommendation jobs using the provided Spark session."""
    print("=" * 80)
    print("Running data processing jobs in provided Spark session...")
    print("=" * 80)

    # Load data
    print("\n📂 Loading data...")
    df = spark.read.csv('data/large_student_data.csv', header=True, inferSchema=True)
    print(f"✅ Loaded {df.count()} records")

    # Clean data
    print("\n🧹 Cleaning data...")
    df_clean = df.filter(col("score").isNotNull()) \
        .withColumn("interest_area", lower(trim(col("interest_area")))) \
        .withColumn("preferred_format", lower(trim(col("preferred_format"))))
    clean_count = df_clean.count()
    print(f"✅ Cleaned: {clean_count} records")

    # Analyze by interest area
    print("\n📊 Analyzing interest areas...")
    interest_analysis = df_clean.groupBy("interest_area") \
        .agg(avg("score").alias("avg_score"), count("*").alias("total")) \
        .orderBy(col("avg_score").desc())
    print("Top 5 interest areas:")
    interest_analysis.show(5)

    # Analyze by subject
    print("\n📊 Analyzing subjects...")
    subject_analysis = df_clean.groupBy("subject") \
        .agg(avg("score").alias("avg_score"), count("*").alias("total")) \
        .orderBy(col("avg_score").desc())
    print("Top 5 subjects:")
    subject_analysis.show(5)

    # Format distribution
    print("\n📊 Format distribution...")
    format_dist = df_clean.groupBy("preferred_format").count().orderBy(col("count").desc())
    format_dist.show()

    # Generate recommendations
    print("\n🎯 Generating recommendations...")
    recommendations = df_clean.withColumn(
        "performance_level",
        when(col("score") >= 90, "Excellent")
        .when(col("score") >= 80, "Good")
        .when(col("score") >= 70, "Average")
        .otherwise("Needs Improvement")
    )

    rec_count = recommendations.count()
    print(f"✅ Generated {rec_count} recommendations")
    recommendations.show(5)

    print("\n" + "=" * 80)
    print("✅ All jobs completed!")
    print("📊 Check Spark UI at http://localhost:4040 to see jobs, stages, and tasks")
    print("=" * 80)


if __name__ == '__main__':
    print("=" * 80)
    print("Connecting to Spark (standalone run)...")
    print("=" * 80)

    # Create a Spark session when running as a script
    spark = SparkSession.builder \
        .appName("PersonalizedLearningRecommender") \
        .config("spark.ui.port", "4040") \
        .getOrCreate()

    print("✅ Connected to Spark session!")
    print("📊 Spark UI: http://localhost:4040")

    run_jobs(spark)
