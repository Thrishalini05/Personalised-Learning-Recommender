// ============================================
// CHARTS CONFIGURATION AND RENDERING
// ============================================

let scoreDistChart, interestChart, formatChart, subjectChart, trendChart, subjectTrendChart;

// DO NOT auto-initialize on page load
// Charts will be created when data is uploaded
// document.addEventListener('DOMContentLoaded', () => {
//     initializeCharts();
// });

function initializeCharts() {
    // Destroy existing charts first
    if (scoreDistChart) scoreDistChart.destroy();
    if (interestChart) interestChart.destroy();
    if (formatChart) formatChart.destroy();
    if (subjectChart) subjectChart.destroy();
    if (trendChart) trendChart.destroy();
    if (subjectTrendChart) subjectTrendChart.destroy();
    
    // Create new charts
    createScoreDistributionChart();
    createInterestChart();
    createFormatChart();
    createSubjectChart();
    createTrendChart();
    createSubjectTrendChart();
    
    console.log('📊 All charts initialized successfully');
}

// ============================================
// SCORE DISTRIBUTION CHART
// ============================================

function createScoreDistributionChart() {
    const ctx = document.getElementById('scoreDistChart');
    if (!ctx) {
        console.warn('Score distribution chart canvas not found');
        return;
    }
    
    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        console.error('Chart.js is not loaded!');
        return;
    }
    
    // Calculate score distribution from real data
    const scoreRanges = ['0-20', '21-40', '41-60', '61-75', '76-89', '90-100'];
    const counts = [0, 0, 0, 0, 0, 0];
    
    if (appData && appData.students) {
        appData.students.forEach(student => {
            const score = student.avgScore;
            if (score <= 20) counts[0]++;
            else if (score <= 40) counts[1]++;
            else if (score <= 60) counts[2]++;
            else if (score <= 75) counts[3]++;
            else if (score <= 89) counts[4]++;
            else counts[5]++;
        });
    }
    
    scoreDistChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: scoreRanges,
            datasets: [{
                label: 'Number of Students',
                data: counts,
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(234, 179, 8, 0.8)',
                    'rgba(132, 204, 22, 0.8)',
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(16, 185, 129, 0.8)'
                ],
                borderColor: [
                    'rgb(239, 68, 68)',
                    'rgb(245, 158, 11)',
                    'rgb(234, 179, 8)',
                    'rgb(132, 204, 22)',
                    'rgb(34, 197, 94)',
                    'rgb(16, 185, 129)'
                ],
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    borderColor: '#667eea',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `Students: ${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Students',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        precision: 0,
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Score Range (%)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================
// INTEREST AREA CHART
// ============================================

function createInterestChart() {
    const ctx = document.getElementById('interestChart');
    if (!ctx) {
        console.warn('Interest chart canvas not found');
        return;
    }
    
    if (typeof Chart === 'undefined') {
        console.error('Chart.js is not loaded!');
        return;
    }
    
    // Use real interest data from appData
    let interestData = [];
    if (appData && appData.interestData && appData.interestData.length > 0) {
        interestData = appData.interestData
            .sort((a, b) => b.avgScore - a.avgScore)
            .map(item => ({
                area: item.area.charAt(0).toUpperCase() + item.area.slice(1),
                score: item.avgScore
            }));
    } else {
        // Fallback if no data
        interestData = [{ area: "No Data", score: 0 }];
    }
    
    interestChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: interestData.map(d => d.area),
            datasets: [{
                label: 'Average Score',
                data: interestData.map(d => d.score),
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: 'rgb(102, 126, 234)',
                borderWidth: 2,
                borderRadius: 6
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    callbacks: {
                        label: function(context) {
                            return `Avg Score: ${context.parsed.x.toFixed(1)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Average Score (%)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Interest Areas',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================
// FORMAT PREFERENCE CHART
// ============================================

function createFormatChart() {
    const ctx = document.getElementById('formatChart');
    if (!ctx) {
        console.warn('Format chart canvas not found');
        return;
    }
    
    if (typeof Chart === 'undefined') {
        console.error('Chart.js is not loaded!');
        return;
    }
    
    // Use real format data from appData
    let formatData = [];
    if (appData && appData.formatData && appData.formatData.length > 0) {
        formatData = appData.formatData
            .sort((a, b) => b.count - a.count)
            .map(item => ({
                format: item.format.charAt(0).toUpperCase() + item.format.slice(1),
                count: item.count
            }));
    } else {
        // Fallback if no data
        formatData = [{ format: "No Data", count: 0 }];
    }
    
    formatChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: formatData.map(d => d.format),
            datasets: [{
                data: formatData.map(d => d.count),
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(236, 72, 153, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(16, 185, 129, 0.8)'
                ],
                borderColor: [
                    'rgb(102, 126, 234)',
                    'rgb(139, 92, 246)',
                    'rgb(236, 72, 153)',
                    'rgb(245, 158, 11)',
                    'rgb(16, 185, 129)'
                ],
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed} (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '60%'
        }
    });
}

// ============================================
// SUBJECT PERFORMANCE CHART
// ============================================

function createSubjectChart() {
    const ctx = document.getElementById('subjectChart');
    if (!ctx) {
        console.warn('Subject chart canvas not found');
        return;
    }
    
    if (typeof Chart === 'undefined') {
        console.error('Chart.js is not loaded!');
        return;
    }
    
    // Use interest data as subjects (or calculate from students)
    let subjectData = [];
    if (appData && appData.interestData && appData.interestData.length > 0) {
        subjectData = appData.interestData
            .sort((a, b) => b.avgScore - a.avgScore)
            .slice(0, 8) // Top 8
            .map(item => ({
                subject: item.area.charAt(0).toUpperCase() + item.area.slice(1),
                score: item.avgScore
            }));
    } else {
        // Fallback if no data
        subjectData = [{ subject: "No Data", score: 0 }];
    }
    
    subjectChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: subjectData.map(d => d.subject),
            datasets: [{
                label: 'Average Score',
                data: subjectData.map(d => d.score),
                backgroundColor: subjectData.map((d, i) => {
                    const hue = 120 + ((d.score - 70) / 20) * 60; // Green to blue gradient
                    return `hsla(${hue}, 70%, 60%, 0.8)`;
                }),
                borderColor: subjectData.map((d, i) => {
                    const hue = 120 + ((d.score - 70) / 20) * 60;
                    return `hsl(${hue}, 70%, 50%)`;
                }),
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    callbacks: {
                        label: function(context) {
                            return `Avg Score: ${context.parsed.y.toFixed(1)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Average Score (%)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Subjects',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333',
                        padding: {
                            top: 10
                        }
                    },
                    ticks: {
                        font: {
                            size: 11,
                            weight: '600'
                        },
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================
// TREND CHART - Performance Over Time
// ============================================

function createTrendChart() {
    const ctx = document.getElementById('trendChart');
    if (!ctx) {
        console.warn('Trend chart canvas not found');
        return;
    }
    
    if (typeof Chart === 'undefined') {
        console.error('Chart.js is not loaded!');
        return;
    }
    
    // Generate trend data for the last 6 months
    const months = ['June', 'July', 'August', 'September', 'October', 'November'];
    const overallTrend = [72.5, 74.2, 76.8, 78.1, 79.5, 81.2];
    const dataScience = [75.0, 77.5, 79.2, 80.5, 81.8, 82.5];
    const aiTrend = [73.5, 75.8, 77.5, 79.0, 80.2, 81.5];
    const mlTrend = [71.2, 73.5, 75.8, 77.2, 78.5, 79.2];
    
    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Overall Average',
                    data: overallTrend,
                    borderColor: 'rgb(102, 126, 234)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: 'rgb(102, 126, 234)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: 'Data Science',
                    data: dataScience,
                    borderColor: 'rgb(16, 185, 129)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: 'rgb(16, 185, 129)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: 'AI',
                    data: aiTrend,
                    borderColor: 'rgb(139, 92, 246)',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: 'rgb(139, 92, 246)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: 'Machine Learning',
                    data: mlTrend,
                    borderColor: 'rgb(245, 158, 11)',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    pointBackgroundColor: 'rgb(245, 158, 11)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    borderColor: '#667eea',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y.toFixed(1)}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 65,
                    max: 90,
                    title: {
                        display: true,
                        text: 'Average Score (%)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Month',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================
// SUBJECT TREND CHART - Top Subjects Performance
// ============================================

function createSubjectTrendChart() {
    const ctx = document.getElementById('subjectTrendChart');
    if (!ctx) {
        console.warn('Subject trend chart canvas not found');
        return;
    }
    
    if (typeof Chart === 'undefined') {
        console.error('Chart.js is not loaded!');
        return;
    }
    
    // Generate subject trend data
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    const mlScores = [82.0, 83.5, 84.2, 85.2];
    const dsScores = [80.5, 81.2, 81.8, 82.5];
    const statsScores = [78.0, 78.8, 79.5, 80.1];
    
    subjectTrendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: weeks,
            datasets: [
                {
                    label: 'Machine Learning',
                    data: mlScores,
                    borderColor: 'rgb(102, 126, 234)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: 'rgb(102, 126, 234)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: 'Data Science',
                    data: dsScores,
                    borderColor: 'rgb(16, 185, 129)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: 'rgb(16, 185, 129)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: 'Statistics',
                    data: statsScores,
                    borderColor: 'rgb(245, 158, 11)',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: 'rgb(245, 158, 11)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    borderColor: '#667eea',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y.toFixed(1)}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 75,
                    max: 90,
                    title: {
                        display: true,
                        text: 'Score (%)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Time Period',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    ticks: {
                        font: {
                            size: 12,
                            weight: '600'
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================
// CHART UPDATE FUNCTIONS
// ============================================

function updateCharts(newData) {
    if (scoreDistChart) {
        scoreDistChart.data.datasets[0].data = newData.scoreDistribution;
        scoreDistChart.update();
    }
    
    if (interestChart) {
        interestChart.data.labels = newData.interests.map(d => d.area);
        interestChart.data.datasets[0].data = newData.interests.map(d => d.score);
        interestChart.update();
    }
    
    if (formatChart) {
        formatChart.data.datasets[0].data = newData.formats.map(d => d.count);
        formatChart.update();
    }
    
    if (subjectChart) {
        subjectChart.data.labels = newData.subjects.map(d => d.subject);
        subjectChart.data.datasets[0].data = newData.subjects.map(d => d.score);
        subjectChart.update();
    }
    
    if (trendChart) {
        trendChart.update();
    }
    
    if (subjectTrendChart) {
        subjectTrendChart.update();
    }
}

function destroyCharts() {
    if (scoreDistChart) scoreDistChart.destroy();
    if (interestChart) interestChart.destroy();
    if (formatChart) formatChart.destroy();
    if (subjectChart) subjectChart.destroy();
    if (trendChart) trendChart.destroy();
    if (subjectTrendChart) subjectTrendChart.destroy();
}

// ============================================
// EXPORT CHART AS IMAGE
// ============================================

function exportChart(chartInstance, filename) {
    const url = chartInstance.toBase64Image();
    const link = document.createElement('a');
    link.download = filename + '.png';
    link.href = url;
    link.click();
}

// Add export button listeners
document.querySelectorAll('.chart-export-btn').forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const charts = [formatChart, subjectChart];
        const names = ['format-distribution', 'subject-performance'];
        if (charts[index]) {
            exportChart(charts[index], names[index]);
            showNotification(`Chart exported as ${names[index]}.png`, 'success');
        }
    });
});

console.log('📊 Charts JS Loaded');
