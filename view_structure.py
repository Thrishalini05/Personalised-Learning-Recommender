"""
📁 Project Structure Viewer
Displays the complete folder and file organization
"""

import os
from pathlib import Path


def print_tree(directory, prefix="", is_last=True, max_depth=None, current_depth=0):
    """
    Print directory tree structure
    
    Args:
        directory: Path to directory
        prefix: Prefix for tree branches
        is_last: Whether this is the last item in current level
        max_depth: Maximum depth to traverse
        current_depth: Current recursion depth
    """
    if max_depth is not None and current_depth >= max_depth:
        return
    
    directory = Path(directory)
    
    # Get all items and sort (directories first, then files)
    try:
        items = sorted(directory.iterdir(), key=lambda x: (x.is_file(), x.name.lower()))
    except PermissionError:
        return
    
    # Filter out common ignored patterns
    ignore_patterns = {
        '__pycache__', '.git', '.vscode', '.idea', 
        'metastore_db', 'spark-warehouse', '.streamlit'
    }
    items = [item for item in items if item.name not in ignore_patterns]
    
    for i, item in enumerate(items):
        is_last_item = i == len(items) - 1
        
        # Determine tree characters
        if is_last_item:
            current_prefix = "└── "
            next_prefix = "    "
        else:
            current_prefix = "├── "
            next_prefix = "│   "
        
        # Get file size or directory indicator
        if item.is_file():
            size = item.stat().st_size
            if size < 1024:
                size_str = f"{size} B"
            elif size < 1024 * 1024:
                size_str = f"{size / 1024:.1f} KB"
            else:
                size_str = f"{size / (1024 * 1024):.1f} MB"
            
            # Add icon based on file type
            ext = item.suffix
            if ext == '.py':
                icon = '🐍'
            elif ext == '.md':
                icon = '📝'
            elif ext in ['.xlsx', '.xls']:
                icon = '📊'
            elif ext == '.csv':
                icon = '📄'
            elif ext in ['.png', '.jpg', '.jpeg']:
                icon = '🖼️'
            elif ext == '.html':
                icon = '🌐'
            elif ext == '.txt':
                icon = '📋'
            else:
                icon = '📄'
            
            print(f"{prefix}{current_prefix}{icon} {item.name} ({size_str})")
        else:
            print(f"{prefix}{current_prefix}📁 {item.name}/")
            # Recursively print subdirectory
            print_tree(
                item, 
                prefix + next_prefix, 
                is_last_item,
                max_depth,
                current_depth + 1
            )


def display_project_structure():
    """Display the complete project structure"""
    
    print("\n" + "="*80)
    print("📁 PERSONALIZED LEARNING RECOMMENDER - PROJECT STRUCTURE")
    print("="*80 + "\n")
    
    project_root = Path(__file__).parent
    print(f"📍 Root Directory: {project_root}\n")
    print(f"📦 {project_root.name}/")
    
    print_tree(project_root, max_depth=3)
    
    print("\n" + "="*80)
    print("📊 PROJECT STATISTICS")
    print("="*80)
    
    # Count files by type
    py_files = list(project_root.rglob('*.py'))
    md_files = list(project_root.rglob('*.md'))
    xlsx_files = list(project_root.rglob('*.xlsx'))
    csv_files = list(project_root.rglob('*.csv'))
    png_files = list(project_root.rglob('*.png'))
    html_files = list(project_root.rglob('*.html'))
    
    print(f"\n🐍 Python Files: {len(py_files)}")
    for f in sorted(py_files):
        print(f"   - {f.name}")
    
    print(f"\n📝 Documentation Files: {len(md_files)}")
    for f in sorted(md_files):
        print(f"   - {f.name}")
    
    print(f"\n📊 Excel Files: {len(xlsx_files)}")
    print(f"📄 CSV Files: {len(csv_files)}")
    print(f"🖼️  PNG Images: {len(png_files)}")
    print(f"🌐 HTML Files: {len(html_files)}")
    
    # Total size
    total_size = sum(f.stat().st_size for f in project_root.rglob('*') if f.is_file())
    total_size_mb = total_size / (1024 * 1024)
    
    print(f"\n💾 Total Project Size: {total_size_mb:.2f} MB")
    print("\n" + "="*80 + "\n")


def print_file_descriptions():
    """Print detailed file descriptions"""
    
    print("\n" + "="*80)
    print("📚 FILE DESCRIPTIONS")
    print("="*80 + "\n")
    
    files = {
        "Python Scripts": {
            "generate_sample_data.py": "Generates realistic student dataset with intentional data quality issues",
            "recommendation_engine.py": "Main PySpark engine for data processing and recommendations",
            "visualize_results.py": "Creates static and interactive visualizations",
            "app.py": "Streamlit web dashboard with multi-page interface",
            "run_pipeline.py": "Master orchestration script to run complete workflow",
            "view_structure.py": "This file - displays project structure"
        },
        "Documentation": {
            "README.md": "Comprehensive project documentation and user guide",
            "QUICKSTART.md": "Quick start guide for beginners",
            "PROJECT_SUMMARY.md": "Executive summary and technical overview",
        },
        "Configuration": {
            "requirements.txt": "Python package dependencies",
            ".gitignore": "Git version control exclusions"
        },
        "Data Directories": {
            "data/": "Input datasets (Excel/CSV)",
            "output/": "Generated recommendations (Excel)",
            "visualizations/": "Charts and interactive dashboards"
        }
    }
    
    for category, items in files.items():
        print(f"📂 {category}")
        print("─" * 80)
        for filename, description in items.items():
            print(f"   {filename:<30} → {description}")
        print()
    
    print("="*80 + "\n")


if __name__ == "__main__":
    display_project_structure()
    print_file_descriptions()
    
    print("💡 TIP: Run this script anytime to see the project structure!")
    print("   Command: python view_structure.py\n")
