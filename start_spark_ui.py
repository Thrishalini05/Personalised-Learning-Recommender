"""
Keep Spark UI Running for Monitoring
This script starts a Spark session and keeps it alive so the UI remains accessible.
"""

from pyspark.sql import SparkSession
import time
import sys
import threading

print("=" * 80)
print("Starting Spark UI Server")
print("=" * 80)
print("🚀 Initializing PySpark session...")
print("⚡ Spark UI will be available at: http://localhost:4040")
print("🌐 Ngrok tunnel will expose it publicly")
print("=" * 80)

# Initialize Spark session
spark = SparkSession.builder \
    .appName("PersonalizedLearningRecommender") \
    .config("spark.ui.port", "4040") \
    .config("spark.driver.host", "localhost") \
    .getOrCreate()

# Set log level to reduce noise
spark.sparkContext.setLogLevel("WARN")

print("✅ Spark session initialized successfully!")
print("📊 Spark UI is now running at: http://localhost:4040")
if '--run-jobs' in sys.argv:
    try:
        print("➡️  '--run-jobs' detected: running processing jobs in this session...")
        # Import here to avoid heavy import when not needed
        import trigger_spark_jobs

        # Run jobs in a background thread so the main loop keeps the UI alive
        t = threading.Thread(target=trigger_spark_jobs.run_jobs, args=(spark,), daemon=True)
        t.start()
    except Exception as e:
        print(f"⚠️ Failed to start jobs: {e}")
print("🔥 Press Ctrl+C to stop the Spark UI server")
print("=" * 80)

try:
    # Keep the session alive
    while True:
        time.sleep(10)
        # Optional: print a heartbeat every 60 seconds
except KeyboardInterrupt:
    print("\n\n🛑 Shutting down Spark UI server...")
    spark.stop()
    print("✅ Spark session stopped successfully!")
