"""
Process large CSV dataset through recommendation engine
"""

from recommendation_engine import LearningRecommender

print("="*80)
print("Processing Large Dataset")
print("="*80)

# Initialize recommender
recommender = LearningRecommender()

# Process the data
recommender.load_data('data/large_student_data.csv')
recommender.clean_data()
recommender.analyze_data()
recommender.build_recommendations()

# Export results
recommender.export_results('output/large_student_recommendations.xlsx')

print("\n" + "="*80)
print("✅ Large dataset processed successfully!")
print("📁 Output: output/large_student_recommendations.xlsx")
print("="*80)
