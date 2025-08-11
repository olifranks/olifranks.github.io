// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the portfolio
    initPortfolio();
});

// Initialize Portfolio Function
function initPortfolio() {
    // Get navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    
    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            contentSections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get the target section
            const targetSection = this.getAttribute('data-section');
            
            // Show the target section
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });
    
    // Handle CV download button
    const cvButton = document.querySelector('.cta-button');
    if (cvButton) {
        cvButton.addEventListener('click', function() {
            downloadCV();
        });
    }
    
    // Add smooth scrolling for anchor links
    addSmoothScrolling();
    
    // Add scroll animations
    addScrollAnimations();
    
    // Initialize typing effect for hero name
    initTypingEffect();
}

// Download CV Function
function downloadCV() {
    // Create a sample CV content (you can replace this with your actual CV)
    const cvContent = `MICHAEL TRAN
SENIOR GAME DEVELOPER

PROFESSIONAL SUMMARY
Senior game developer with 10 years of experience using Unity and C#. Built and shipped 8+ titles across PC, console, mobile, and WebGL. Focused on gameplay systems, custom tools, AI behavior, and blockchain features. Improved development speed, optimized performance, and contributed to systems used by over 1 million players. Comfortable working across disciplines and mentoring others.

TECHNICAL SKILLS
• 	Programming Languages: C/C++, C#, Python, Java, JavaScript
•	Game Engines: Unity, Cocos2d-x
•	Technologies: Blockchain, AI/ML, VR/AR
•	APIs & Frameworks: REST APIs, Web3.js, PlayFab
•	Tools: Git, Visual Studio, Unity Editor
•	Platforms: PC, PS4/5 Mobile, Console, WebGL, VR
•	Workflow: Git Version Control, DevOps CI/CD pipeline

EXPERIENCE
Senior Game Developer | Juego Studio | 2021 - Present
•	Designed and implemented core systems for 4 Unity games, 3 of which included blockchain features.
•	Created 12+ in-editor tools used by design teams, reducing implementation time by 40%.
•	Integrated NFT inventory, token-based progression, and wallet login for games serving over 200,000 users.
•	Applied ML-Agents to train AI, increasing player engagement by 25%.
•	Reduced WebGL memory use by 30% and startup time by 20% through profiling and asset management.
•	Conducted 200+ code reviews and mentored 3 developers, helping standardize development workflows.

Game Developer | Thekla, Inc. | 2018 - 2021
•	Built puzzle and event systems for a first-person exploration game with over 100 puzzle rooms.
•	Developed 6 internal tools that cut level production time by 50%.
•	Decreased CPU load by 25% by streamlining rendering and logic processes.
•	Resolved 40+ platform-specific issues for console certification (PS4, Xbox One).
•	Maintained stable builds across development, integrating daily feedback from QA and design.

Junior Game Developer | Startup Gaming Company | 2013 - 2017
•	Built gameplay and dialogue systems for Oxenfree and Afterparty, reaching 1M+ players.
•	Managed custom branching dialogue engine with over 8,000 script lines.
•	Released 3 patches within 48 hours post-launch to address critical bugs across platforms.
•	Made 4 Unity tools for writers to build and test conversations, reducing handoffs between teams.
•	Supported deployment and optimization for PC, Xbox, and Switch platforms.

PROJECTS
Cyberpunk Adventure - Open-world RPG with AI-driven NPCs and blockchain-based economy
Mobile Strategy Game - Cross-platform strategy game with real-time multiplayer
VR Racing Simulator - Immersive VR racing game with realistic physics

EDUCATION
Bachelor's Degree in Computer Science
Game Development Certification

CONTACT
Email: ofranks535@gmail.com
Phone: +1 (408) 555-3098
Location: Santa Clara St, CA`;

    // Create blob and download
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Michael_Tran_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    // Show success message
    showNotification('CV downloaded successfully!', 'success');
}

// Smooth Scrolling Function
function addSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll Animations Function
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.skill-card, .project-card, .timeline-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Typing Effect Function
function initTypingEffect() {
    const heroName = document.querySelector('.hero-name');
    if (!heroName) return;
    
    const text = heroName.textContent;
    heroName.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroName.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
}

// Notification Function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#2C7A7B' : '#e74c3c'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        font-weight: 500;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add hover effects for skill cards
document.addEventListener('DOMContentLoaded', function() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add smooth transitions for project cards
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(44, 122, 123, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
        });
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    const activeSection = document.querySelector('.content-section.active');
    const navLinks = document.querySelectorAll('.nav-link');
    const currentActiveIndex = Array.from(navLinks).findIndex(link => link.classList.contains('active'));
    
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (currentActiveIndex + 1) % navLinks.length;
        navLinks[nextIndex].click();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = currentActiveIndex === 0 ? navLinks.length - 1 : currentActiveIndex - 1;
        navLinks[prevIndex].click();
    }
});

// Add touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        const navLinks = document.querySelectorAll('.nav-link');
        const currentActiveIndex = Array.from(navLinks).findIndex(link => link.classList.contains('active'));
        
        if (diff > 0) {
            // Swipe left - next section
            const nextIndex = (currentActiveIndex + 1) % navLinks.length;
            navLinks[nextIndex].click();
        } else {
            // Swipe right - previous section
            const prevIndex = currentActiveIndex === 0 ? navLinks.length - 1 : currentActiveIndex - 1;
            navLinks[prevIndex].click();
        }
    }
}

