// ============================================
// STUDENT MANAGEMENT FUNCTIONS
// ============================================

// Note: filteredStudents, currentPage, and studentsPerPage are declared in main.js
let allStudents = [];
let currentSort = { field: 'name', order: 'asc' };

// ============================================
// STUDENT DETAIL MODAL
// ============================================

function showStudentDetail(studentId) {
    const student = allStudents.find(s => s.id === studentId);
    if (!student) return;
    
    // Create modal HTML
    const modalHTML = `
        <div class="student-detail-modal" id="studentDetailModal">
            <div class="modal-content-large">
                <div class="modal-header">
                    <h2>
                        <i class="fas fa-user-graduate"></i>
                        ${student.name}
                    </h2>
                    <button class="close-btn" onclick="closeStudentDetail()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="modal-body">
                    <!-- Student Info Grid -->
                    <div class="info-grid">
                        <div class="info-card">
                            <i class="fas fa-id-badge"></i>
                            <div>
                                <span class="info-label">Student ID</span>
                                <span class="info-value">${student.id}</span>
                            </div>
                        </div>
                        
                        <div class="info-card">
                            <i class="fas fa-star"></i>
                            <div>
                                <span class="info-label">Average Score</span>
                                <span class="info-value">${student.avgScore}%</span>
                            </div>
                        </div>
                        
                        <div class="info-card">
                            <i class="fas fa-chart-line"></i>
                            <div>
                                <span class="info-label">Performance</span>
                                <span class="info-value badge-${student.performance.toLowerCase()}">${student.performance}</span>
                            </div>
                        </div>
                        
                        <div class="info-card">
                            <i class="fas fa-brain"></i>
                            <div>
                                <span class="info-label">Interest Area</span>
                                <span class="info-value">${student.interestArea}</span>
                            </div>
                        </div>
                        
                        <div class="info-card">
                            <i class="fas fa-play-circle"></i>
                            <div>
                                <span class="info-label">Preferred Format</span>
                                <span class="info-value">${student.preferredFormat}</span>
                            </div>
                        </div>
                        
                        <div class="info-card">
                            <i class="fas fa-clock"></i>
                            <div>
                                <span class="info-label">Study Time</span>
                                <span class="info-value">${student.studyHours || 'N/A'} hrs/week</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Subject Performance -->
                    <div class="section-divider">
                        <h3><i class="fas fa-book"></i> Subject Performance</h3>
                    </div>
                    
                    <div class="subject-performance">
                        ${generateSubjectBars(student)}
                    </div>
                    
                    <!-- Recommendations -->
                    <div class="section-divider">
                        <h3><i class="fas fa-lightbulb"></i> Personalized Recommendations</h3>
                    </div>
                    
                    <div class="recommendations-list">
                        ${generateRecommendations(student)}
                    </div>
                    
                    <!-- Learning Path -->
                    <div class="section-divider">
                        <h3><i class="fas fa-route"></i> Suggested Learning Path</h3>
                    </div>
                    
                    <div class="learning-path">
                        ${generateLearningPath(student)}
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeStudentDetail()">Close</button>
                    <button class="btn btn-primary" onclick="exportStudentReport('${student.id}')">
                        <i class="fas fa-download"></i>
                        Export Report
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Animate modal in
    setTimeout(() => {
        document.getElementById('studentDetailModal').classList.add('show');
    }, 10);
}

function closeStudentDetail() {
    const modal = document.getElementById('studentDetailModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

// ============================================
// HELPER FUNCTIONS FOR MODAL CONTENT
// ============================================

function generateSubjectBars(student) {
    // Sample subject scores
    const subjects = [
        { name: 'Mathematics', score: student.avgScore + Math.random() * 10 - 5 },
        { name: 'Science', score: student.avgScore + Math.random() * 10 - 5 },
        { name: 'Programming', score: student.avgScore + Math.random() * 10 - 5 },
        { name: 'Data Analysis', score: student.avgScore + Math.random() * 10 - 5 },
        { name: 'Statistics', score: student.avgScore + Math.random() * 10 - 5 }
    ];
    
    return subjects.map(subject => {
        const score = Math.min(100, Math.max(0, Math.round(subject.score)));
        const color = score >= 80 ? '#10b981' : score >= 60 ? '#3b82f6' : score >= 40 ? '#f59e0b' : '#ef4444';
        
        return `
            <div class="subject-bar">
                <div class="subject-info">
                    <span class="subject-name">${subject.name}</span>
                    <span class="subject-score">${score}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${score}%; background: ${color}"></div>
                </div>
            </div>
        `;
    }).join('');
}

function generateRecommendations(student) {
    // Use actual recommendation from the data
    if (student.recommendedContent && student.recommendedContent !== 'No recommendation' && student.recommendedContent !== 'General study materials') {
        return `
            <div class="recommendation-card">
                <div class="rec-icon">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <div class="rec-content">
                    <h4>Personalized Recommendation</h4>
                    <p style="margin: 0.5rem 0; line-height: 1.6;">${student.recommendedContent}</p>
                    <div class="rec-meta">
                        <span><i class="fas fa-tag"></i> ${student.preferredFormat || 'Various formats'}</span>
                        <span><i class="fas fa-signal"></i> ${student.performanceLevel || 'Intermediate'}</span>
                        <span><i class="fas fa-brain"></i> ${student.interestArea}</span>
                    </div>
                </div>
                <button class="btn-small btn-primary">
                    <i class="fas fa-bookmark"></i>
                    Save
                </button>
            </div>
        `;
    }
    
    // Fallback to generic recommendations if no specific recommendation available
    const recommendations = [
        {
            title: `Advanced ${student.interestArea} Course`,
            type: student.preferredFormat,
            difficulty: student.performance === 'Excellent' ? 'Advanced' : student.performance === 'Good' ? 'Intermediate' : 'Beginner',
            duration: '6 weeks',
            icon: 'fa-graduation-cap'
        },
        {
            title: `${student.interestArea} Project Workshop`,
            type: 'Interactive',
            difficulty: 'Intermediate',
            duration: '4 weeks',
            icon: 'fa-project-diagram'
        },
        {
            title: 'Study Skills Enhancement',
            type: 'Video',
            difficulty: 'Beginner',
            duration: '2 weeks',
            icon: 'fa-brain'
        }
    ];
    
    return recommendations.map(rec => `
        <div class="recommendation-card">
            <div class="rec-icon">
                <i class="fas ${rec.icon}"></i>
            </div>
            <div class="rec-content">
                <h4>${rec.title}</h4>
                <div class="rec-meta">
                    <span><i class="fas fa-tag"></i> ${rec.type}</span>
                    <span><i class="fas fa-signal"></i> ${rec.difficulty}</span>
                    <span><i class="fas fa-clock"></i> ${rec.duration}</span>
                </div>
            </div>
            <button class="btn-small btn-primary">
                <i class="fas fa-plus"></i>
                Enroll
            </button>
        </div>
    `).join('');
}

function generateLearningPath(student) {
    const pathSteps = [
        { step: 1, title: 'Foundation Concepts', status: 'completed', icon: 'fa-check-circle' },
        { step: 2, title: 'Intermediate Skills', status: 'current', icon: 'fa-play-circle' },
        { step: 3, title: 'Advanced Topics', status: 'upcoming', icon: 'fa-circle' },
        { step: 4, title: 'Project Work', status: 'upcoming', icon: 'fa-circle' },
        { step: 5, title: 'Certification', status: 'upcoming', icon: 'fa-circle' }
    ];
    
    return `
        <div class="learning-path-timeline">
            ${pathSteps.map(step => `
                <div class="path-step ${step.status}">
                    <div class="step-marker">
                        <i class="fas ${step.icon}"></i>
                    </div>
                    <div class="step-content">
                        <span class="step-number">Step ${step.step}</span>
                        <h4>${step.title}</h4>
                        <span class="step-status">${step.status}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// ============================================
// SORTING FUNCTIONS
// ============================================

function sortStudents(field) {
    // Toggle order if same field
    if (currentSort.field === field) {
        currentSort.order = currentSort.order === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.field = field;
        currentSort.order = 'asc';
    }
    
    // Sort the filtered students
    filteredStudents.sort((a, b) => {
        let aVal = a[field];
        let bVal = b[field];
        
        // Convert to numbers if applicable
        if (field === 'avgScore') {
            aVal = parseFloat(aVal);
            bVal = parseFloat(bVal);
        }
        
        // String comparison
        if (typeof aVal === 'string') {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
        }
        
        if (currentSort.order === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    // Update UI
    updateSortIndicators(field);
    loadStudents();
}

function updateSortIndicators(field) {
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active', 'asc', 'desc');
    });
    
    const activeBtn = document.querySelector(`[data-sort="${field}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active', currentSort.order);
    }
}

// ============================================
// ADVANCED FILTERING
// ============================================

function applyAdvancedFilters() {
    const filters = {
        performance: document.getElementById('filterPerformance')?.value || 'all',
        minScore: parseFloat(document.getElementById('filterMinScore')?.value || 0),
        maxScore: parseFloat(document.getElementById('filterMaxScore')?.value || 100),
        format: document.getElementById('filterFormat')?.value || 'all'
    };
    
    filteredStudents = allStudents.filter(student => {
        // Performance filter
        if (filters.performance !== 'all' && student.performance !== filters.performance) {
            return false;
        }
        
        // Score range filter
        if (student.avgScore < filters.minScore || student.avgScore > filters.maxScore) {
            return false;
        }
        
        // Format filter
        if (filters.format !== 'all' && student.preferredFormat !== filters.format) {
            return false;
        }
        
        return true;
    });
    
    currentPage = 1;
    loadStudents();
    
    showNotification(`Found ${filteredStudents.length} students matching filters`, 'info');
}

function resetFilters() {
    document.getElementById('filterPerformance').value = 'all';
    document.getElementById('filterMinScore').value = '0';
    document.getElementById('filterMaxScore').value = '100';
    document.getElementById('filterFormat').value = 'all';
    document.getElementById('searchInput').value = '';
    
    filteredStudents = [...allStudents];
    currentPage = 1;
    loadStudents();
    
    showNotification('Filters reset', 'info');
}

// ============================================
// EXPORT STUDENT REPORT
// ============================================

function exportStudentReport(studentId) {
    const student = allStudents.find(s => s.id === studentId);
    if (!student) return;
    
    const reportData = {
        student: student,
        generated: new Date().toLocaleString(),
        recommendations: [
            `Advanced ${student.interestArea} Course`,
            `${student.interestArea} Project Workshop`,
            'Study Skills Enhancement'
        ]
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${student.name.replace(/\s+/g, '_')}_report.json`;
    link.click();
    
    showNotification(`Report exported for ${student.name}`, 'success');
}

// ============================================
// BULK OPERATIONS
// ============================================

let selectedStudents = new Set();

function toggleStudentSelection(studentId) {
    if (selectedStudents.has(studentId)) {
        selectedStudents.delete(studentId);
    } else {
        selectedStudents.add(studentId);
    }
    
    updateSelectionUI();
}

function selectAllStudents() {
    filteredStudents.forEach(s => selectedStudents.add(s.id));
    updateSelectionUI();
}

function clearSelection() {
    selectedStudents.clear();
    updateSelectionUI();
}

function updateSelectionUI() {
    const count = selectedStudents.size;
    const selectionBar = document.getElementById('selectionBar');
    
    if (count > 0) {
        selectionBar.innerHTML = `
            <span>${count} student${count > 1 ? 's' : ''} selected</span>
            <div class="selection-actions">
                <button onclick="exportSelectedReports()"><i class="fas fa-download"></i> Export</button>
                <button onclick="clearSelection()"><i class="fas fa-times"></i> Clear</button>
            </div>
        `;
        selectionBar.style.display = 'flex';
    } else {
        selectionBar.style.display = 'none';
    }
    
    // Update checkboxes
    document.querySelectorAll('.student-checkbox').forEach(cb => {
        cb.checked = selectedStudents.has(cb.dataset.studentId);
    });
}

function exportSelectedReports() {
    const students = Array.from(selectedStudents).map(id => 
        allStudents.find(s => s.id === id)
    ).filter(Boolean);
    
    const reportsData = {
        generated: new Date().toLocaleString(),
        count: students.length,
        students: students
    };
    
    const blob = new Blob([JSON.stringify(reportsData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bulk_student_reports_${Date.now()}.json`;
    link.click();
    
    showNotification(`Exported reports for ${students.length} students`, 'success');
}

// ============================================
// INITIALIZE STUDENT DATA
// ============================================

function initializeStudentData(studentsData) {
    allStudents = studentsData;
    filteredStudents = [...studentsData];
    loadStudents();
}

console.log('👥 Students JS Loaded');
