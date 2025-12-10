import pandas as pd

# Read the Excel file
df = pd.read_excel('output/large_student_recommendations.xlsx', sheet_name='Recommendations')

print('First 5 students and their recommendations:')
print('='*80)
for idx, row in df.head(5).iterrows():
    print(f"\nStudent {idx+1}:")
    print(f"  Name: {row['name']}")
    print(f"  Recommended Content: {row['recommended_content']}")
    
print('\n' + '='*80)
print(f"\nTotal students: {len(df)}")
print(f"\nUnique recommendations: {df['recommended_content'].nunique()}")
print("\nAll unique recommendations:")
for rec in df['recommended_content'].unique():
    count = len(df[df['recommended_content'] == rec])
    print(f"  - {rec} ({count} students)")
