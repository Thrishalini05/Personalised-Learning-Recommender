"""
🚀 Interactive Streamlit Dashboard
Web-based interface for exploring learning recommendations
"""

import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import os


# Page configuration
st.set_page_config(
    page_title="Learning Recommender Dashboard",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
st.markdown("""
    <style>
    .main-header {
        font-size: 42px;
        font-weight: bold;
        color: #1f77b4;
        text-align: center;
        padding: 20px;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-radius: 10px;
        margin-bottom: 30px;
    }
    .metric-card {
        background-color: #f0f2f6;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
    }
    </style>
""", unsafe_allow_html=True)


@st.cache_data
def load_data():
    """Load data from Excel file"""
    try:
        recommendations = pd.read_excel('output/personalized_learning_recommendations.xlsx', 
                                       sheet_name='Recommendations')
        detailed_data = pd.read_excel('output/personalized_learning_recommendations.xlsx', 
                                     sheet_name='Detailed Data')
        subject_analysis = pd.read_excel('output/personalized_learning_recommendations.xlsx', 
                                        sheet_name='Subject Analysis')
        interest_analysis = pd.read_excel('output/personalized_learning_recommendations.xlsx', 
                                         sheet_name='Interest Analysis')
        format_distribution = pd.read_excel('output/personalized_learning_recommendations.xlsx', 
                                           sheet_name='Format Distribution')
        
        return {
            'recommendations': recommendations,
            'detailed_data': detailed_data,
            'subject_analysis': subject_analysis,
            'interest_analysis': interest_analysis,
            'format_distribution': format_distribution
        }
    except FileNotFoundError:
        st.error("❌ Data file not found! Please run the recommendation engine first.")
        st.stop()


def create_kpi_cards(data):
    """Create KPI metric cards"""
    col1, col2, col3, col4 = st.columns(4)
    
    total_students = data['recommendations']['student_id'].nunique()
    avg_score = data['detailed_data']['score'].mean()
    total_records = len(data['detailed_data'])
    top_interest = data['interest_analysis'].loc[
        data['interest_analysis']['avg_score'].idxmax(), 'interest_area'
    ]
    
    with col1:
        st.metric(
            label="👨‍🎓 Total Students",
            value=total_students,
            delta="Processed"
        )
    
    with col2:
        st.metric(
            label="📊 Average Score",
            value=f"{avg_score:.2f}",
            delta=f"{avg_score - 70:.2f}" if avg_score > 70 else f"{avg_score - 70:.2f}"
        )
    
    with col3:
        st.metric(
            label="📝 Total Records",
            value=total_records,
            delta="Analyzed"
        )
    
    with col4:
        st.metric(
            label="🎯 Top Interest",
            value=top_interest.title(),
            delta="Best Performance"
        )


def plot_interest_analysis(data):
    """Plot interest area analysis"""
    fig = px.bar(
        data['interest_analysis'].sort_values('avg_score', ascending=False),
        x='interest_area',
        y='avg_score',
        title='Average Score by Interest Area',
        labels={'interest_area': 'Interest Area', 'avg_score': 'Average Score'},
        color='avg_score',
        color_continuous_scale='Viridis',
        text='avg_score'
    )
    
    fig.update_traces(texttemplate='%{text:.2f}', textposition='outside')
    fig.update_layout(
        xaxis_tickangle=-45,
        height=500,
        showlegend=False
    )
    
    return fig


def plot_format_distribution(data):
    """Plot format distribution pie chart"""
    fig = px.pie(
        data['format_distribution'],
        values='count',
        names='preferred_format',
        title='Preferred Learning Format Distribution',
        hole=0.4,
        color_discrete_sequence=px.colors.qualitative.Set3
    )
    
    fig.update_traces(textposition='inside', textinfo='percent+label')
    fig.update_layout(height=500)
    
    return fig


def plot_score_distribution(data):
    """Plot score distribution histogram"""
    fig = px.histogram(
        data['detailed_data'],
        x='score',
        nbins=20,
        title='Distribution of Student Scores',
        labels={'score': 'Score', 'count': 'Frequency'},
        color_discrete_sequence=['lightblue']
    )
    
    # Add mean line
    mean_score = data['detailed_data']['score'].mean()
    fig.add_vline(
        x=mean_score,
        line_dash="dash",
        line_color="red",
        annotation_text=f"Mean: {mean_score:.2f}",
        annotation_position="top"
    )
    
    fig.update_layout(height=500, showlegend=False)
    
    return fig


def plot_subject_performance(data):
    """Plot subject performance"""
    subject_data = data['subject_analysis'].sort_values('avg_score', ascending=True)
    
    fig = px.bar(
        subject_data,
        x='avg_score',
        y='subject',
        orientation='h',
        title='Average Performance by Subject',
        labels={'avg_score': 'Average Score', 'subject': 'Subject'},
        color='avg_score',
        color_continuous_scale='RdYlGn',
        text='avg_score'
    )
    
    fig.update_traces(texttemplate='%{text:.2f}', textposition='outside')
    fig.update_layout(height=600, showlegend=False)
    
    return fig


def student_lookup(data):
    """Student recommendation lookup"""
    st.subheader("🔍 Student Recommendation Lookup")
    
    # Student selector
    student_ids = sorted(data['recommendations']['student_id'].unique())
    selected_student = st.selectbox("Select Student ID:", student_ids)
    
    if selected_student:
        # Get student info
        student_info = data['recommendations'][
            data['recommendations']['student_id'] == selected_student
        ].iloc[0]
        
        # Display student card
        col1, col2 = st.columns([1, 2])
        
        with col1:
            st.markdown("### 👤 Student Profile")
            st.write(f"**Name:** {student_info['name']}")
            st.write(f"**Student ID:** {student_info['student_id']}")
            st.write(f"**Average Score:** {student_info['avg_score']:.2f}")
            st.write(f"**Performance Level:** {student_info['performance_level']}")
            st.write(f"**Interest Area:** {student_info['interest_area'].title()}")
            st.write(f"**Preferred Format:** {student_info['preferred_format'].title()}")
        
        with col2:
            st.markdown("### 📚 Personalized Recommendations")
            st.info(f"**Content:** {student_info['recommended_content']}")
            st.success(f"**Suggested Format:** {student_info['suggested_format']}")
        
        # Get detailed subject performance
        st.markdown("### 📊 Subject-wise Performance")
        student_subjects = data['detailed_data'][
            data['detailed_data']['student_id'] == selected_student
        ][['subject', 'score']].sort_values('score', ascending=False)
        
        if not student_subjects.empty:
            fig = px.bar(
                student_subjects,
                x='subject',
                y='score',
                title=f'Subject Performance for {student_info["name"]}',
                color='score',
                color_continuous_scale='RdYlGn',
                text='score'
            )
            fig.update_traces(texttemplate='%{text}', textposition='outside')
            fig.update_layout(xaxis_tickangle=-45, height=400)
            st.plotly_chart(fig, use_container_width=True)


def main():
    """Main dashboard function"""
    
    # Header
    st.markdown('<div class="main-header">🎓 Personalized Learning Content Recommender Dashboard</div>', 
                unsafe_allow_html=True)
    
    # Load data
    with st.spinner("Loading data..."):
        data = load_data()
    
    # Sidebar
    st.sidebar.title("📌 Navigation")
    page = st.sidebar.radio(
        "Go to",
        ["📊 Overview", "🔍 Student Lookup", "📈 Analytics", "📋 Data Explorer"]
    )
    
    st.sidebar.markdown("---")
    st.sidebar.info("""
    **About This Dashboard**
    
    This interactive dashboard provides insights into student learning 
    preferences and personalized content recommendations.
    
    **Features:**
    - Performance analytics
    - Student-specific recommendations
    - Interest area trends
    - Format preferences
    """)
    
    # Page routing
    if page == "📊 Overview":
        st.markdown("## 📊 Overview Dashboard")
        
        # KPI Cards
        create_kpi_cards(data)
        
        st.markdown("---")
        
        # Charts in 2x2 grid
        col1, col2 = st.columns(2)
        
        with col1:
            st.plotly_chart(plot_interest_analysis(data), use_container_width=True)
        
        with col2:
            st.plotly_chart(plot_format_distribution(data), use_container_width=True)
        
        col3, col4 = st.columns(2)
        
        with col3:
            st.plotly_chart(plot_score_distribution(data), use_container_width=True)
        
        with col4:
            # Performance level distribution
            perf_counts = data['recommendations']['performance_level'].value_counts()
            fig = px.bar(
                x=perf_counts.index,
                y=perf_counts.values,
                title='Students by Performance Level',
                labels={'x': 'Performance Level', 'y': 'Count'},
                color=perf_counts.values,
                color_continuous_scale='Blues'
            )
            fig.update_layout(height=500, showlegend=False)
            st.plotly_chart(fig, use_container_width=True)
    
    elif page == "🔍 Student Lookup":
        student_lookup(data)
    
    elif page == "📈 Analytics":
        st.markdown("## 📈 Detailed Analytics")
        
        tab1, tab2, tab3 = st.tabs(["📚 Subject Analysis", "🎯 Interest Trends", "📊 Performance Metrics"])
        
        with tab1:
            st.plotly_chart(plot_subject_performance(data), use_container_width=True)
            
            st.markdown("### Subject Statistics")
            st.dataframe(
                data['subject_analysis'].sort_values('avg_score', ascending=False),
                use_container_width=True
            )
        
        with tab2:
            st.plotly_chart(plot_interest_analysis(data), use_container_width=True)
            
            st.markdown("### Interest Area Statistics")
            st.dataframe(
                data['interest_analysis'].sort_values('avg_score', ascending=False),
                use_container_width=True
            )
        
        with tab3:
            col1, col2 = st.columns(2)
            
            with col1:
                st.plotly_chart(plot_score_distribution(data), use_container_width=True)
            
            with col2:
                # Score statistics
                st.markdown("### Score Statistics")
                stats = data['detailed_data']['score'].describe()
                stats_df = pd.DataFrame({
                    'Metric': stats.index,
                    'Value': stats.values
                })
                st.dataframe(stats_df, use_container_width=True)
    
    elif page == "📋 Data Explorer":
        st.markdown("## 📋 Data Explorer")
        
        tab1, tab2 = st.tabs(["📊 Recommendations", "📝 Detailed Data"])
        
        with tab1:
            st.markdown("### Student Recommendations")
            
            # Filters
            col1, col2, col3 = st.columns(3)
            
            with col1:
                interest_filter = st.multiselect(
                    "Filter by Interest Area",
                    options=data['recommendations']['interest_area'].unique(),
                    default=[]
                )
            
            with col2:
                format_filter = st.multiselect(
                    "Filter by Preferred Format",
                    options=data['recommendations']['preferred_format'].unique(),
                    default=[]
                )
            
            with col3:
                perf_filter = st.multiselect(
                    "Filter by Performance Level",
                    options=data['recommendations']['performance_level'].unique(),
                    default=[]
                )
            
            # Apply filters
            filtered_df = data['recommendations'].copy()
            
            if interest_filter:
                filtered_df = filtered_df[filtered_df['interest_area'].isin(interest_filter)]
            
            if format_filter:
                filtered_df = filtered_df[filtered_df['preferred_format'].isin(format_filter)]
            
            if perf_filter:
                filtered_df = filtered_df[filtered_df['performance_level'].isin(perf_filter)]
            
            st.dataframe(filtered_df, use_container_width=True, height=400)
            
            # Download button
            csv = filtered_df.to_csv(index=False)
            st.download_button(
                label="📥 Download Filtered Data as CSV",
                data=csv,
                file_name="filtered_recommendations.csv",
                mime="text/csv"
            )
        
        with tab2:
            st.markdown("### Detailed Student Records")
            st.dataframe(data['detailed_data'], use_container_width=True, height=400)
            
            # Download button
            csv = data['detailed_data'].to_csv(index=False)
            st.download_button(
                label="📥 Download Detailed Data as CSV",
                data=csv,
                file_name="detailed_student_data.csv",
                mime="text/csv"
            )
    
    # Footer
    st.markdown("---")
    st.markdown("""
    <div style='text-align: center; color: #666;'>
        <p>🎓 Personalized Learning Content Recommender System | Built with PySpark & Streamlit</p>
    </div>
    """, unsafe_allow_html=True)


if __name__ == "__main__":
    main()
