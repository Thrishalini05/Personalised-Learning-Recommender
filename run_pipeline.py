"""
🚀 Master Runner Script
Executes the complete recommendation pipeline
"""

import sys
import os
from datetime import datetime


def print_banner(text):
    """Print formatted banner"""
    print("\n" + "="*80)
    print(text.center(80))
    print("="*80 + "\n")


def run_pipeline():
    """Execute the complete recommendation pipeline"""
    
    print_banner("🎓 PERSONALIZED LEARNING RECOMMENDER - FULL PIPELINE")
    print(f"⏰ Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
    
    # Step 1: Generate Sample Data
    print_banner("STEP 1/4: Generating Sample Dataset")
    try:
        from generate_sample_data import generate_sample_dataset
        generate_sample_dataset(num_students=100, output_path='data/student_learning_data.xlsx')
        print("✅ Sample data generated successfully!\n")
    except Exception as e:
        print(f"❌ Error generating sample data: {str(e)}")
        return False
    
    # Step 2: Run Recommendation Engine
    print_banner("STEP 2/4: Running PySpark Recommendation Engine")
    try:
        from recommendation_engine import main as run_recommender
        run_recommender()
        print("✅ Recommendations generated successfully!\n")
    except Exception as e:
        print(f"❌ Error running recommendation engine: {str(e)}")
        return False
    
    # Step 3: Generate Visualizations
    print_banner("STEP 3/4: Generating Visualizations")
    try:
        from visualize_results import main as run_visualizer
        run_visualizer()
        print("✅ Visualizations created successfully!\n")
    except Exception as e:
        print(f"❌ Error generating visualizations: {str(e)}")
        return False
    
    # Step 4: Launch Dashboard (Optional)
    print_banner("STEP 4/4: Dashboard Options")
    print("📊 All processing complete! You have two options to view results:\n")
    print("1. 📁 Check the output files:")
    print("   - output/personalized_learning_recommendations.xlsx")
    print("   - visualizations/*.png")
    print("   - visualizations/interactive_dashboard.html")
    print("\n2. 🌐 Launch interactive Streamlit dashboard:")
    print("   Run: streamlit run app.py")
    print()
    
    # Summary
    print_banner("📊 PIPELINE EXECUTION SUMMARY")
    print("✅ Sample dataset generated")
    print("✅ Data cleaned and analyzed with PySpark")
    print("✅ Personalized recommendations created")
    print("✅ Visualizations exported")
    print("✅ Excel report saved")
    print(f"\n⏰ Completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("\n🎉 All tasks completed successfully!")
    print("="*80 + "\n")
    
    return True


if __name__ == "__main__":
    try:
        success = run_pipeline()
        if success:
            # Ask if user wants to launch dashboard
            print("\n" + "─"*80)
            response = input("Would you like to launch the Streamlit dashboard now? (y/n): ")
            if response.lower() in ['y', 'yes']:
                print("\n🚀 Launching Streamlit dashboard...")
                print("   Opening browser at http://localhost:8501")
                print("   Press Ctrl+C to stop the server\n")
                os.system("streamlit run app.py")
            else:
                print("\n✅ You can launch it later with: streamlit run app.py")
                print("🎓 Thank you for using the Personalized Learning Recommender!\n")
        else:
            print("\n❌ Pipeline execution failed. Please check the errors above.")
            sys.exit(1)
    except KeyboardInterrupt:
        print("\n\n⚠️  Pipeline interrupted by user.")
        sys.exit(0)
    except Exception as e:
        print(f"\n❌ Unexpected error: {str(e)}")
        sys.exit(1)
