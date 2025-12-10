"""
📊 Sample Dataset Generator for Personalized Learning Recommender
Generates a realistic Excel dataset with student learning data
"""

import pandas as pd
import random
import os

def generate_sample_dataset(num_students=100, output_path='data/student_learning_data.xlsx'):
    """
    Generate a sample dataset with student performance and preferences
    
    Args:
        num_students: Number of student records to generate
        output_path: Path where the Excel file will be saved
    """
    
    # Seed for reproducibility
    random.seed(42)
    
    # Define possible values
    subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 
                'Data Science', 'Machine Learning', 'Statistics', 'English', 'History']
    
    interest_areas = ['data science', 'machine learning', 'web development', 
                      'mobile development', 'cybersecurity', 'cloud computing',
                      'artificial intelligence', 'data analytics', 'general studies']
    
    preferred_formats = ['video', 'pdf', 'article', 'interactive', 'ebook']
    
    first_names = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason',
                   'Isabella', 'William', 'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia',
                   'Lucas', 'Harper', 'Henry', 'Evelyn', 'Alexander', 'Abigail', 'Michael',
                   'Emily', 'Daniel', 'Elizabeth', 'Matthew', 'Sofia', 'Jackson', 'Avery',
                   'David', 'Ella', 'Joseph', 'Scarlett', 'Carter', 'Grace', 'Owen', 'Chloe',
                   'Wyatt', 'Victoria', 'John', 'Riley', 'Jack', 'Aria', 'Luke', 'Lily',
                   'Jayden', 'Aubrey', 'Dylan', 'Zoey', 'Grayson']
    
    last_names = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
                  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
                  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
                  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
                  'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King']
    
    # Generate data
    data = []
    
    for i in range(1, num_students + 1):
        # Generate multiple records per student (different subjects)
        num_subjects = random.randint(3, 6)
        student_name = f"{random.choice(first_names)} {random.choice(last_names)}"
        student_interest = random.choice(interest_areas)
        student_format = random.choice(preferred_formats)
        
        for _ in range(num_subjects):
            subject = random.choice(subjects)
            
            # Scores influenced by interest area (data science students do better in related subjects)
            base_score = random.randint(40, 100)
            
            # Boost scores for related subjects
            if student_interest == 'data science' and subject in ['Data Science', 'Statistics', 'Mathematics']:
                base_score = min(100, base_score + random.randint(10, 20))
            elif student_interest == 'machine learning' and subject in ['Machine Learning', 'Data Science', 'Computer Science']:
                base_score = min(100, base_score + random.randint(10, 20))
            elif student_interest == 'web development' and subject == 'Computer Science':
                base_score = min(100, base_score + random.randint(5, 15))
            
            # Occasionally add some missing values or duplicates for cleaning demonstration
            score_value = base_score if random.random() > 0.05 else None
            
            data.append({
                'student_id': f'STU{i:04d}',
                'name': student_name,
                'subject': subject,
                'score': score_value,
                'interest_area': student_interest,
                'preferred_format': student_format
            })
    
    # Create DataFrame
    df = pd.DataFrame(data)
    
    # Intentionally add some duplicates for cleaning demonstration
    duplicates = df.sample(n=10, random_state=42)
    df = pd.concat([df, duplicates], ignore_index=True)
    
    # Intentionally add some inconsistent text formatting
    df.loc[df.sample(n=20, random_state=42).index, 'interest_area'] = \
        df.loc[df.sample(n=20, random_state=42).index, 'interest_area'].str.upper()
    
    # Save to Excel
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    df.to_excel(output_path, index=False, engine='openpyxl')
    
    print(f"✅ Sample dataset generated successfully!")
    print(f"📁 Location: {output_path}")
    print(f"📊 Total records: {len(df)}")
    print(f"👨‍🎓 Unique students: {df['student_id'].nunique()}")
    print(f"\n📋 Dataset Preview:")
    print(df.head(10))
    print(f"\n📈 Dataset Info:")
    print(df.info())
    
    return df


if __name__ == "__main__":
    # Generate the sample dataset
    generate_sample_dataset(num_students=100, output_path='data/student_learning_data.xlsx')
