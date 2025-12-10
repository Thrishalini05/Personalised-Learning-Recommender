"""
Convert CSV to Excel (XLSX) format
"""

import pandas as pd
import os

# Get the directory of this script
script_dir = os.path.dirname(os.path.abspath(__file__))

# Read CSV file
csv_file = os.path.join(script_dir, 'data', 'large_student_data.csv')
excel_file = os.path.join(script_dir, 'data', 'large_student_data.xlsx')

print(f"📂 Reading CSV file: {csv_file}")
df = pd.read_csv(csv_file)

print(f"📊 Records found: {len(df)}")
print(f"👥 Students: {df['student_id'].nunique()}")

# Convert to Excel
print(f"💾 Converting to Excel: {excel_file}")
df.to_excel(excel_file, index=False, sheet_name='Student Data')

print(f"✅ Successfully converted to Excel!")
print(f"📁 File saved: {excel_file}")
