"""
📊 Data Visualization Module
Creates insightful charts for learning recommendations analysis
"""

import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import os


class LearningVisualizer:
    """
    Visualization class for learning recommendation insights
    """
    
    def __init__(self, output_dir='visualizations'):
        """Initialize visualizer with output directory"""
        self.output_dir = output_dir
        os.makedirs(output_dir, exist_ok=True)
        
        # Set style
        sns.set_style("whitegrid")
        plt.rcParams['figure.figsize'] = (12, 6)
        
        print(f"📊 Visualizer initialized. Output directory: {output_dir}\n")
    
    def load_data(self, excel_path='output/personalized_learning_recommendations.xlsx'):
        """Load data from Excel file"""
        print(f"📂 Loading data from: {excel_path}")
        
        self.recommendations = pd.read_excel(excel_path, sheet_name='Recommendations')
        self.detailed_data = pd.read_excel(excel_path, sheet_name='Detailed Data')
        self.subject_analysis = pd.read_excel(excel_path, sheet_name='Subject Analysis')
        self.interest_analysis = pd.read_excel(excel_path, sheet_name='Interest Analysis')
        self.format_distribution = pd.read_excel(excel_path, sheet_name='Format Distribution')
        
        print(f"✅ Data loaded successfully!\n")
        
        return self
    
    def plot_avg_score_by_interest(self):
        """
        Bar chart: Average scores by interest area
        """
        print("📊 Creating bar chart: Average Score by Interest Area...")
        
        fig, ax = plt.subplots(figsize=(14, 8))
        
        # Sort by average score
        data = self.interest_analysis.sort_values('avg_score', ascending=False)
        
        # Create bar plot
        bars = ax.bar(range(len(data)), data['avg_score'], 
                      color=plt.cm.viridis(data['avg_score'] / 100))
        
        # Customize
        ax.set_xlabel('Interest Area', fontsize=12, fontweight='bold')
        ax.set_ylabel('Average Score', fontsize=12, fontweight='bold')
        ax.set_title('Average Performance Score by Interest Area', 
                     fontsize=16, fontweight='bold', pad=20)
        ax.set_xticks(range(len(data)))
        ax.set_xticklabels(data['interest_area'], rotation=45, ha='right')
        ax.set_ylim(0, 100)
        ax.grid(axis='y', alpha=0.3)
        
        # Add value labels on bars
        for i, (bar, value) in enumerate(zip(bars, data['avg_score'])):
            height = bar.get_height()
            ax.text(bar.get_x() + bar.get_width()/2., height,
                   f'{value:.1f}',
                   ha='center', va='bottom', fontweight='bold')
        
        plt.tight_layout()
        
        # Save
        output_path = os.path.join(self.output_dir, 'avg_score_by_interest.png')
        plt.savefig(output_path, dpi=300, bbox_inches='tight')
        print(f"   ✅ Saved: {output_path}")
        
        plt.close()
        
        return self
    
    def plot_format_distribution(self):
        """
        Pie chart: Preferred content format distribution
        """
        print("📊 Creating pie chart: Format Preference Distribution...")
        
        fig, ax = plt.subplots(figsize=(10, 8))
        
        # Create pie chart
        colors = sns.color_palette('pastel', n_colors=len(self.format_distribution))
        wedges, texts, autotexts = ax.pie(
            self.format_distribution['count'],
            labels=self.format_distribution['preferred_format'],
            autopct='%1.1f%%',
            startangle=90,
            colors=colors,
            explode=[0.05] * len(self.format_distribution),
            shadow=True
        )
        
        # Enhance text
        for text in texts:
            text.set_fontsize(12)
            text.set_fontweight('bold')
        
        for autotext in autotexts:
            autotext.set_color('white')
            autotext.set_fontsize(11)
            autotext.set_fontweight('bold')
        
        ax.set_title('Student Preferred Learning Format Distribution',
                     fontsize=16, fontweight='bold', pad=20)
        
        # Add legend with counts
        legend_labels = [f'{fmt} ({cnt})' for fmt, cnt in 
                        zip(self.format_distribution['preferred_format'], 
                            self.format_distribution['count'])]
        ax.legend(legend_labels, loc='upper left', bbox_to_anchor=(1, 1))
        
        plt.tight_layout()
        
        # Save
        output_path = os.path.join(self.output_dir, 'format_distribution.png')
        plt.savefig(output_path, dpi=300, bbox_inches='tight')
        print(f"   ✅ Saved: {output_path}")
        
        plt.close()
        
        return self
    
    def plot_score_distribution(self):
        """
        Histogram: Overall score distribution
        """
        print("📊 Creating histogram: Score Distribution...")
        
        fig, ax = plt.subplots(figsize=(12, 7))
        
        # Create histogram
        n, bins, patches = ax.hist(
            self.detailed_data['score'],
            bins=20,
            edgecolor='black',
            alpha=0.7,
            color='skyblue'
        )
        
        # Color bars by score range
        for i, patch in enumerate(patches):
            if bins[i] >= 90:
                patch.set_facecolor('green')
            elif bins[i] >= 75:
                patch.set_facecolor('lightgreen')
            elif bins[i] >= 60:
                patch.set_facecolor('yellow')
            else:
                patch.set_facecolor('salmon')
        
        # Customize
        ax.set_xlabel('Score', fontsize=12, fontweight='bold')
        ax.set_ylabel('Frequency', fontsize=12, fontweight='bold')
        ax.set_title('Distribution of Student Scores Across All Subjects',
                     fontsize=16, fontweight='bold', pad=20)
        ax.grid(axis='y', alpha=0.3)
        
        # Add statistics
        mean_score = self.detailed_data['score'].mean()
        median_score = self.detailed_data['score'].median()
        std_score = self.detailed_data['score'].std()
        
        stats_text = f'Mean: {mean_score:.2f}\nMedian: {median_score:.2f}\nStd Dev: {std_score:.2f}'
        ax.text(0.02, 0.98, stats_text,
                transform=ax.transAxes,
                fontsize=11,
                verticalalignment='top',
                bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.8))
        
        # Add performance level legend
        from matplotlib.patches import Patch
        legend_elements = [
            Patch(facecolor='green', label='Excellent (90-100)'),
            Patch(facecolor='lightgreen', label='Good (75-89)'),
            Patch(facecolor='yellow', label='Average (60-74)'),
            Patch(facecolor='salmon', label='Needs Improvement (<60)')
        ]
        ax.legend(handles=legend_elements, loc='upper right')
        
        plt.tight_layout()
        
        # Save
        output_path = os.path.join(self.output_dir, 'score_distribution.png')
        plt.savefig(output_path, dpi=300, bbox_inches='tight')
        print(f"   ✅ Saved: {output_path}")
        
        plt.close()
        
        return self
    
    def plot_subject_performance(self):
        """
        Horizontal bar chart: Average score by subject
        """
        print("📊 Creating chart: Subject Performance Analysis...")
        
        fig, ax = plt.subplots(figsize=(12, 8))
        
        # Sort by average score
        data = self.subject_analysis.sort_values('avg_score', ascending=True)
        
        # Create horizontal bar plot
        bars = ax.barh(range(len(data)), data['avg_score'],
                       color=plt.cm.coolwarm(data['avg_score'] / 100))
        
        # Customize
        ax.set_yticks(range(len(data)))
        ax.set_yticklabels(data['subject'])
        ax.set_xlabel('Average Score', fontsize=12, fontweight='bold')
        ax.set_ylabel('Subject', fontsize=12, fontweight='bold')
        ax.set_title('Average Performance by Subject',
                     fontsize=16, fontweight='bold', pad=20)
        ax.set_xlim(0, 100)
        ax.grid(axis='x', alpha=0.3)
        
        # Add value labels
        for i, (bar, value) in enumerate(zip(bars, data['avg_score'])):
            width = bar.get_width()
            ax.text(width + 1, bar.get_y() + bar.get_height()/2.,
                   f'{value:.1f}',
                   ha='left', va='center', fontweight='bold')
        
        plt.tight_layout()
        
        # Save
        output_path = os.path.join(self.output_dir, 'subject_performance.png')
        plt.savefig(output_path, dpi=300, bbox_inches='tight')
        print(f"   ✅ Saved: {output_path}")
        
        plt.close()
        
        return self
    
    def create_interactive_dashboard(self):
        """
        Create an interactive Plotly dashboard
        """
        print("📊 Creating interactive Plotly dashboard...")
        
        # Create subplots
        fig = make_subplots(
            rows=2, cols=2,
            subplot_titles=(
                'Average Score by Interest Area',
                'Format Preference Distribution',
                'Score Distribution',
                'Top 10 Subjects by Performance'
            ),
            specs=[
                [{"type": "bar"}, {"type": "pie"}],
                [{"type": "histogram"}, {"type": "bar"}]
            ]
        )
        
        # 1. Bar chart - Interest area
        interest_data = self.interest_analysis.sort_values('avg_score', ascending=False)
        fig.add_trace(
            go.Bar(
                x=interest_data['interest_area'],
                y=interest_data['avg_score'],
                name='Avg Score',
                marker_color='lightblue',
                text=interest_data['avg_score'].round(2),
                textposition='outside'
            ),
            row=1, col=1
        )
        
        # 2. Pie chart - Format distribution
        fig.add_trace(
            go.Pie(
                labels=self.format_distribution['preferred_format'],
                values=self.format_distribution['count'],
                name='Format'
            ),
            row=1, col=2
        )
        
        # 3. Histogram - Score distribution
        fig.add_trace(
            go.Histogram(
                x=self.detailed_data['score'],
                nbinsx=20,
                name='Score Distribution',
                marker_color='lightgreen'
            ),
            row=2, col=1
        )
        
        # 4. Bar chart - Top subjects
        subject_data = self.subject_analysis.sort_values('avg_score', ascending=False).head(10)
        fig.add_trace(
            go.Bar(
                x=subject_data['avg_score'],
                y=subject_data['subject'],
                orientation='h',
                name='Subject Avg',
                marker_color='coral',
                text=subject_data['avg_score'].round(2),
                textposition='outside'
            ),
            row=2, col=2
        )
        
        # Update layout
        fig.update_layout(
            title_text="<b>Personalized Learning Recommendations - Interactive Dashboard</b>",
            title_font_size=20,
            showlegend=False,
            height=900,
            width=1400
        )
        
        # Update axes
        fig.update_xaxes(title_text="Interest Area", row=1, col=1)
        fig.update_yaxes(title_text="Average Score", row=1, col=1)
        fig.update_xaxes(title_text="Score", row=2, col=1)
        fig.update_yaxes(title_text="Frequency", row=2, col=1)
        fig.update_xaxes(title_text="Average Score", row=2, col=2)
        fig.update_yaxes(title_text="Subject", row=2, col=2)
        
        # Save
        output_path = os.path.join(self.output_dir, 'interactive_dashboard.html')
        fig.write_html(output_path)
        print(f"   ✅ Saved: {output_path}")
        
        return self
    
    def generate_all_visualizations(self):
        """
        Generate all visualization charts
        """
        print("\n" + "="*80)
        print("📊 GENERATING ALL VISUALIZATIONS")
        print("="*80 + "\n")
        
        self.plot_avg_score_by_interest()
        self.plot_format_distribution()
        self.plot_score_distribution()
        self.plot_subject_performance()
        self.create_interactive_dashboard()
        
        print("\n" + "="*80)
        print("✅ All visualizations generated successfully!")
        print(f"📁 Output directory: {self.output_dir}")
        print("="*80 + "\n")
        
        return self


def main():
    """
    Main execution function for visualization
    """
    visualizer = LearningVisualizer()
    visualizer.load_data()
    visualizer.generate_all_visualizations()
    
    print("🎉 Visualization complete! Check the 'visualizations' folder.\n")


if __name__ == "__main__":
    main()
