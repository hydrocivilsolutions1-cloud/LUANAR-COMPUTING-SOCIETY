// Load JSON data
let societyData = null;

// Initialize Supabase
const supabaseUrl = 'https://ntaweawytrznoyjypkuq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50YXdlYXd5dHJ6bm95anlwa3VxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkzMDQ0OTUsImV4cCI6MjA4NDg4MDQ5NX0.LkMC12KqCCVrca_Q8yfiWYpnhgyBA6F9oE11H52aSBo';
let supabaseClient = null;

function getSupabaseClient() {
    if (supabaseClient) return supabaseClient;
    if (window.supabase) {
        supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
        return supabaseClient;
    }
    return null;
}

// Initialize global components
document.addEventListener('DOMContentLoaded', () => {
    supabaseClient = getSupabaseClient();
    initializeCodeBackground();
    initializeNavigation();
    initializeContactForm();
    initializeQuestionBox();
    initializeCountdown();
    initializeTypingEffect();
});

// Fetch data from JSON file
fetch('Data.json')
    .then(response => response.json())
    .then(data => {
        societyData = data;
        initializePageContent();
    })
    .catch(error => console.error('Error loading data:', error));

// Initialize page-specific content
function initializePageContent() {
    initializeCodeDisplays();
    populateFocusAreas();
    populateEligibilityCriteria();
    initializeScrollAnimations();
}

// Animated Code Background
function initializeCodeBackground() {
    const codeBackground = document.getElementById('code-background');
    if (!codeBackground) return;

    codeBackground.innerHTML = '';

    const sourceCode = `import time
import random
from smart_agriculture import SensorNetwork, DroneFleet

class AgriTechSystem:
    def __init__(self):
        self.sensors = SensorNetwork()
        self.drones = DroneFleet()
        self.status = "INITIALIZING"

    def monitor_crops(self):
        print("Scanning fields...")
        data = self.sensors.collect_data()
        
        if data.moisture < 30:
            self.irrigate(data.location)
        
        if data.pest_detected:
            self.drones.dispatch(data.location)

    def irrigate(self, location):
        print(f"Irrigating sector {location}")
        # Optimization algorithm
        efficiency = self.calculate_efficiency()
        return True

    def analyze_yield(self):
        # AI Prediction Model
        history = self.load_history()
        prediction = self.ai_model.predict(history)
        return prediction

# Main execution loop
system = AgriTechSystem()
while True:
    system.monitor_crops()
    system.analyze_yield()
    time.sleep(60)`;

    const lines = sourceCode.split('\n');
    let lineIndex = 0;
    let charIndex = 0;
    let currentLine = null;

    const cursor = document.createElement('span');
    cursor.style.display = 'inline-block';
    cursor.style.width = '8px';
    cursor.style.height = '15px';
    cursor.style.backgroundColor = '#00bcd4';
    cursor.style.verticalAlign = 'text-bottom';
    cursor.style.marginLeft = '2px';
    cursor.style.animation = 'blink 1s infinite';

    function type() {
        if (lineIndex >= lines.length) {
            lineIndex = 0;
            codeBackground.innerHTML = '';
        }

        if (!currentLine) {
            currentLine = document.createElement('div');
            currentLine.style.whiteSpace = 'pre';
            currentLine.style.minHeight = '20px';
            currentLine.style.paddingLeft = '20px';
            codeBackground.appendChild(currentLine);
            currentLine.appendChild(cursor);
            
            if (codeBackground.scrollHeight > codeBackground.clientHeight) {
                codeBackground.scrollTop = codeBackground.scrollHeight;
            }
        }

        const lineContent = lines[lineIndex];

        if (charIndex < lineContent.length) {
            currentLine.insertBefore(document.createTextNode(lineContent[charIndex]), cursor);
            charIndex++;
            setTimeout(type, Math.random() * 30 + 20);
        } else {
            if (cursor.parentNode === currentLine) {
                currentLine.removeChild(cursor);
            }
            currentLine.innerHTML = syntaxHighlight(currentLine.textContent);
            lineIndex++;
            charIndex = 0;
            currentLine = null;
            setTimeout(type, 100);
        }
    }

    type();
}

// Navigation Toggle
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 14, 39, 0.98)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.borderBottom = '1px solid rgba(0, 188, 212, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 14, 39, 0.95)';
            navbar.style.backdropFilter = 'blur(5px)';
            navbar.style.borderBottom = 'none';
        }
    });
}

// Syntax Highlighting for Code Displays
function syntaxHighlight(code) {
    const keywords = ['class', 'def', 'import', 'from', 'return', 'if', 'while', 'for', 'in'];
    const functions = ['__init__', 'transform_agriculture', 'learn', 'create', 'impact', 'build_future', 'monitor_crops', 'collect_data', 'irrigate', 'dispatch', 'calculate_efficiency', 'analyze_yield', 'load_history', 'predict'];
    
    let highlighted = code;
    
    // Highlight keywords
    keywords.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'g');
        highlighted = highlighted.replace(regex, `<span style="color: #c678dd">${keyword}</span>`);
    });
    
    // Highlight function names
    functions.forEach(func => {
        const regex = new RegExp(`\\b${func}\\b`, 'g');
        highlighted = highlighted.replace(regex, `<span style="color: #61afef">${func}</span>`);
    });
    
    // Highlight strings
    highlighted = highlighted.replace(/'([^']*)'/g, '<span style="color: #98c379">\'$1\'</span>');
    highlighted = highlighted.replace(/"([^"]*)"/g, '<span style="color: #98c379">"$1"</span>');
    
    // Highlight comments
    highlighted = highlighted.replace(/#(.*)$/gm, '<span style="color: #5c6370">#$1</span>');
    
    // Highlight numbers
    highlighted = highlighted.replace(/\b(\d+)\b/g, '<span style="color: #d19a66">$1</span>');
    
    return highlighted;
}

// Initialize Code Displays
function initializeCodeDisplays() {
    if (!societyData) return;
    
    const heroCode = document.getElementById('heroCode');
    const aboutCode = document.getElementById('aboutCode');
    
    if (heroCode && societyData.codeExamples.hero) {
        typeCode(heroCode, societyData.codeExamples.hero, 30);
    }
    
    if (aboutCode && societyData.codeExamples.about) {
        aboutCode.innerHTML = syntaxHighlight(societyData.codeExamples.about);
    }
}

// Typing Effect for Code
function typeCode(element, code, speed) {
    let i = 0;
    let currentCode = '';
    
    function type() {
        if (i < code.length) {
            currentCode += code.charAt(i);
            element.innerHTML = syntaxHighlight(currentCode) + '<span style="border-right: 2px solid #00bcd4; animation: blink 1s infinite;">&nbsp;</span>';
            i++;
            setTimeout(type, speed);
        } else {
            element.innerHTML = syntaxHighlight(currentCode);
        }
    }
    
    type();
}

// Populate Focus Areas
function populateFocusAreas() {
    if (!societyData) return;
    
    const focusGrid = document.getElementById('focusGrid');
    
    societyData.focusAreas.forEach((area, index) => {
        const card = document.createElement('div');
        card.className = 'focus-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            ${area.icon ? `<div class="focus-icon">${area.icon}</div>` : ''}
            <h3 class="focus-title">${area.title}</h3>
            <p class="focus-description">${area.description}</p>
        `;
        focusGrid.appendChild(card);
    });
}

// Populate Eligibility Criteria
function populateEligibilityCriteria() {
    if (!societyData) return;
    
    const criteriaGrid = document.getElementById('criteriaGrid');
    
    societyData.eligibilityCriteria.forEach((criteria, index) => {
        const item = document.createElement('div');
        item.className = 'criteria-item';
        item.style.animationDelay = `${index * 0.1}s`;
        item.innerHTML = `
            ${criteria.icon ? `<div class="criteria-icon">${criteria.icon}</div>` : ''}
            <div class="criteria-text">${criteria.text}</div>
        `;
        criteriaGrid.appendChild(item);
    });
}

// Contact Form Handler
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const year = document.getElementById('year').value;
        const programme = document.getElementById('programme').value;
        const message = document.getElementById('message').value;
        const projectImages = document.getElementById('projectImages').files;

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;

        try {
            // Construct the email body
            const subject = encodeURIComponent(`LCS Application: ${name}`);
            const body = encodeURIComponent(
                `Full Name: ${name}\n` +
                `Email: ${email}\n` +
                `Year: ${year}\n` +
                `Programme: ${programme}\n` +
                `Has Project Images: ${projectImages.length > 0 ? "Yes" : "No"}\n\n` +
                `Why join:\n${message}`
            );

            // Open user's email client
            const mailtoUrl = `mailto:lcomputingsociety@gmail.com?subject=${subject}&body=${body}`;
            window.location.href = mailtoUrl;

            showNotification('Opening your email client to send application...', 'success');
            contactForm.reset();
        } catch (error) {
            console.error('Error submitting application:', error);
            showNotification('Failed to submit application. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

// Question Box Handler
function initializeQuestionBox() {
    const askBtn = document.getElementById('askWhatsappBtn');
    const questionInput = document.getElementById('quickQuestion');

    if (!askBtn || !questionInput) return;

    askBtn.addEventListener('click', () => {
        const question = questionInput.value.trim();
        if (!question) {
            showNotification('Please type a question first', 'info');
            return;
        }

        const whatsappMessage = `*Question for LCS:*%0A${encodeURIComponent(question)}`;
        const whatsappUrl = `https://wa.me/265995437176?text=${whatsappMessage}`;
        
        window.open(whatsappUrl, '_blank');
        questionInput.value = '';
    });
}

// Countdown Timer
function initializeCountdown() {
    const applicationStatus = document.getElementById('applicationStatus');
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;
    
    // Set dates
    const openDate = new Date('2026-02-28T06:00:00').getTime();
    const closeDate = new Date('2026-03-02T18:00:00').getTime();

    function updateStatus() {
        const now = new Date().getTime();

        if (now < openDate) {
            // Before opening time
            const distance = openDate - now;
            if (applicationStatus) {
                applicationStatus.style.display = 'block';
                const statusText = applicationStatus.querySelector('p');
                if (statusText) statusText.textContent = "Applications open on 28 February at 06:00 AM (CAT).";
            }
            if (contactForm) contactForm.style.display = 'none';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.5';
                submitBtn.style.cursor = 'not-allowed';
                submitBtn.innerHTML = '<span>Portal Closed (Opens 28 Feb)</span>';
            }
            updateCountdownUI(distance);
        } else if (now >= openDate && now < closeDate) {
            // Portal is open
            const distance = closeDate - now;
            if (applicationStatus) {
                applicationStatus.style.display = 'block';
                const statusText = applicationStatus.querySelector('p');
                if (statusText) statusText.textContent = "Applications are now OPEN! Portal closes 2 March at 18:00 (CAT).";
            }
            if (contactForm) contactForm.style.display = 'block';
            if (submitBtn && submitBtn.disabled) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
                submitBtn.innerHTML = '<span>Submit Application</span>';
                showNotification('The application portal is now OPEN!', 'success');
            }
            updateCountdownUI(distance);
        } else {
            // After closing time
            if (applicationStatus) {
                applicationStatus.style.display = 'block';
                const statusText = applicationStatus.querySelector('p');
                if (statusText) statusText.textContent = "Applications are now closed.";
            }
            if (contactForm) contactForm.style.display = 'none';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.5';
                submitBtn.style.cursor = 'not-allowed';
                submitBtn.innerHTML = '<span>Portal Closed (Ended)</span>';
            }
            updateCountdownUI(0);
        }
    }

    function updateCountdownUI(distance) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (document.getElementById('days')) document.getElementById('days').textContent = days.toString().padStart(2, '0');
        if (document.getElementById('hours')) document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        if (document.getElementById('minutes')) document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        if (document.getElementById('seconds')) document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }

    // Run every second
    updateStatus();
    setInterval(updateStatus, 1000);
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary-green)' : 'var(--primary-cyan)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.focus-card, .criteria-item, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Typing Effect for Title
function initializeTypingEffect() {
    const titleLines = document.querySelectorAll('.title-line');
    
    titleLines.forEach((line, index) => {
        line.style.animationDelay = `${index * 0.2}s`;
    });
}

// Particle Effect on Hover
document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', (e) => {
            createParticles(e.currentTarget);
        });
    }
});

function createParticles(element) {
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 5px;
            height: 5px;
            background: var(--primary-cyan);
            border-radius: 50%;
            pointer-events: none;
            animation: particleFade 1s ease forwards;
        `;
        
        const rect = element.getBoundingClientRect();
        particle.style.left = `${rect.left + Math.random() * rect.width}px`;
        particle.style.top = `${rect.top + Math.random() * rect.height}px`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes particleFade {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-50px) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Smooth Scroll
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

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Initialize counters when in viewport
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const value = entry.target.querySelector('.stat-value');
            if (value && !value.dataset.animated) {
                const target = value.textContent.trim();
                if (target !== '∞') {
                    animateCounter(value, parseInt(target));
                    value.dataset.animated = 'true';
                }
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(item => {
    statObserver.observe(item);
});

// Easter Egg: Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    const colors = ['#00bcd4', '#4caf50', '#9c27b0', '#ff9800'];
    let colorIndex = 0;
    
    const interval = setInterval(() => {
        document.body.style.filter = `hue-rotate(${colorIndex * 90}deg)`;
        colorIndex = (colorIndex + 1) % 4;
    }, 500);
    
    showNotification('Easter Egg Activated! Press ESC to deactivate.', 'success');
    
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            clearInterval(interval);
            document.body.style.filter = 'none';
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    
    document.addEventListener('keydown', escapeHandler);
}

// Console Message
console.log(`
%c╔═══════════════════════════════════════════════╗
║  LUANAR Computing Society                     ║
║  Where Computing Meets Sustainable Agriculture║
║  Join us: 0995 437 176 / 0887 942 211         ║
╚═══════════════════════════════════════════════╝
`, 'color: #00bcd4; font-size: 14px; font-family: monospace;');

console.log('%cInterested in joining? Contact us!', 'color: #4caf50; font-size: 16px; font-weight: bold;');