// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Semester selector functionality
function setupSemesterSelector(programPrefix) {
    const semesterBtns = document.querySelectorAll(`#${programPrefix} .semester-btn`);
    const semesterDetails = document.querySelectorAll(`#${programPrefix} .semester-details`);

    semesterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const semester = btn.getAttribute('data-semester');
            
            // Remove active class from all buttons and details
            semesterBtns.forEach(b => b.classList.remove('active'));
            semesterDetails.forEach(d => d.classList.remove('active'));
            
            // Add active class to clicked button and corresponding detail
            btn.classList.add('active');
            const targetDetail = document.getElementById(`${programPrefix}-sem-${semester}`);
            if (targetDetail) {
                targetDetail.classList.add('active');
            }
        });
    });
}

// Initialize semester selectors for both programs
setupSemesterSelector('bca');
setupSemesterSelector('it');

// Animation on scroll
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

// Observe all sections and cards
document.querySelectorAll('.program-section, .resources-section, .personal-section, .contact-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Observe course cards and resource categories
document.querySelectorAll('.course-card, .resource-category, .contact-item, .details-section').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelector('input[type="text"]:nth-of-type(2)').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Here you would typically send the data to a server
        // For now, we'll just show a success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--card-bg);
                border: 1px solid var(--primary-color);
                border-radius: 10px;
                padding: 1rem 1.5rem;
                z-index: 10000;
                animation: slideIn 0.3s ease;
                max-width: 300px;
            }
            
            .notification.success {
                border-color: var(--primary-color);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 1rem;
                color: var(--text-primary);
            }
            
            .notification i {
                font-size: 1.5rem;
                color: var(--primary-color);
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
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
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Resource link handling
document.querySelectorAll('.resource-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Simulate resource download or navigation
        const resourceName = link.textContent.trim();
        showNotification(`Loading ${resourceName}...`, 'info');
        
        // Here you would typically handle the actual resource download/navigation
        // For demonstration, we'll just show a notification
        setTimeout(() => {
            showNotification(`${resourceName} is ready!`, 'success');
        }, 1500);
    });
});

// Add hover effect to floating cards in hero section
document.querySelectorAll('.floating-card').forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.1) rotate(5deg)';
        card.style.boxShadow = '0 10px 30px rgba(0, 255, 136, 0.3)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1) rotate(0deg)';
        card.style.boxShadow = 'none';
    });
});

// Dynamic year in footer
const currentYear = new Date().getFullYear();
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    footerYear.innerHTML = footerYear.innerHTML.replace('2024', currentYear);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroAnimation = document.querySelector('.hero-animation');
    
    if (hero && heroAnimation) {
        const speed = 0.5;
        heroAnimation.style.transform = `translateY(${scrolled * speed}px)`;
    }
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Tab key navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus styles for keyboard navigation
const focusStyles = document.createElement('style');
focusStyles.textContent = `
    .keyboard-nav *:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyles);

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll event listeners
window.addEventListener('scroll', throttle(() => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}, 100));

// Error handling for resource links
document.querySelectorAll('.resource-link, .resource-item').forEach(link => {
    link.addEventListener('error', (e) => {
        console.error('Resource link error:', e);
        showNotification('Resource not available. Please try again later.', 'error');
    });
});

// Add print functionality
function addPrintFunctionality() {
    const printButton = document.createElement('button');
    printButton.innerHTML = '<i class="fas fa-print"></i> Print';
    printButton.className = 'btn btn-secondary';
    printButton.style.position = 'fixed';
    printButton.style.bottom = '20px';
    printButton.style.right = '20px';
    printButton.style.zIndex = '1000';
    
    printButton.addEventListener('click', () => {
        window.print();
    });
    
    document.body.appendChild(printButton);
}

// Initialize print functionality
addPrintFunctionality();

// Add print styles
const printStyles = document.createElement('style');
printStyles.textContent = `
    @media print {
        .navbar, .hamburger, .hero-animation, .contact-form, .social-links, .btn {
            display: none !important;
        }
        
        .hero {
            min-height: auto;
            padding: 50px 0;
        }
        
        .program-section, .resources-section, .personal-section, .contact-section {
            page-break-inside: avoid;
        }
        
        .course-card, .resource-category, .details-section {
            break-inside: avoid;
        }
        
        body {
            background: white !important;
            color: black !important;
        }
        
        .green-text {
            color: #00cc6a !important;
            -webkit-text-fill-color: #00cc6a !important;
        }
    }
`;
document.head.appendChild(printStyles);

// Add dark mode toggle (optional enhancement)
function addDarkModeToggle() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.style.position = 'fixed';
    darkModeToggle.style.bottom = '80px';
    darkModeToggle.style.right = '20px';
    darkModeToggle.style.zIndex = '1000';
    darkModeToggle.style.width = '50px';
    darkModeToggle.style.height = '50px';
    darkModeToggle.style.borderRadius = '50%';
    darkModeToggle.style.border = '2px solid var(--primary-color)';
    darkModeToggle.style.background = 'var(--card-bg)';
    darkModeToggle.style.color = 'var(--primary-color)';
    darkModeToggle.style.cursor = 'pointer';
    darkModeToggle.style.transition = 'all 0.3s ease';
    
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = darkModeToggle.querySelector('i');
        icon.className = document.body.classList.contains('light-mode') ? 'fas fa-sun' : 'fas fa-moon';
    });
    
    document.body.appendChild(darkModeToggle);
}

// Initialize dark mode toggle
addDarkModeToggle();

// Add light mode styles
const lightModeStyles = document.createElement('style');
lightModeStyles.textContent = `
    body.light-mode {
        --dark-bg: #f5f5f5;
        --darker-bg: #ffffff;
        --card-bg: #ffffff;
        --text-primary: #333333;
        --text-secondary: #666666;
        --border-color: #dddddd;
    }
    
    body.light-mode .navbar {
        background: rgba(255, 255, 255, 0.95) !important;
    }
    
    body.light-mode .course-card,
    body.light-mode .resource-category,
    body.light-mode .profile-card,
    body.light-mode .details-section,
    body.light-mode .contact-form {
        background: #ffffff;
        border-color: #dddddd;
    }
`;
document.head.appendChild(lightModeStyles);

// Initialize AOS (Animate On Scroll) alternative
function animateOnScroll() {
    const elements = document.querySelectorAll('.course-card, .resource-category, .contact-item, .details-section');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Run animation on scroll
window.addEventListener('scroll', throttle(animateOnScroll, 100));

// Initial animation check
animateOnScroll();

// Add smooth reveal animation for sections
const revealSections = () => {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionBottom = section.getBoundingClientRect().bottom;
        
        if (sectionTop < window.innerHeight && sectionBottom > 0) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
};

// Run reveal animation on scroll
window.addEventListener('scroll', throttle(revealSections, 100));

// Initial reveal check
revealSections();