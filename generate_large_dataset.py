"""
📊 Large Dataset Generator for Personalized Learning Recommender
Generates a large CSV dataset with student learning data
"""

import pandas as pd
import random
import csv

def generate_large_dataset(num_students=500, output_path='data/large_student_data.csv'):
    """
    Generate a large CSV dataset with student performance and preferences
    
    Args:
        num_students: Number of student records to generate
        output_path: Path where the CSV file will be saved
    """
    
    # Seed for reproducibility
    random.seed(42)
    
    # Define possible values
    subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 
                'Data Science', 'Machine Learning', 'Statistics', 'English', 'History',
                'Geography', 'Economics', 'Business', 'Psychology', 'Sociology']
    
    interest_areas = ['data science', 'machine learning', 'web development', 
                      'mobile development', 'cybersecurity', 'cloud computing',
                      'artificial intelligence', 'data analytics', 'general studies',
                      'software engineering', 'devops', 'blockchain', 'iot',
                      'game development', 'ui/ux design']
    
    preferred_formats = ['video', 'pdf', 'article', 'interactive', 'ebook']
    
    # Indian first names (mix of traditional and modern)
    first_names_male = [
        'Aarav', 'Arjun', 'Aditya', 'Rohan', 'Vivaan', 'Aryan', 'Vihaan', 'Sai',
        'Arnav', 'Ayaan', 'Krishna', 'Ishaan', 'Reyansh', 'Shaurya', 'Atharv',
        'Advait', 'Aadhya', 'Dhruv', 'Kabir', 'Shivansh', 'Vedant', 'Rudra',
        'Harsh', 'Karthik', 'Pranav', 'Varun', 'Rahul', 'Ravi', 'Suresh',
        'Amar', 'Deepak', 'Ganesh', 'Hari', 'Jai', 'Kunal', 'Manish',
        'Nikhil', 'Omkar', 'Pankaj', 'Ramesh', 'Sachin', 'Tanmay', 'Uday'
    ]
    
    first_names_female = [
        'Aadhya', 'Ananya', 'Diya', 'Saanvi', 'Pari', 'Aarohi', 'Avni', 'Angel',
        'Anika', 'Myra', 'Sara', 'Aanya', 'Navya', 'Zara', 'Kiara', 'Shanaya',
        'Riya', 'Priya', 'Meera', 'Shreya', 'Kavya', 'Diya', 'Ishita', 'Aditi',
        'Anjali', 'Divya', 'Lakshmi', 'Pooja', 'Nisha', 'Sneha', 'Swati',
        'Tanvi', 'Vani', 'Yamini', 'Bhavana', 'Chitra', 'Deepika', 'Gayatri',
        'Harini', 'Jaya', 'Kamala', 'Lata', 'Madhuri', 'Neha', 'Pallavi'
    ]
    
    # Combine male and female names
    first_names = first_names_male + first_names_female
    
    # Indian last names (surnames from various regions)
    last_names = [
        'Sharma', 'Verma', 'Patel', 'Kumar', 'Singh', 'Reddy', 'Gupta', 'Joshi',
        'Iyer', 'Nair', 'Menon', 'Pillai', 'Rao', 'Desai', 'Kulkarni', 'Jain',
        'Agarwal', 'Mehta', 'Shah', 'Gandhi', 'Kapoor', 'Malhotra', 'Khanna',
        'Chopra', 'Bhatia', 'Sethi', 'Arora', 'Bansal', 'Mittal', 'Goyal',
        'Prasad', 'Pandey', 'Mishra', 'Tripathi', 'Dubey', 'Sinha', 'Ghosh',
        'Bose', 'Mukherjee', 'Chatterjee', 'Roy', 'Das', 'Dutta', 'Sen',
        'Naidu', 'Choudhury', 'Rajan', 'Krishnan', 'Subramanian', 'Venkatesh',
        'Balakrishnan', 'Swamy', 'Hegde', 'Shetty', 'Bhat', 'Kamath', 'Pai',
        'Fernandes', 'D\'Souza', 'Pereira', 'Rodrigues', 'Sequeira'
    ]
    
    print("🚀 Generating large CSV dataset...")
    print(f"📊 Target: {num_students} students")
    
    # Generate data
    data = []
    
    for i in range(1, num_students + 1):
        # Student basic info - ensure unique name
        student_id = f"STU{str(i).zfill(4)}"
        
        # Create unique name by combining first and last name with ID suffix if needed
        first_name = random.choice(first_names)
        last_name = random.choice(last_names)
        name = f"{first_name} {last_name}"
        
        # Make sure name is unique by adding student number if duplicate
        if name in [s['name'] for s in data if 'name' in s]:
            name = f"{first_name} {last_name} {i}"
        
        interest_area = random.choice(interest_areas)
        preferred_format = random.choice(preferred_formats)
        
        # Generate multiple subject records per student (3-7 subjects)
        num_subjects = random.randint(3, 7)
        selected_subjects = random.sample(subjects, num_subjects)
        
        for subject in selected_subjects:
            # Generate score with some variation
            # 60% chance of passing grade (50-100), 40% chance of lower grade
            if random.random() < 0.6:
                score = random.randint(50, 100)
            else:
                score = random.randint(20, 90)
            
            # Sometimes add missing scores (10% chance)
            if random.random() < 0.1:
                score = None
            
            data.append({
                'student_id': student_id,
                'name': name,
                'subject': subject,
                'score': score,
                'interest_area': interest_area,
                'preferred_format': preferred_format
            })
        
        # Progress indicator
        if i % 50 == 0:
            print(f"   ✓ Generated {i}/{num_students} students...")
    
    # Create DataFrame
    df = pd.DataFrame(data)
    
    # Shuffle the data
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    
    # Save to CSV
    df.to_csv(output_path, index=False)
    
    print("\n✅ Large CSV dataset generated successfully!")
    print(f"📁 Location: {output_path}")
    print(f"📊 Total records: {len(df)}")
    print(f"👨‍🎓 Unique students: {df['student_id'].nunique()}")
    print(f"📚 Subjects covered: {df['subject'].nunique()}")
    print(f"🎯 Interest areas: {df['interest_area'].nunique()}")
    print(f"📝 Preferred formats: {df['preferred_format'].nunique()}")
    
    # Display statistics
    print(f"\n📈 Dataset Statistics:")
    print(f"   • Average score: {df['score'].mean():.2f}")
    print(f"   • Missing scores: {df['score'].isna().sum()}")
    print(f"   • Total data points: {len(df)}")
    print(f"   • File size: {len(df) * 100 / 1024:.2f} KB (approx)")
    
    # Show preview
    print("\n📋 Dataset Preview:")
    print(df.head(10).to_string(index=False))
    
    print("\n" + "="*80)
    print("🎉 Dataset generation complete! Ready for upload to the frontend.")
    print("="*80)
    
    return df

if __name__ == "__main__":
    # Generate large dataset with 500 students (will create ~2500+ records)
    generate_large_dataset(num_students=500)
