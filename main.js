// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// FAQ Toggle Functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const faqItem = this.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't already active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Form Submission Handler
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const service = this.querySelector('select').value;
    const message = this.querySelector('textarea').value;
    const premiumInterest = this.querySelector('#premium-interest').checked;
    
    // Basic validation
    if (!name || !email || !phone || !service) {
        alert('Mohon lengkapi semua field yang diperlukan.');
        return;
    }
    
    // Simulate form submission
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Mengirim...';
    submitButton.disabled = true;
    
    // Create appropriate WhatsApp message based on premium interest
    let whatsappMessage = `Halo Notaristansan! Saya ${name} tertarik dengan ${service}.`;
    if (premiumInterest) {
        whatsappMessage += ' Saya juga tertarik dengan layanan premium.';
    }
    if (message) {
        whatsappMessage += ` Pesan tambahan: ${message}`;
    }
    whatsappMessage += ` Email: ${email}, Phone: ${phone}`;
    
    // Simulate API call
    setTimeout(() => {
        alert('Terima kasih! Pesan Anda telah terkirim. Tim kami akan segera menghubungi Anda.');
        
        // Redirect to WhatsApp if premium interest is checked
        if (premiumInterest) {
            const whatsappUrl = `https://wa.me/6283119226089?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappUrl, '_blank');
        }
        
        this.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
});

// Premium Membership Tier Card Click Handlers
document.querySelectorAll('.tier-card .btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const tierCard = this.closest('.tier-card');
        const tierName = tierCard.querySelector('h4').textContent;
        const tierPrice = tierCard.querySelector('.amount').textContent;
        
        // Create WhatsApp message for premium membership
        const message = `Halo Notaristansan! Saya tertarik untuk bergabung dengan ${tierName} Membership (${tierPrice}/tahun). Bisa tolong berikan informasi lebih detail tentang benefit dan cara pendaftarannya?`;
        const whatsappUrl = `https://wa.me/6283119226089?text=${encodeURIComponent(message)}`;
        
        // Track premium membership interest
        trackEvent('Premium', 'Membership Interest', tierName);
        
        window.open(whatsappUrl, '_blank');
    });
});

// Regular Pricing Card Click Handlers
document.querySelectorAll('.pricing-card .btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const packageName = this.closest('.pricing-card').querySelector('h3').textContent;
        const price = this.closest('.pricing-card').querySelector('.amount').textContent;
        
        // Check if it's a premium package
        const isPremium = this.closest('.pricing-card').classList.contains('premium-pricing');
        
        // Create appropriate WhatsApp message
        let message = `Halo Notaristansan! Saya tertarik dengan ${packageName} (${price}).`;
        if (isPremium) {
            message += ' Saya tertarik dengan layanan premium yang ditawarkan.';
        }
        message += ' Bisa tolong berikan informasi lebih detail?';
        
        const whatsappUrl = `https://wa.me/6283119226089?text=${encodeURIComponent(message)}`;
        
        window.open(whatsappUrl, '_blank');
    });
});

// Premium Service Item Click Handlers
document.querySelectorAll('.premium-service-item').forEach(item => {
    item.addEventListener('click', function() {
        const serviceName = this.querySelector('h4').textContent;
        
        // Add subtle animation
        this.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        // Create WhatsApp message for premium service inquiry
        const message = `Halo! Saya tertarik dengan layanan premium "${serviceName}". Bisa tolong dijelaskan lebih detail tentang layanan ini?`;
        const whatsappUrl = `https://wa.me/6283119226089?text=${encodeURIComponent(message)}`;
        
        // Track premium service interest
        trackEvent('Premium', 'Service Interest', serviceName);
        
        window.open(whatsappUrl, '_blank');
    });
});

// Premium Blog Access Handler
document.querySelectorAll('.premium-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const blogTitle = this.closest('.blog-card').querySelector('h3').textContent;
        
        // Show premium access modal/alert
        const isPremiumMember = false; // This would be checked from user session/localStorage
        
        if (!isPremiumMember) {
            const confirmAccess = confirm(
                `Artikel "${blogTitle}" adalah konten eksklusif untuk member premium.\n\n` +
                'Apakah Anda ingin mengetahui lebih lanjut tentang membership premium?'
            );
            
            if (confirmAccess) {
                const message = `Halo! Saya tertarik untuk mengakses artikel premium "${blogTitle}" dan ingin tahu lebih lanjut tentang membership premium.`;
                const whatsappUrl = `https://wa.me/6283119226089?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
            }
        } else {
            // Redirect to actual premium article
            alert('Mengalihkan ke artikel premium...');
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Premium Section Parallax Effect
window.addEventListener('scroll', function() {
    const premiumSection = document.querySelector('.premium-section');
    if (premiumSection) {
        const rect = premiumSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            const yPos = -(scrolled * parallaxSpeed);
            premiumSection.style.backgroundPosition = `center ${yPos}px`;
        }
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            
            // Add special animation for premium elements
            if (entry.target.classList.contains('premium-service-item') || 
                entry.target.classList.contains('tier-card') ||
                entry.target.classList.contains('premium-benefit-card')) {
                entry.target.style.animationDelay = Math.random() * 0.5 + 's';
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll(
        '.feature-card, .service-card, .testimonial-card, .blog-card, .pricing-card, .process-step, ' +
        '.premium-benefit-card, .premium-service-item, .tier-card'
    );
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Premium Features Showcase
function showcasePremiumFeatures() {
    const premiumElements = document.querySelectorAll('.premium-feature, .premium-service, .premium-testimonial');
    
    premiumElements.forEach((element, index) => {
        element.addEventListener('mouseenter', function() {
            // Add premium glow effect
            this.style.boxShadow = '0 15px 35px -5px rgba(212, 175, 55, 0.4)';
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
            this.style.transform = '';
        });
    });
}

// Enhanced Premium Counter Animation
function animatePremiumStats() {
    const premiumStat = document.querySelector('.premium-stat h3');
    if (premiumStat) {
        const targetNumber = 150;
        let currentNumber = 0;
        const increment = targetNumber / 50;
        
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= targetNumber) {
                currentNumber = targetNumber;
                clearInterval(timer);
            }
            premiumStat.textContent = Math.floor(currentNumber) + '+';
        }, 50);
    }
}

// Premium Membership Benefits Tooltip
function initPremiumTooltips() {
    const benefitCards = document.querySelectorAll('.premium-benefit-card');
    
    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Create tooltip with additional benefit details
            const tooltip = document.createElement('div');
            tooltip.className = 'premium-tooltip';
            tooltip.innerHTML = 'Klik untuk konsultasi premium';
            tooltip.style.cssText = `
                position: absolute;
                top: -40px;
                left: 50%;
                transform: translateX(-50%);
                background: var(--premium-gradient);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 0.75rem;
                font-weight: 600;
                white-space: nowrap;
                z-index: 10;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            this.style.position = 'relative';
            this.appendChild(tooltip);
            
            setTimeout(() => tooltip.style.opacity = '1', 100);
        });
        
        card.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.premium-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
        
        card.addEventListener('click', function() {
            const benefitTitle = this.querySelector('h3').textContent;
            const message = `Halo! Saya tertarik dengan benefit premium "${benefitTitle}". Bisa dijelaskan lebih detail?`;
            const whatsappUrl = `https://wa.me/6283119226089?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });
}

// WhatsApp Floating Button (Enhanced for Premium)
function createEnhancedWhatsAppFloat() {
    const whatsappFloat = document.createElement('div');
    whatsappFloat.innerHTML = `
        <div class="whatsapp-float-container">
            <a href="https://wa.me/6283119226089" target="_blank" class="whatsapp-float regular">
                <span class="whatsapp-icon">💬</span>
            </a>
            <a href="https://wa.me/6283119226089?text=Halo! Saya tertarik dengan layanan Notaristansan Premium" target="_blank" class="whatsapp-float premium">
                <span class="premium-star">★</span>
            </a>
        </div>
    `;
    whatsappFloat.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        display: flex;
        flex-direction: column;
        gap: 10px;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .whatsapp-float {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            text-decoration: none;
            transition: all 0.3s ease;
            animation: pulse 2s infinite;
        }
        
        .whatsapp-float.regular {
            background-color: #25d366;
            color: white;
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
        }
        
        .whatsapp-float.premium {
            background: var(--premium-gradient);
            color: white;
            box-shadow: var(--premium-shadow);
        }
        
        .whatsapp-float:hover {
            transform: scale(1.1);
        }
        
        .whatsapp-float.regular:hover {
            box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
        }
        
        .whatsapp-float.premium:hover {
            box-shadow: 0 15px 30px -5px rgba(212, 175, 55, 0.6);
        }
        
        .whatsapp-float .whatsapp-icon,
        .whatsapp-float .premium-star {
            font-size: 1.5rem;
        }
        
        @keyframes pulse {
            0% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
            100% {
                transform: scale(1);
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(whatsappFloat);
}

// Newsletter/Blog Read More Functionality
document.querySelectorAll('.read-more').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const blogTitle = this.closest('.blog-card').querySelector('h3').textContent;
        alert(`Fitur blog akan segera hadir! Artikel "${blogTitle}" sedang dalam pengembangan.`);
    });
});

// Enhanced Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^(\+62|62|0)[0-9]{9,12}$/;
    return re.test(phone.replace(/\s+/g, ''));
}

// Real-time form validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Remove existing error styling
        clearFieldError(field);
        
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Field ini wajib diisi.';
        } else if (field.type === 'email' && value && !validateEmail(value)) {
            isValid = false;
            errorMessage = 'Format email tidak valid.';
        } else if (field.type === 'tel' && value && !validatePhone(value)) {
            isValid = false;
            errorMessage = 'Format nomor telepon tidak valid.';
        }
        
        if (!isValid) {
            showFieldError(field, errorMessage);
        }
        
        return isValid;
    }
    
    function showFieldError(field, message) {
        field.style.borderColor = '#ef4444';
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        `;
        
        field.parentNode.appendChild(errorElement);
    }
    
    function clearFieldError(field) {
        field.style.borderColor = '';
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }
});

// Service card hover effects enhancement
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (this.classList.contains('premium-service')) {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = 'var(--premium-shadow)';
        } else {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '';
    });
});

// Analytics tracking (enhanced for premium features)
function trackEvent(category, action, label) {
    // This would integrate with your analytics service
    console.log(`Analytics Event: ${category} - ${action} - ${label}`);
    
    // Special tracking for premium events
    if (category === 'Premium') {
        console.log(`🌟 Premium Event Tracked: ${action} - ${label}`);
    }
}

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        const isPremium = this.classList.contains('btn-premium');
        
        if (isPremium) {
            trackEvent('Premium', 'Button Click', buttonText);
        } else {
            trackEvent('Button', 'Click', buttonText);
        }
    });
});

// Track form submissions
document.querySelector('.contact-form').addEventListener('submit', function() {
    const premiumInterest = document.querySelector('#premium-interest').checked;
    
    if (premiumInterest) {
        trackEvent('Premium', 'Form Submit', 'Contact Form with Premium Interest');
    } else {
        trackEvent('Form', 'Submit', 'Contact Form');
    }
});

// Initialize all premium features
document.addEventListener('DOMContentLoaded', function() {
    showcasePremiumFeatures();
    animatePremiumStats();
    initPremiumTooltips();
    createEnhancedWhatsAppFloat();
    
    // Delay animation for premium stats when visible
    const premiumStatObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animatePremiumStats();
                entry.target.classList.add('animated');
            }
        });
    });
    
    const premiumStat = document.querySelector('.premium-stat');
    if (premiumStat) {
        premiumStatObserver.observe(premiumStat);
    }
});

console.log('🌟 Notaristansan Premium website loaded successfully! ✨');
