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

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Download button handler
const downloadBtn = document.getElementById('downloadBtn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create a modal or alert since download isn't ready
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 8px;
                max-width: 400px;
                text-align: center;
                box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            ">
                <h3 style="color: #2c3e50; margin-bottom: 1rem;">Coming Soon!</h3>
                <p style="margin-bottom: 1.5rem;">The TRAH APK download will be available soon. Please check back later or contact us for updates.</p>
                <button id="closeModal" style="
                    background: #e74c3c;
                    color: white;
                    border: none;
                    padding: 0.5rem 2rem;
                    border-radius: 4px;
                    cursor: pointer;
                    font-weight: 600;
                ">Close</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        document.getElementById('closeModal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    });
}

// Add active class to current page in navigation
const currentPage = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Scroll to top button functionality
const scrollTopBtn = document.createElement('div');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .privacy-item, .contact-item, .info-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Update copyright year automatically
const currentYear = new Date().getFullYear();
const yearElements = document.querySelectorAll('.current-year');
yearElements.forEach(el => {
    el.textContent = currentYear;
});

// Add active section highlighting in navigation
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add('active-section');
        } else {
            document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.remove('active-section');
        }
    });
});

// Add loading animation for page transitions
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Make policy lists more interactive
document.querySelectorAll('.policy-list li').forEach(li => {
    li.style.cursor = 'pointer';
    li.addEventListener('mouseenter', () => {
        li.style.backgroundColor = '#f5f5f5';
        li.style.paddingLeft = '2.5rem';
    });
    li.addEventListener('mouseleave', () => {
        li.style.backgroundColor = 'transparent';
        li.style.paddingLeft = '2rem';
    });
});

// Print-friendly styles
const printStyle = document.createElement('style');
printStyle.textContent = `
    @media print {
        .navbar, .footer, .hero-buttons, .download-buttons, .scroll-top {
            display: none !important;
        }
        
        body {
            font-size: 12pt;
            line-height: 1.5;
        }
        
        .policy-container {
            margin: 0 !important;
            padding: 0 !important;
            max-width: 100% !important;
        }
        
        .policy-content {
            box-shadow: none !important;
            padding: 0 !important;
        }
        
        section {
            page-break-inside: avoid;
        }
        
        h1, h2, h3 {
            page-break-after: avoid;
        }
    }
`;
document.head.appendChild(printStyle);