// Navigation functionality
const sidebarLinks = document.querySelectorAll('.sidebar-link');
const sections = document.querySelectorAll('.section');
const mobileToggle = document.getElementById('mobileToggle');
const sidebar = document.getElementById('sidebar');

// Handle section navigation
function navigateToSection(sectionId) {
    // Remove active class from all sections and links
    sections.forEach(section => section.classList.remove('active'));
    sidebarLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to target section and corresponding link
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    const targetLink = document.querySelector(`[data-section="${sectionId}"]`);
    if (targetLink) {
        targetLink.classList.add('active');
    }
    
    // Scroll to top of main content
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}

// Add click event to sidebar links
sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('data-section');
        navigateToSection(sectionId);
        
        // Update URL hash
        window.location.hash = sectionId;
    });
});

// Mobile menu toggle
mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = mobileToggle.querySelectorAll('span');
    if (sidebar.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
            sidebar.classList.remove('active');
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
});

// Handle initial hash in URL
window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        navigateToSection(hash);
    } else {
        navigateToSection('home');
    }
});

// Handle browser back/forward
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        navigateToSection(hash);
    }
});

// Code toggle functionality
function toggleCode(button) {
    const codeBlock = button.nextElementSibling;
    if (codeBlock.style.display === 'none' || codeBlock.style.display === '') {
        codeBlock.style.display = 'block';
        button.textContent = button.textContent.replace('Show', 'Hide');
    } else {
        codeBlock.style.display = 'none';
        button.textContent = button.textContent.replace('Hide', 'Show');
    }
}

// Solution toggle functionality
function showSolution(solutionId) {
    const solution = document.getElementById(solutionId);
    const button = event.target;
    
    if (solution.style.display === 'none' || solution.style.display === '') {
        solution.style.display = 'block';
        button.textContent = 'Hide Solution';
        button.style.background = '#6c757d';
    } else {
        solution.style.display = 'none';
        button.textContent = 'Show Solution';
        button.style.background = '#28a745';
    }
}

// Quiz functionality - highlight selected answer
document.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', function() {
        // Remove highlight from siblings
        const parent = this.parentElement;
        parent.querySelectorAll('.quiz-option').forEach(opt => {
            opt.style.background = '';
            opt.style.borderLeft = 'none';
        });
        
        // Highlight selected option
        this.style.background = '#e7f5ff';
        this.style.borderLeft = '4px solid #0066cc';
    });
});

// Checklist functionality - persist checked state
const checklistItems = document.querySelectorAll('.checklist-item input[type="checkbox"]');
checklistItems.forEach((checkbox, index) => {
    // Load saved state
    const savedState = localStorage.getItem(`checklist-${index}`);
    if (savedState === 'true') {
        checkbox.checked = true;
    }
    
    // Save state on change
    checkbox.addEventListener('change', function() {
        localStorage.setItem(`checklist-${index}`, this.checked);
        
        // Add celebration effect when checked
        if (this.checked) {
            this.parentElement.style.transition = 'all 0.3s';
            this.parentElement.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.parentElement.style.transform = 'scale(1)';
            }, 200);
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.5s, transform 0.5s';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.info-card, .question-card, .process-card, .priority-card, .resource-card').forEach(card => {
    observer.observe(card);
});

// Progress indicator for study roadmap
const roadmapPhases = document.querySelectorAll('.roadmap-phase');
roadmapPhases.forEach((phase, index) => {
    phase.addEventListener('click', () => {
        const isExpanded = phase.classList.contains('expanded');
        
        // Remove expanded from all
        roadmapPhases.forEach(p => p.classList.remove('expanded'));
        
        // Toggle current
        if (!isExpanded) {
            phase.classList.add('expanded');
        }
    });
});

// Print functionality for study materials
function printSection() {
    window.print();
}

// Search functionality (basic)
let searchTimeout;
function searchContent(query) {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        if (query.length < 3) return;
        
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            const text = section.textContent.toLowerCase();
            if (text.includes(query.toLowerCase())) {
                section.style.display = 'block';
            }
        });
    }, 300);
}

// Dark mode toggle (optional enhancement)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode preference
window.addEventListener('load', () => {
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === 'true') {
        document.body.classList.add('dark-mode');
    }
});

// Timer functionality for practice questions
let timerInterval;
let timerSeconds = 0;

function startTimer() {
    timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    stopTimer();
    timerSeconds = 0;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    const timerElement = document.getElementById('timer-display');
    if (timerElement) {
        timerElement.textContent = display;
    }
}

// Export progress functionality
function exportProgress() {
    const checkedItems = [];
    checklistItems.forEach((checkbox, index) => {
        if (checkbox.checked) {
            checkedItems.push(index);
        }
    });
    
    const progressData = {
        checkedItems,
        date: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(progressData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'citibank-prep-progress.json';
    link.click();
    
    URL.revokeObjectURL(url);
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Implement search modal
    }
    
    // Arrow keys for navigation between sections
    if (e.altKey) {
        const currentSection = document.querySelector('.section.active');
        if (e.key === 'ArrowRight') {
            const nextLink = document.querySelector('.sidebar-link.active').nextElementSibling;
            if (nextLink) nextLink.click();
        } else if (e.key === 'ArrowLeft') {
            const prevLink = document.querySelector('.sidebar-link.active').previousElementSibling;
            if (prevLink) prevLink.click();
        }
    }
});

// Scroll progress indicator
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        progressBar.style.width = scrolled + '%';
    }
});

// Console welcome message
console.log('%c🎯 Citibank Interview Prep Guide', 'color: #003d82; font-size: 20px; font-weight: bold;');
console.log('%cGood luck with your preparation! 🚀', 'color: #0066cc; font-size: 14px;');
console.log('%cBuilt for SRMIST Chennai students', 'color: #6c757d; font-size: 12px;');

// Analytics - track section views (privacy-friendly, no external services)
function trackSectionView(sectionId) {
    const views = JSON.parse(localStorage.getItem('sectionViews') || '{}');
    views[sectionId] = (views[sectionId] || 0) + 1;
    localStorage.setItem('sectionViews', JSON.stringify(views));
}

// Track when sections are viewed
sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
        const sectionId = link.getAttribute('data-section');
        trackSectionView(sectionId);
    });
});

// Show study stats
function showStudyStats() {
    const views = JSON.parse(localStorage.getItem('sectionViews') || '{}');
    const totalViews = Object.values(views).reduce((sum, count) => sum + count, 0);
    
    console.log('📊 Your Study Stats:');
    console.log(`Total section views: ${totalViews}`);
    console.log('Section breakdown:', views);
}

// Add notification for extended study sessions
let studyStartTime = Date.now();
setInterval(() => {
    const studyDuration = Math.floor((Date.now() - studyStartTime) / 1000 / 60);
    if (studyDuration > 0 && studyDuration % 30 === 0) {
        console.log(`⏰ You've been studying for ${studyDuration} minutes. Take a break! 💪`);
    }
}, 60000); // Check every minute

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Interview Prep Guide loaded successfully!');
});