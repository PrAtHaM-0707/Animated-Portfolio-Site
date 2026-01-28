/* ═══════════════════════════════════════════════════════════════════════════
   WORLD'S BEST PORTFOLIO - MAIN APPLICATION
   The heart of the magic ✨
   ═══════════════════════════════════════════════════════════════════════════ */

// Main Application Object
const App = {
    isLoaded: false,
    
    // Initialize everything
    init() {
        this.initLoader();
        this.initTheme();
        this.initNavigation();
        this.initParticles();
        this.initMobileMenu();
        this.initContactForm();
        this.initScrollProgress();
        this.initBackToTop();
        this.initCustomCursor();
        this.initMagneticElements();
        this.loadDynamicContent();
        this.initKeyboardShortcuts();
        
        // Mark as loaded
        this.isLoaded = true;
        console.log('✨ Portfolio loaded successfully!');
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // LOADING SCREEN
    // ═══════════════════════════════════════════════════════════════════════════
    
    initLoader() {
        const loader = document.getElementById('loader');
        const progress = document.getElementById('loader-progress');
        const percent = document.getElementById('loader-percent');
        
        // If no loader found (sub-pages), just trigger animations
        if (!loader) {
            setTimeout(() => this.triggerEntranceAnimations(), 100);
            return;
        }
        
        let currentProgress = 0;
        const targetProgress = 100;
        
        const updateProgress = () => {
            if (currentProgress < targetProgress) {
                currentProgress += Math.random() * 20 + 5;
                if (currentProgress > targetProgress) currentProgress = targetProgress;
                
                if (progress) progress.style.width = currentProgress + '%';
                if (percent) percent.textContent = Math.floor(currentProgress) + '%';
                
                if (currentProgress < targetProgress) {
                    setTimeout(updateProgress, 80);
                } else {
                    setTimeout(() => {
                        loader.classList.add('hidden');
                        document.body.style.overflow = '';
                        
                        // Trigger entrance animations
                        this.triggerEntranceAnimations();
                    }, 400);
                }
            }
        };
        
        // Start loading
        document.body.style.overflow = 'hidden';
        
        // Start immediately
        setTimeout(updateProgress, 100);
    },

    triggerEntranceAnimations() {
        // Trigger all reveal animations
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('active');
            }, i * 100);
        });
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // THEME MANAGEMENT
    // ═══════════════════════════════════════════════════════════════════════════
    
    initTheme() {
        const settings = PortfolioData.getSettings();
        let theme;

        // Random theme on reload if enabled
        if (settings.randomTheme) {
            theme = PortfolioData.getRandomTheme();
            PortfolioData.setTheme(theme);
        } else {
            theme = PortfolioData.getCurrentTheme();
        }

        this.applyTheme(theme);
        this.initThemeSwitcher();
    },

    applyTheme(theme) {
        // Remove previous theme
        document.documentElement.setAttribute('data-theme', theme);
        
        // Update active theme button
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
        });

        // Update particle colors based on theme
        const themeColors = {
            default: { primary: '#6366f1', secondary: '#ec4899' },
            ocean: { primary: '#0ea5e9', secondary: '#06b6d4' },
            sunset: { primary: '#f97316', secondary: '#ef4444' },
            forest: { primary: '#22c55e', secondary: '#10b981' },
            purple: { primary: '#a855f7', secondary: '#ec4899' },
            neon: { primary: '#00ff88', secondary: '#ff00ff' },
            gold: { primary: '#fbbf24', secondary: '#f97316' },
            rose: { primary: '#f43f5e', secondary: '#ec4899' }
        };

        if (window.particleSystem && themeColors[theme]) {
            window.particleSystem.updateColors(themeColors[theme].primary, themeColors[theme].secondary);
        }
        
        // Show toast
        if (this.isLoaded) {
            this.showToast(`Theme changed to ${theme.charAt(0).toUpperCase() + theme.slice(1)}`, 'success');
        }
    },

    initThemeSwitcher() {
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const theme = btn.dataset.theme;
                PortfolioData.setTheme(theme);
                this.applyTheme(theme);
                
                // Add click animation
                btn.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 150);
            });
        });
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // NAVIGATION
    // ═══════════════════════════════════════════════════════════════════════════
    
    initNavigation() {
        const navbar = document.getElementById('navbar');
        
        // Set active nav link
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-links a').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });

        // Navbar scroll effect
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (navbar) {
                if (currentScroll > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }
            
            lastScroll = currentScroll;
        });

        // Smooth page transitions
        document.querySelectorAll('a:not([href^="#"]):not([href^="http"]):not([href^="mailto"]):not([target="_blank"])').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && !href.startsWith('#') && !href.startsWith('javascript')) {
                    e.preventDefault();
                    document.body.style.opacity = '0';
                    document.body.style.transition = 'opacity 0.3s ease';
                    setTimeout(() => {
                        window.location.href = href;
                    }, 300);
                }
            });
        });

        // Fade in on load
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // PARTICLES - Optimized
    // ═══════════════════════════════════════════════════════════════════════════
    
    initParticles() {
        const settings = PortfolioData.getSettings();
        if (settings.particlesEnabled !== false && document.getElementById('particles-js')) {
            const theme = PortfolioData.getCurrentTheme();
            const themeColors = {
                default: '#6366f1',
                ocean: '#0ea5e9',
                sunset: '#f97316',
                forest: '#22c55e',
                purple: '#a855f7',
                neon: '#00ff88',
                gold: '#fbbf24',
                rose: '#f43f5e'
            };

            window.particleSystem = new ParticleSystem('particles-js', {
                particleCount: window.innerWidth < 768 ? 15 : 25,
                particleColor: themeColors[theme] || themeColors.default,
                speed: 0.2,
                connectDistance: 100,
                interactive: false
            });
        }
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // MOBILE MENU
    // ═══════════════════════════════════════════════════════════════════════════
    
    initMobileMenu() {
        const toggle = document.getElementById('menu-toggle');
        const navLinks = document.getElementById('nav-links');

        if (toggle && navLinks) {
            toggle.addEventListener('click', () => {
                toggle.classList.toggle('active');
                navLinks.classList.toggle('active');
                document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
            });

            // Close menu when clicking a link
            navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    toggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Close menu on escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                    toggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // SCROLL PROGRESS
    // ═══════════════════════════════════════════════════════════════════════════
    
    initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        if (!progressBar) return;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = progress + '%';
        });
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // BACK TO TOP
    // ═══════════════════════════════════════════════════════════════════════════
    
    initBackToTop() {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // CUSTOM CURSOR - Disabled for performance
    // ═══════════════════════════════════════════════════════════════════════════
    
    initCustomCursor() {
        // Disabled for better performance
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // MAGNETIC ELEMENTS - Simplified
    // ═══════════════════════════════════════════════════════════════════════════
    
    initMagneticElements() {
        // Disabled for better performance
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // CONTACT FORM
    // ═══════════════════════════════════════════════════════════════════════════
    
    initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const message = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject') || 'No Subject',
                message: formData.get('message')
            };

            // Validate
            if (!message.name || !message.email || !message.message) {
                this.showToast('Please fill in all required fields', 'error');
                return;
            }

            PortfolioData.addMessage(message);
            
            // Show success
            this.showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
            
            // Add confetti effect
            this.createConfetti();
        });
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // KEYBOARD SHORTCUTS
    // ═══════════════════════════════════════════════════════════════════════════
    
    initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K = Search (future feature)
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.showToast('Search coming soon!', 'info');
            }
            
            // Number keys to change theme
            if (!e.ctrlKey && !e.metaKey && !e.altKey) {
                const themes = ['default', 'ocean', 'sunset', 'forest', 'purple', 'neon', 'gold', 'rose'];
                const num = parseInt(e.key);
                if (num >= 1 && num <= themes.length) {
                    PortfolioData.setTheme(themes[num - 1]);
                    this.applyTheme(themes[num - 1]);
                }
            }
        });
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // LOAD DYNAMIC CONTENT
    // ═══════════════════════════════════════════════════════════════════════════
    
    loadDynamicContent() {
        this.loadProfile();
        this.loadProjects();
        this.loadSkills();
    },

    loadProfile() {
        const profile = PortfolioData.getProfile();
        
        // Update all profile elements
        document.querySelectorAll('[data-profile]').forEach(el => {
            const key = el.getAttribute('data-profile');
            if (profile[key]) {
                if (el.tagName === 'IMG') {
                    el.src = profile[key];
                    el.alt = profile.name;
                } else if (el.tagName === 'A' && key === 'email') {
                    el.href = 'mailto:' + profile[key];
                    el.textContent = profile[key];
                } else {
                    el.textContent = profile[key];
                }
            }
        });

        // Social links
        if (profile.social) {
            Object.entries(profile.social).forEach(([platform, url]) => {
                document.querySelectorAll(`[data-social="${platform}"]`).forEach(el => {
                    el.href = url;
                });
            });
        }
    },

    loadProjects() {
        const container = document.getElementById('projects-container');
        if (!container) return;

        const projects = PortfolioData.getProjects().filter(p => p.status === 'active');
        
        container.innerHTML = projects.map((project) => `
            <div class="project-card tilt-3d shine" data-category="${project.category}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <div class="project-overlay">
                        <span class="project-category">${project.category.toUpperCase()}</span>
                    </div>
                </div>
                <div class="project-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.link}" class="btn btn-primary magnetic" target="_blank">View Live</a>
                        <a href="${project.github}" class="btn btn-secondary magnetic" target="_blank">Source</a>
                    </div>
                </div>
            </div>
        `).join('');
    },

    loadSkills() {
        const container = document.getElementById('skills-container');
        if (!container) return;

        const skills = PortfolioData.getSkills();
        
        container.innerHTML = skills.map((skill) => `
            <div class="skill-card shine">
                <div class="skill-icon">${skill.icon}</div>
                <h3>${skill.name}</h3>
                <div class="skill-progress">
                    <div class="skill-progress-bar" data-level="${skill.level}"></div>
                </div>
                <span class="skill-level">${skill.level}%</span>
            </div>
        `).join('');
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // TOAST NOTIFICATIONS
    // ═══════════════════════════════════════════════════════════════════════════
    
    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container') || (() => {
            const c = document.createElement('div');
            c.id = 'toast-container';
            c.className = 'toast-container';
            document.body.appendChild(c);
            return c;
        })();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✓',
            error: '✕',
            warning: '!',
            info: 'i'
        };

        toast.innerHTML = `
            <div class="toast-icon">${icons[type] || icons.info}</div>
            <div class="toast-content">
                <h4>${type.charAt(0).toUpperCase() + type.slice(1)}</h4>
                <p>${message}</p>
            </div>
        `;

        container.appendChild(toast);

        // Remove after delay
        setTimeout(() => {
            toast.style.animation = 'toastIn 0.5s ease reverse forwards';
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    },

    // ═══════════════════════════════════════════════════════════════════════════
    // CONFETTI EFFECT
    // ═══════════════════════════════════════════════════════════════════════════
    
    createConfetti() {
        const colors = ['#6366f1', '#ec4899', '#06b6d4', '#22c55e', '#f97316'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -20px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                pointer-events: none;
                z-index: 99999;
                animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }
        
        // Add keyframes if not exists
        if (!document.getElementById('confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes confettiFall {
                    to {
                        transform: translateY(100vh) rotate(720deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
};

// ═══════════════════════════════════════════════════════════════════════════
// MASTER ANIMATIONS CONTROLLER
// ═══════════════════════════════════════════════════════════════════════════

const MasterAnimations = {
    observers: [],

    init() {
        this.initScrollReveal();
        this.initCounters();
        this.initSkillBars();
        this.initTyping();
        this.initParallax();
        this.initTilt3D();
    },

    // Scroll Reveal
    initScrollReveal() {
        const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate, .reveal-flip, .stagger-children');
        
        if (elements.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => observer.observe(el));
        this.observers.push(observer);
    },

    // Counter Animation
    initCounters() {
        const counters = document.querySelectorAll('.counter');
        
        if (counters.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
        this.observers.push(observer);
    },

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const steps = 60;
        const stepValue = target / steps;
        let current = 0;
        let step = 0;

        const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

        const timer = setInterval(() => {
            step++;
            const progress = easeOutQuart(step / steps);
            current = Math.floor(target * progress);
            element.textContent = current;
            
            if (step >= steps) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, duration / steps);
    },

    // Skill Bars
    initSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress-bar');
        
        if (skillBars.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const level = entry.target.getAttribute('data-level');
                    setTimeout(() => {
                        entry.target.style.width = level + '%';
                    }, 200);
                }
            });
        }, { threshold: 0.5 });

        skillBars.forEach(bar => observer.observe(bar));
        this.observers.push(observer);
    },

    // Typing Effect
    initTyping() {
        const element = document.getElementById('typing-text');
        if (!element) return;

        const texts = ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Creative Thinker', 'Tech Enthusiast'];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isPaused = false;

        const type = () => {
            const currentText = texts[textIndex];
            
            if (isPaused) {
                setTimeout(type, 1500);
                isPaused = false;
                isDeleting = true;
                return;
            }

            if (!isDeleting && charIndex <= currentText.length) {
                element.textContent = currentText.substring(0, charIndex);
                charIndex++;
                
                if (charIndex > currentText.length) {
                    isPaused = true;
                }
                setTimeout(type, 100);
            } else if (isDeleting && charIndex >= 0) {
                element.textContent = currentText.substring(0, charIndex);
                charIndex--;
                
                if (charIndex < 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    charIndex = 0;
                }
                setTimeout(type, 50);
            }
        };

        type();
    },

    // Parallax
    initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax-layer');
        
        if (parallaxElements.length === 0) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-speed')) || 0.5;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    },

    // 3D Tilt
    initTilt3D() {
        if (window.innerWidth < 992 || 'ontouchstart' in window) return;

        document.querySelectorAll('.tilt-3d').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                
                const tiltX = (y - 0.5) * 10;
                const tiltY = (x - 0.5) * -10;
                
                el.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    },

    // Cleanup
    destroy() {
        this.observers.forEach(observer => observer.disconnect());
        this.observers = [];
    }
};

// ═══════════════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

const Utils = {
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    },

    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    lerp(start, end, factor) {
        return start + (end - start) * factor;
    }
};

// ═══════════════════════════════════════════════════════════════════════════
// INITIALIZE
// ═══════════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    try {
        App.init();
        MasterAnimations.init();
    } catch (error) {
        console.error('Initialization error:', error);
        // Still show content even if there's an error
        document.body.style.opacity = '1';
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
            el.classList.add('active');
        });
    }
});

// Handle page visibility for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is hidden
        if (window.particleSystem) {
            window.particleSystem.stop();
        }
    } else {
        // Resume when visible
        if (window.particleSystem) {
            window.particleSystem.start();
        }
    }
});

// Export
window.App = App;
window.MasterAnimations = MasterAnimations;
window.Utils = Utils;
