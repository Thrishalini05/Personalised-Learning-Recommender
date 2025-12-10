// ============================================
// PERSONALIZED LEARNING RECOMMENDER - MAIN JS
// ============================================

// Data will be loaded from uploaded file
let appData = {
    students: [],
    analytics: {
        totalStudents: 0,
        avgScore: 0,
        totalSubjects: 0,
        topPerformers: 0
    },
    interestData: [],
    formatData: []
};

let isDataLoaded = false;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadInitialData();
    startAnimations();
});

function initializeApp() {
    console.log('🎓 Learning Recommender initialized');
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            // Check if target section is visible
            if (target) {
                const isVisible = target.style.display !== 'none';
                
                if (!isVisible) {
                    // If section is hidden, show upload modal instead
                    showNotification('Please upload a dataset first to view this section', 'info');
                    const uploadModal = document.getElementById('uploadModal');
                    if (uploadModal) {
                        uploadModal.style.display = 'flex';
                    }
                } else {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update active nav link
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                    });
                    this.classList.add('active');
                }
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Get Started Button - Open upload modal or process data
    const getStartedBtn = document.getElementById('getStartedBtn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            // If data is already loaded but not displayed, show it
            if (appData.students.length > 0 && !isDataLoaded) {
                showLoading();
                setTimeout(() => {
                    hideLoading();
                    loadUploadedData(appData);
                }, 1000);
            } else {
                // Otherwise, open upload modal
                const uploadModal = document.getElementById('uploadModal');
                if (uploadModal) {
                    uploadModal.style.display = 'flex';
                }
            }
        });
    }

    // View Demo Button (removed from HTML, but keeping handler for backwards compatibility)
    const viewDemoBtn = document.getElementById('viewDemoBtn');
    if (viewDemoBtn) {
        viewDemoBtn.addEventListener('click', () => {
            showLoading();
            setTimeout(() => {
                hideLoading();
                showNotification('Demo data loaded successfully!', 'success');
                loadDemoData();
            }, 2000);
        });
    }

    // Upload Button
    const uploadBtn = document.getElementById('uploadBtn');
    const uploadModal = document.getElementById('uploadModal');
    const closeModal = document.querySelector('.close');
    
    if (uploadBtn && uploadModal) {
        uploadBtn.addEventListener('click', () => {
            uploadModal.style.display = 'block';
        });
    }

    if (closeModal && uploadModal) {
        closeModal.addEventListener('click', () => {
            uploadModal.style.display = 'none';
        });
    }

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === uploadModal) {
            uploadModal.style.display = 'none';
        }
    });

    // File Upload
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const browseBtn = document.getElementById('browseBtn');

    if (browseBtn && fileInput) {
        browseBtn.addEventListener('click', () => {
            fileInput.click();
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
    }

    if (uploadArea) {
        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#667eea';
            uploadArea.style.background = 'rgba(102, 126, 234, 0.05)';
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = '#e5e7eb';
            uploadArea.style.background = 'transparent';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#e5e7eb';
            uploadArea.style.background = 'transparent';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFileUpload({ target: { files } });
            }
        });
    }

    // Search and Filter
    const studentSearch = document.getElementById('studentSearch');
    if (studentSearch) {
        studentSearch.addEventListener('input', filterStudents);
    }

    const interestFilter = document.getElementById('interestFilter');
    if (interestFilter) {
        interestFilter.addEventListener('change', filterStudents);
    }

    // Refresh Button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            refreshBtn.querySelector('i').style.animation = 'spin 1s linear';
            setTimeout(() => {
                refreshBtn.querySelector('i').style.animation = '';
                loadStudents();
                showNotification('Data refreshed!', 'success');
            }, 1000);
        });
    }

    // Download CSV Button
    const downloadCSVBtn = document.getElementById('downloadCSVBtn');
    if (downloadCSVBtn) {
        downloadCSVBtn.addEventListener('click', () => {
            downloadReportAsCSV();
        });
    }

    // Download JSON Button
    const downloadJSONBtn = document.getElementById('downloadJSONBtn');
    if (downloadJSONBtn) {
        downloadJSONBtn.addEventListener('click', () => {
            downloadReportAsJSON();
        });
    }

    // Analytics Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // Pagination
    setupPagination();
    
    // Print Dashboard Button
    const printDashboardBtn = document.getElementById('printDashboardBtn');
    if (printDashboardBtn) {
        printDashboardBtn.addEventListener('click', () => {
            window.print();
        });
    }
    
    // Upload New Dataset Button
    const uploadNewDataBtn = document.getElementById('uploadNewDataBtn');
    if (uploadNewDataBtn) {
        uploadNewDataBtn.addEventListener('click', () => {
            document.getElementById('fileInput').click();
        });
    }
    
    // Spark UI Button
    const sparkUIBtn = document.getElementById('sparkUIBtn');
    if (sparkUIBtn) {
        sparkUIBtn.addEventListener('click', () => {
            // Open local Spark UI Jobs page (where executed jobs are visible)
            const sparkJobsUrl = 'http://localhost:4040/jobs/';
            
            // First check if Spark UI is accessible by attempting a quick fetch
            fetch('http://localhost:4040/', { method: 'HEAD', mode: 'no-cors' })
                .then(() => {
                    // Spark UI is running, open the jobs page
                    window.open(sparkJobsUrl, '_blank');
                    showNotification('Opening Spark UI Jobs page...', 'success');
                })
                .catch(() => {
                    // Spark UI not running - show helpful message
                    showNotification('⚠️ Spark UI not running. Start it with: python start_spark_ui.py --run-jobs', 'warning');
                    // Try opening anyway in case it's a CORS issue
                    setTimeout(() => {
                        window.open(sparkJobsUrl, '_blank');
                    }, 1500);
                });
        });
    }
    
    // Analytics Modal Buttons
    const proceedAnalyticsBtn = document.getElementById('proceedAnalyticsBtn');
    const cancelAnalyticsBtn = document.getElementById('cancelAnalyticsBtn');
    const analyticsModal = document.getElementById('analyticsModal');
    
    if (proceedAnalyticsBtn) {
        proceedAnalyticsBtn.addEventListener('click', () => {
            analyticsModal.style.display = 'none';
            showLoading();
            showNotification(`Processing ${appData.students.length} students...`, 'success');
            setTimeout(() => {
                hideLoading();
                loadUploadedData(appData);
            }, 1000);
        });
    }
    
    if (cancelAnalyticsBtn) {
        cancelAnalyticsBtn.addEventListener('click', () => {
            analyticsModal.style.display = 'none';
            showNotification('Data loaded. Click "Get Started" to view dashboard.', 'info');
        });
    }
}

// ============================================
// DATA LOADING
// ============================================

function loadInitialData() {
    // Hide all data sections initially
    hideDataSections();
    console.log('⏳ Waiting for data upload...');
}

function loadUploadedData(data) {
    // Store the uploaded data
    appData = data;
    
    // Show all hidden sections
    showDataSections();
    
    // Wait for sections to be visible, then initialize charts
    setTimeout(() => {
        if (typeof initializeCharts === 'function') {
            initializeCharts();
        }
    }, 100);
    
    // Load the actual data
    updateKPIs();
    loadStudents();
    updateAnalyticsTable();
    updateMonthlyTrendTable();
    animateHeroStats();
    
    // Scroll to dashboard
    setTimeout(() => {
        document.querySelector('#dashboard').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

function updateKPIs() {
    const { totalStudents, avgScore, totalSubjects, topPerformers } = appData.analytics;
    
    // Update KPI values
    animateValue('kpiStudents', 0, totalStudents, 1000);
    animateValue('kpiAvgScore', 0, avgScore, 1000, true);
    animateValue('kpiSubjects', 0, totalSubjects, 1000);
    animateValue('kpiTopPerformers', 0, topPerformers, 1000);
}

function animateHeroStats() {
    const { totalStudents, avgScore } = appData.analytics;
    
    animateValue('totalStudents', 0, totalStudents, 2000);
    animateValue('totalRecommendations', 0, totalStudents * 3, 2000);
    animateValue('avgScore', 0, avgScore, 2000, true);
}

function animateValue(id, start, end, duration, isDecimal = false) {
    const element = document.getElementById(id);
    if (!element) return;
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
    }, 16);
}

// ============================================
// STUDENTS
// ============================================

let currentPage = 1;
const studentsPerPage = 6;
let filteredStudents = [];

function loadStudents() {
    const grid = document.getElementById('studentsGrid');
    if (!grid) return;
    
    if (!isDataLoaded || appData.students.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">📂 Please upload a dataset to view student information.</p>';
        return;
    }
    
    // Update filtered students if not set - use unique students only
    if (filteredStudents.length === 0 && appData.students.length > 0) {
        // Remove duplicates by student_id
        const uniqueStudents = [];
        const seenIds = new Set();
        appData.students.forEach(student => {
            if (!seenIds.has(student.id)) {
                seenIds.add(student.id);
                uniqueStudents.push(student);
            }
        });
        filteredStudents = uniqueStudents;
        console.log(`Loaded ${filteredStudents.length} unique students. First 3:`);
        filteredStudents.slice(0, 3).forEach((s, i) => {
            console.log(`  ${i+1}. ${s.name}: "${s.recommendedContent}"`);
        });
    }
    
    grid.innerHTML = '';
    
    const start = (currentPage - 1) * studentsPerPage;
    const end = start + studentsPerPage;
    const studentsToShow = filteredStudents.slice(start, end);
    
    if (studentsToShow.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">No students found matching your criteria.</p>';
        return;
    }
    
    studentsToShow.forEach((student, idx) => {
        // Debug: log first 3 students' recommendations
        if (currentPage === 1 && idx < 3) {
            console.log(`Card ${idx}: ${student.name} -> "${student.recommendedContent}"`);
        }
        const card = createStudentCard(student);
        grid.appendChild(card);
    });
    
    updatePagination();
}

function createStudentCard(student) {
    const card = document.createElement('div');
    card.className = 'student-card';
    
    const badgeClass = student.performanceLevel.includes('Excellent') ? 'badge-excellent' :
                       student.performanceLevel.includes('Good') ? 'badge-good' :
                       student.performanceLevel.includes('Average') ? 'badge-average' :
                       'badge-needs-improvement';
    
    card.innerHTML = `
        <div class="student-header">
            <div class="student-info">
                <h3>${student.name}</h3>
                <span class="student-id">${student.id}</span>
            </div>
            <span class="performance-badge ${badgeClass}">
                ${student.performanceLevel.split(' - ')[0]}
            </span>
        </div>
        
        <div class="student-details">
            <div class="detail-row">
                <span class="detail-label">Interest Area:</span>
                <span class="detail-value">${student.interestArea}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Average Score:</span>
                <span class="detail-value">${student.avgScore.toFixed(1)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Preferred Format:</span>
                <span class="detail-value">${student.preferredFormat}</span>
            </div>
        </div>
        
        <div class="student-recommendation">
            <h4>📚 Recommended Content</h4>
            <p>${student.recommendedContent}</p>
        </div>
    `;
    
    // Add animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
    
    return card;
}

function filterStudents() {
    if (!isDataLoaded || appData.students.length === 0) {
        showNotification('Please upload a dataset first', 'info');
        return;
    }
    
    const searchTerm = document.getElementById('studentSearch')?.value.toLowerCase() || '';
    const interestFilter = document.getElementById('interestFilter')?.value || '';
    
    filteredStudents = appData.students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm) ||
                            student.id.toLowerCase().includes(searchTerm);
        const matchesInterest = !interestFilter || student.interestArea === interestFilter;
        
        return matchesSearch && matchesInterest;
    });
    
    currentPage = 1;
    loadStudents();
}

// ============================================
// PAGINATION
// ============================================

function setupPagination() {
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                loadStudents();
                scrollToStudents();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                loadStudents();
                scrollToStudents();
            }
        });
    }
}

function updatePagination() {
    const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (pageNumbers) {
        pageNumbers.innerHTML = '';
        
        // Show 5 pages at a time, with dynamic range
        const maxPagesToShow = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
        let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
        
        // Adjust if we're near the end
        if (endPage - startPage + 1 < maxPagesToShow) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('div');
            pageBtn.className = 'page-number';
            if (i === currentPage) pageBtn.classList.add('active');
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => {
                currentPage = i;
                loadStudents();
                scrollToStudents();
            });
            pageNumbers.appendChild(pageBtn);
        }
    }
    
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages;
}

function scrollToStudents() {
    document.querySelector('#students').scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// ANALYTICS
// ============================================

function updateAnalyticsTable() {
    const tbody = document.querySelector('#performanceTable tbody');
    if (!tbody) return;
    
    if (!isDataLoaded || appData.interestData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 2rem; color: #999;">No data available</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    
    appData.interestData
        .sort((a, b) => b.avgScore - a.avgScore)
        .forEach(item => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td style="text-transform: capitalize; font-weight: 600;">${item.area}</td>
                <td><strong>${item.avgScore.toFixed(1)}</strong></td>
                <td>${item.students}</td>
                <td>
                    <span style="color: ${item.avgScore > 80 ? '#10b981' : item.avgScore > 70 ? '#f59e0b' : '#ef4444'}">
                        <i class="fas fa-${item.avgScore > 80 ? 'arrow-up' : item.avgScore > 70 ? 'minus' : 'arrow-down'}"></i>
                        ${item.avgScore > 80 ? 'High' : item.avgScore > 70 ? 'Medium' : 'Low'}
                    </span>
                </td>
            `;
        });
}

function updateMonthlyTrendTable() {
    const tbody = document.querySelector('#monthlyTrendTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    const monthlyData = [
        { month: 'June', avgScore: 72.5, change: 0 },
        { month: 'July', avgScore: 74.2, change: 1.7 },
        { month: 'August', avgScore: 76.8, change: 2.6 },
        { month: 'September', avgScore: 78.1, change: 1.3 },
        { month: 'October', avgScore: 79.5, change: 1.4 },
        { month: 'November', avgScore: 81.2, change: 1.7 }
    ];
    
    monthlyData.forEach(item => {
        const row = tbody.insertRow();
        const changeColor = item.change > 0 ? '#10b981' : item.change < 0 ? '#ef4444' : '#6b7280';
        const changeIcon = item.change > 0 ? 'arrow-up' : item.change < 0 ? 'arrow-down' : 'minus';
        
        row.innerHTML = `
            <td style="font-weight: 600;">${item.month}</td>
            <td><strong>${item.avgScore.toFixed(1)}%</strong></td>
            <td style="color: ${changeColor}; font-weight: 600;">
                ${item.change > 0 ? '+' : ''}${item.change.toFixed(1)}%
            </td>
            <td>
                <span style="color: ${changeColor}">
                    <i class="fas fa-${changeIcon}"></i>
                    ${item.change > 1.5 ? 'Excellent' : item.change > 0 ? 'Good' : item.change === 0 ? 'Stable' : 'Declining'}
                </span>
            </td>
        `;
    });
}

function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-tab') === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const activeTab = document.getElementById(`${tabName}-tab`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
}

// ============================================
// SHOW/HIDE DATA SECTIONS
// ============================================

function hideDataSections() {
    // Hide hero stats
    const heroStats = document.getElementById('heroStats');
    if (heroStats) {
        heroStats.style.display = 'none';
    }
    
    // Hide dashboard section
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.style.display = 'none';
    }
    
    // Hide students section
    const students = document.getElementById('students');
    if (students) {
        students.style.display = 'none';
    }
    
    // Hide analytics section
    const analytics = document.getElementById('analytics');
    if (analytics) {
        analytics.style.display = 'none';
    }
    
    console.log('🔒 Data sections hidden - awaiting upload');
}

function showDataSections() {
    // Show hero stats
    const heroStats = document.getElementById('heroStats');
    if (heroStats) {
        heroStats.style.display = 'flex';
    }
    
    // Show dashboard section
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.style.display = 'block';
    }
    
    // Show students section
    const students = document.getElementById('students');
    if (students) {
        students.style.display = 'block';
    }
    
    // Show analytics section
    const analytics = document.getElementById('analytics');
    if (analytics) {
        analytics.style.display = 'block';
    }
    
    // Show upload section
    const uploadSection = document.getElementById('upload-section');
    if (uploadSection) {
        uploadSection.style.display = 'block';
    }
    
    isDataLoaded = true;
    console.log('✅ All data sections now visible');
}

// ============================================
// FILE UPLOAD
// ============================================

function handleFileUpload(e) {
    const files = e.target.files;
    if (files.length === 0) return;
    
    const file = files[0];
    const fileName = file.name;
    const fileSize = (file.size / 1024).toFixed(2);
    
    console.log('📂 File selected:', fileName, `${fileSize} KB`);
    
    // Validate file type
    const validTypes = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'];
    if (!validTypes.includes(file.type) && !fileName.match(/\.(xlsx|xls|csv)$/)) {
        showNotification('Please upload a valid Excel or CSV file', 'error');
        return;
    }
    
    // Show loading
    showLoading();
    
    // Process the Excel file
    const reader = new FileReader();
    
    reader.onload = function(event) {
        try {
            if (typeof XLSX === 'undefined') {
                throw new Error('SheetJS library not loaded');
            }
            
            const data = new Uint8Array(event.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            
            // Parse the Excel sheets
            parseExcelData(workbook);
            
            hideLoading();
            document.getElementById('uploadModal').style.display = 'none';
            
            // Show analytics confirmation modal instead of confirm dialog
            const analyticsModal = document.getElementById('analyticsModal');
            if (analyticsModal) {
                analyticsModal.style.display = 'flex';
            }
            
        } catch (error) {
            hideLoading();
            showNotification('Error processing file: ' + error.message, 'error');
            console.error('File processing error:', error);
        }
    };
    
    reader.onerror = function() {
        hideLoading();
        showNotification('Error reading file', 'error');
    };
    
    reader.readAsArrayBuffer(file);
}

function parseExcelData(workbook) {
    console.log('📊 Parsing Excel data...');
    console.log('Available sheets:', workbook.SheetNames);
    
    // Parse Recommendations sheet
    if (workbook.SheetNames.includes('Recommendations')) {
        const recommendationsSheet = workbook.Sheets['Recommendations'];
        const recommendations = XLSX.utils.sheet_to_json(recommendationsSheet);
        console.log('✅ Parsed recommendations:', recommendations.length, 'records');
        
        // Map the data to our format and remove duplicates
        const studentsMap = new Map();
        recommendations.forEach((row, idx) => {
            const studentId = row.student_id || row.id || 'N/A';
            if (!studentsMap.has(studentId)) {
                const recContent = row.recommended_content || row.recommendedContent || 'No recommendation';
                // Debug log first 3 students
                if (idx < 3) {
                    console.log(`Student ${idx}: recommended_content = "${row.recommended_content}", recommendedContent = "${row.recommendedContent}", final = "${recContent}"`);
                }
                studentsMap.set(studentId, {
                    id: studentId,
                    name: row.name || 'Unknown',
                    interestArea: (row.interest_area || row.interestArea || 'general').toLowerCase(),
                    avgScore: parseFloat(row.avg_score || row.avgScore || 0),
                    performanceLevel: row.performance_level || row.performanceLevel || 'Average',
                    preferredFormat: (row.preferred_format || row.preferredFormat || 'article').toLowerCase(),
                    recommendedContent: recContent,
                    suggestedFormat: row.suggested_format || row.suggestedFormat || 'Various formats'
                });
            }
        });
        appData.students = Array.from(studentsMap.values());
        
        // Generate personalized recommendations for each student
        appData.students.forEach(student => {
            if (!student.recommendedContent || student.recommendedContent === 'No recommendation' || student.recommendedContent === 'General study materials') {
                student.recommendedContent = generatePersonalizedRecommendation(student);
            }
        });
        
        console.log('✅ Unique students:', appData.students.length);
        console.log('First 5 students with recommendations:');
        appData.students.slice(0, 5).forEach((s, i) => {
            console.log(`  ${i+1}. ${s.name} (${s.performanceLevel}, ${s.interestArea}): "${s.recommendedContent}"`);
        });
    } else {
        // Try to parse first sheet as student data
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(firstSheet);
        
        appData.students = data.map((row, index) => {
            const student = {
                id: row.student_id || row.id || `STU${String(index + 1).padStart(4, '0')}`,
                name: row.name || row.student_name || `Student ${index + 1}`,
                interestArea: (row.interest_area || row.interest || row.subject || 'general').toLowerCase(),
                avgScore: parseFloat(row.avg_score || row.score || row.average || 0),
                performanceLevel: row.performance_level || row.performance || determinePerformanceLevel(parseFloat(row.avg_score || row.score || 0)),
                preferredFormat: (row.preferred_format || row.format || 'article').toLowerCase(),
                recommendedContent: row.recommended_content || row.recommendation || '',
                suggestedFormat: row.suggested_format || row.format_suggestion || 'Various formats'
            };
            // Generate personalized recommendation if none exists
            if (!student.recommendedContent) {
                student.recommendedContent = generatePersonalizedRecommendation(student);
            }
            return student;
        });
    }
    
    // Parse Subject Analysis if available
    if (workbook.SheetNames.includes('Subject Analysis')) {
        const subjectSheet = workbook.Sheets['Subject Analysis'];
        const subjects = XLSX.utils.sheet_to_json(subjectSheet);
        console.log('✅ Parsed subject analysis:', subjects.length, 'records');
    }
    
    // Parse Interest Analysis if available
    if (workbook.SheetNames.includes('Interest Analysis')) {
        const interestSheet = workbook.Sheets['Interest Analysis'];
        const interests = XLSX.utils.sheet_to_json(interestSheet);
        console.log('✅ Parsed interest analysis:', interests.length, 'records');
        
        appData.interestData = interests.map(row => ({
            area: (row.interest_area || row.area || 'general').toLowerCase(),
            avgScore: parseFloat(row.avg_score || row.score || 0),
            students: parseInt(row.count || row.students || 0)
        }));
    }
    
    // Parse Format Distribution if available
    if (workbook.SheetNames.includes('Format Distribution')) {
        const formatSheet = workbook.Sheets['Format Distribution'];
        const formats = XLSX.utils.sheet_to_json(formatSheet);
        console.log('✅ Parsed format distribution:', formats.length, 'records');
        
        appData.formatData = formats.map(row => ({
            format: (row.preferred_format || row.format || 'article').toLowerCase(),
            count: parseInt(row.count || 0)
        }));
    }
    
    // Calculate analytics if not provided
    calculateAnalytics();
    
    // Initialize filtered students
    filteredStudents = [...appData.students];
    
    // Data is ready, but wait for user confirmation (handled in handleFileUpload)
}

function generatePersonalizedRecommendation(student) {
    const interestArea = student.interestArea || 'general';
    const performanceLevel = student.performanceLevel || '';
    const preferredFormat = student.preferredFormat || 'article';
    const score = student.avgScore || 0;
    
    // Format recommendations based on content type and performance level
    const formatsByLevel = {
        excellent: ['Video Course + Interactive Labs + Research Papers (PDF)', 'Live Workshops + eBook + GitHub Repository', 'Video Series + Documentation (PDF) + Coding Exercises'],
        good: ['Video Tutorials + eBook + Practice Projects', 'Interactive Course + PDF Guides + Quizzes', 'Video Lectures + Articles + Hands-on Labs'],
        average: ['Video Course + PDF Notes + Simple Exercises', 'Interactive Tutorials + Article Series + Worksheets', 'Video Lessons + eBook + Basic Projects'],
        needs: ['Video Basics + PDF Workbook + Step-by-step Guide', 'Interactive Lessons + Infographics (PDF) + Practice Sheets', 'Video Tutorials + Simple Articles + Guided Exercises']
    };
    
    // Interest-based content recommendations
    const contentByInterest = {
        'data science': {
            excellent: ['Advanced Machine Learning Specialization + Deep Learning Research Papers', 'TensorFlow Advanced Techniques + Kaggle Master Class', 'MLOps Engineering + Production ML Systems'],
            good: ['Python Data Science Bootcamp + Pandas/NumPy Mastery', 'Machine Learning A-Z Course + Real-world Projects', 'Data Visualization with Tableau + Power BI Certification'],
            average: ['Introduction to Data Science + Python Basics', 'Statistics for Data Science + Excel Analytics', 'SQL for Data Analysis + Database Fundamentals'],
            needs: ['Python Programming Fundamentals + Basic Statistics', 'Introduction to Data Analysis + Spreadsheet Basics', 'Math for Data Science + Programming Logic']
        },
        'machine learning': {
            excellent: ['Deep Learning Specialization (Andrew Ng) + Research Paper Implementation', 'Advanced Neural Networks + Computer Vision Mastery', 'Reinforcement Learning + AI Research Projects'],
            good: ['Machine Learning Specialization (Coursera) + Hands-on Projects', 'Practical Deep Learning + PyTorch/TensorFlow Course', 'ML Algorithms from Scratch + Model Optimization'],
            average: ['Introduction to Machine Learning + Supervised Learning Basics', 'Python for ML + Scikit-learn Tutorial', 'ML Fundamentals + Simple Classification Projects'],
            needs: ['Python Programming + Basic Math for ML', 'Introduction to AI Concepts + Logic Building', 'Statistics Fundamentals + Data Preprocessing']
        },
        'web development': {
            excellent: ['Full Stack Advanced Architecture + Microservices Design', 'React/Next.js Expert + Advanced TypeScript Patterns', 'Cloud Native Development + Kubernetes Mastery'],
            good: ['Full Stack Web Development Bootcamp + MERN Stack', 'Advanced JavaScript + React/Node.js Projects', 'Modern Web APIs + Database Design Patterns'],
            average: ['HTML/CSS/JavaScript Fundamentals + Responsive Design', 'Introduction to React + Basic Backend with Node.js', 'Web Development Basics + Simple Projects'],
            needs: ['HTML & CSS Basics + Web Design Fundamentals', 'JavaScript from Scratch + DOM Manipulation', 'Introduction to Web Technologies + First Website']
        },
        'mobile development': {
            excellent: ['Advanced iOS/Android Architecture + Cross-platform Mastery', 'React Native/Flutter Expert + Native Modules', 'Mobile App Performance + Advanced UI/UX Patterns'],
            good: ['iOS/Android Development Course + Flutter Framework', 'Mobile App Development Bootcamp + Real Projects', 'Cross-platform Development + API Integration'],
            average: ['Introduction to Mobile Development + Basic Apps', 'Flutter/React Native Basics + Simple UI Design', 'Mobile Programming Fundamentals + App Deployment'],
            needs: ['Programming Basics + Mobile Concepts Introduction', 'Introduction to App Development + UI Fundamentals', 'Basic Mobile Design + Getting Started with Flutter']
        },
        'cybersecurity': {
            excellent: ['Advanced Penetration Testing + Security Research', 'Ethical Hacking Expert + Bug Bounty Mastery', 'Security Architecture + Threat Modeling Advanced'],
            good: ['Ethical Hacking Course + Network Security Fundamentals', 'Cybersecurity Specialization + Hands-on Labs', 'Penetration Testing + Security Tools Mastery'],
            average: ['Introduction to Cybersecurity + Basic Network Security', 'Security Fundamentals + Common Vulnerabilities', 'Network Security Basics + Security Tools Introduction'],
            needs: ['Computer Networks Basics + Security Awareness', 'Introduction to Information Security + Safety Practices', 'Networking Fundamentals + Basic Security Concepts']
        },
        'cloud computing': {
            excellent: ['AWS/Azure/GCP Advanced Architecture + Multi-cloud Strategy', 'Cloud Security Expert + DevSecOps Mastery', 'Kubernetes Advanced + Cloud Native Architecture'],
            good: ['AWS/Azure Certification Prep + Cloud Architecture', 'Cloud Computing Specialization + DevOps Practices', 'Container Orchestration + Serverless Computing'],
            average: ['Introduction to Cloud Computing + AWS Basics', 'Cloud Fundamentals + Basic Services Overview', 'Getting Started with AWS/Azure + Simple Deployments'],
            needs: ['Cloud Concepts Introduction + Basic Terminology', 'Introduction to Web Services + Cloud Basics', 'Computer Networks + Cloud Computing Overview']
        },
        'artificial intelligence': {
            excellent: ['AI Research & Development + Advanced Neural Architectures', 'Natural Language Processing Expert + Transformer Models', 'Computer Vision Advanced + GANs/Diffusion Models'],
            good: ['AI/ML Specialization + Deep Learning Projects', 'Neural Networks & Deep Learning + TensorFlow/PyTorch', 'AI Applications Course + Real-world Implementations'],
            average: ['Introduction to Artificial Intelligence + Basic Concepts', 'AI Fundamentals + Simple ML Algorithms', 'Getting Started with AI + Python Programming'],
            needs: ['Programming Basics + Introduction to AI Concepts', 'Mathematics for AI + Logic Building', 'Python Fundamentals + Basic Algorithm Understanding']
        },
        'business analytics': {
            excellent: ['Advanced Business Intelligence + Predictive Analytics', 'Strategic Analytics + Big Data for Business', 'Data-Driven Decision Making + Advanced Modeling'],
            good: ['Business Analytics Course + Tableau/Power BI Mastery', 'Data Analysis for Business + Excel Advanced', 'Analytics Strategy + Dashboard Development'],
            average: ['Introduction to Business Analytics + Data Visualization', 'Excel for Business Analysis + Basic Statistics', 'Business Intelligence Basics + Reporting Tools'],
            needs: ['Excel Fundamentals + Basic Data Analysis', 'Introduction to Business Data + Spreadsheet Basics', 'Business Concepts + Simple Analytics Introduction']
        },
        'general': {
            excellent: ['Advanced Learning Strategies + Self-directed Research', 'Critical Thinking & Problem Solving + Innovation', 'Leadership Skills + Project Management Advanced'],
            good: ['General Study Resources + Interactive Learning Modules', 'Effective Study Techniques + Time Management', 'Academic Skills Development + Research Methods'],
            average: ['Study Skills Fundamentals + Basic Learning Strategies', 'Introduction to Effective Learning + Note-taking', 'Academic Basics + Organizational Skills'],
            needs: ['Basic Study Skills + Learning Foundations', 'Introduction to Learning Methods + Time Management Basics', 'Fundamental Academic Skills + Getting Started']
        }
    };
    
    // Determine performance category
    let perfCategory;
    if (score >= 90 || performanceLevel.toLowerCase().includes('excellent')) {
        perfCategory = 'excellent';
    } else if (score >= 80 || performanceLevel.toLowerCase().includes('good')) {
        perfCategory = 'good';
    } else if (score >= 70 || performanceLevel.toLowerCase().includes('average')) {
        perfCategory = 'average';
    } else {
        perfCategory = 'needs';
    }
    
    // Find matching interest area
    let interest = interestArea.toLowerCase();
    let recommendations = contentByInterest[interest] || contentByInterest['general'];
    
    // Get recommendations for this performance level
    let options = recommendations[perfCategory] || recommendations['average'];
    
    // Select a recommendation based on student ID (for consistency)
    const studentIdNum = parseInt(student.id.replace(/\D/g, '')) || 0;
    const selectedRec = options[studentIdNum % options.length];
    
    // Get format recommendation
    const formatOptions = formatsByLevel[perfCategory] || formatsByLevel['average'];
    const selectedFormat = formatOptions[studentIdNum % formatOptions.length];
    
    // Combine content and format
    return `${selectedRec}\n\n📦 Recommended Format: ${selectedFormat}`;
}

function determinePerformanceLevel(score) {
    if (score >= 90) return 'Excellent - Advanced Materials';
    if (score >= 80) return 'Good - Intermediate Materials';
    if (score >= 70) return 'Average - Basic Materials';
    return 'Needs Improvement - Foundational Materials';
}

function calculateAnalytics() {
    const students = appData.students;
    
    if (students.length === 0) {
        appData.analytics = {
            totalStudents: 0,
            avgScore: 0,
            totalSubjects: 0,
            topPerformers: 0
        };
        return;
    }
    
    // Calculate total students
    appData.analytics.totalStudents = students.length;
    
    // Calculate average score
    const totalScore = students.reduce((sum, s) => sum + s.avgScore, 0);
    appData.analytics.avgScore = parseFloat((totalScore / students.length).toFixed(1));
    
    // Count unique interest areas as subjects
    const uniqueInterests = [...new Set(students.map(s => s.interestArea))];
    appData.analytics.totalSubjects = uniqueInterests.length;
    
    // Count top performers (score >= 80)
    appData.analytics.topPerformers = students.filter(s => s.avgScore >= 80).length;
    
    // Generate interest data if not already parsed
    if (appData.interestData.length === 0) {
        const interestMap = {};
        students.forEach(s => {
            if (!interestMap[s.interestArea]) {
                interestMap[s.interestArea] = { total: 0, count: 0 };
            }
            interestMap[s.interestArea].total += s.avgScore;
            interestMap[s.interestArea].count += 1;
        });
        
        appData.interestData = Object.entries(interestMap).map(([area, data]) => ({
            area: area,
            avgScore: parseFloat((data.total / data.count).toFixed(1)),
            students: data.count
        }));
    }
    
    // Generate format data if not already parsed
    if (appData.formatData.length === 0) {
        const formatMap = {};
        students.forEach(s => {
            const format = s.preferredFormat;
            formatMap[format] = (formatMap[format] || 0) + 1;
        });
        
        appData.formatData = Object.entries(formatMap).map(([format, count]) => ({
            format: format,
            count: count
        }));
    }
    
    console.log('📊 Analytics calculated:', appData.analytics);
}

// ============================================
// UTILITIES
// ============================================

function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#667eea'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: 400px;
    `;
    
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function startAnimations() {
    // Add any additional animations here
    console.log('✨ Animations started');
}

// Add keyframe animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// DOWNLOAD REPORT FUNCTIONS
// ============================================

function downloadReportAsCSV() {
    if (!isDataLoaded || appData.students.length === 0) {
        showNotification('No data available to download. Please upload a dataset first.', 'error');
        return;
    }
    
    // Prepare comprehensive data for CSV export
    const students = appData.students;
    const analytics = appData.analytics;
    
    // CSV Headers
    let csv = 'Student Report - Personalized Learning Recommender\n\n';
    
    // Summary Statistics
    csv += 'SUMMARY STATISTICS\n';
    csv += `Total Students,${analytics.totalStudents}\n`;
    csv += `Average Score,${analytics.avgScore}\n`;
    csv += `Total Subjects,${analytics.totalSubjects}\n`;
    csv += `Top Performers,${analytics.topPerformers}\n\n`;
    
    // Student Details
    csv += 'STUDENT DETAILS\n';
    csv += 'ID,Name,Email,Score,Interest Area,Preferred Format,Recommended Content,Status\n';
    
    students.forEach(student => {
        const name = `"${student.name}"`;
        const email = student.email;
        const score = student.score;
        const interest = `"${student.interest}"`;
        const format = student.format;
        const content = `"${student.recommended}"`;
        const status = student.score >= 80 ? 'Excellent' : student.score >= 70 ? 'Good' : student.score >= 60 ? 'Average' : 'Needs Improvement';
        
        csv += `${student.id},${name},${email},${score},${interest},${format},${content},${status}\n`;
    });
    
    // Interest Area Performance
    csv += '\nINTEREST AREA PERFORMANCE\n';
    csv += 'Interest Area,Average Score,Number of Students\n';
    
    appData.interestData.forEach(item => {
        csv += `"${item.area}",${item.avgScore.toFixed(1)},${item.students}\n`;
    });
    
    // Learning Format Distribution
    csv += '\nLEARNING FORMAT PREFERENCES\n';
    csv += 'Format,Count,Percentage\n';
    
    const totalFormats = appData.formatData.reduce((sum, item) => sum + item.count, 0);
    appData.formatData.forEach(item => {
        const percentage = ((item.count / totalFormats) * 100).toFixed(1);
        csv += `${item.format},${item.count},${percentage}%\n`;
    });
    
    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `learning_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('CSV report downloaded successfully!', 'success');
}

function downloadReportAsJSON() {
    if (!isDataLoaded || appData.students.length === 0) {
        showNotification('No data available to download. Please upload a dataset first.', 'error');
        return;
    }
    
    // Prepare comprehensive data for JSON export
    const reportData = {
        metadata: {
            title: 'Personalized Learning Recommender - Student Report',
            generatedDate: new Date().toISOString(),
            version: '1.0.0',
            totalRecords: appData.students.length
        },
        summary: {
            totalStudents: appData.analytics.totalStudents,
            averageScore: appData.analytics.avgScore,
            totalSubjects: appData.analytics.totalSubjects,
            topPerformers: appData.analytics.topPerformers
        },
        students: appData.students.map(student => ({
            id: student.id,
            name: student.name,
            email: student.email,
            score: student.score,
            interestArea: student.interest,
            preferredFormat: student.format,
            recommendedContent: student.recommended,
            status: student.score >= 80 ? 'Excellent' : student.score >= 70 ? 'Good' : student.score >= 60 ? 'Average' : 'Needs Improvement',
            performanceLevel: student.score >= 90 ? 'A+' : student.score >= 80 ? 'A' : student.score >= 70 ? 'B' : student.score >= 60 ? 'C' : 'D'
        })),
        analytics: {
            interestAreaPerformance: appData.interestData.map(item => ({
                area: item.area,
                averageScore: parseFloat(item.avgScore.toFixed(1)),
                studentCount: item.students,
                performanceTier: item.avgScore >= 80 ? 'High' : item.avgScore >= 70 ? 'Medium' : 'Low'
            })),
            learningFormatPreferences: appData.formatData.map(item => {
                const total = appData.formatData.reduce((sum, f) => sum + f.count, 0);
                return {
                    format: item.format,
                    count: item.count,
                    percentage: parseFloat(((item.count / total) * 100).toFixed(1))
                };
            }),
            subjectPerformance: [
                { subject: 'Machine Learning', averageScore: 85.2 },
                { subject: 'Data Science', averageScore: 82.5 },
                { subject: 'Statistics', averageScore: 80.1 },
                { subject: 'Computer Science', averageScore: 78.9 },
                { subject: 'Mathematics', averageScore: 77.5 }
            ]
        },
        trends: {
            monthlyProgress: [
                { month: 'June', avgScore: 72.5, change: 0 },
                { month: 'July', avgScore: 74.2, change: 1.7 },
                { month: 'August', avgScore: 76.8, change: 2.6 },
                { month: 'September', avgScore: 78.1, change: 1.3 },
                { month: 'October', avgScore: 79.5, change: 1.4 },
                { month: 'November', avgScore: 81.2, change: 1.7 }
            ]
        }
    };
    
    // Download JSON
    const jsonString = JSON.stringify(reportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `learning_report_${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('JSON report downloaded successfully!', 'success');
}

// ============================================
// EXPORT
// ============================================

console.log('🎓 Learning Recommender Main JS Loaded');
