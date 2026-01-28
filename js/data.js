/* ═══════════════════════════════════════════════════════════════════════════
   WORLD'S BEST PORTFOLIO - DATA MANAGEMENT
   Persistent storage with localStorage
   ═══════════════════════════════════════════════════════════════════════════ */

const PortfolioData = {
    // Default data
    defaults: {
        profile: {
            name: "Alex Developer",
            title: "Full Stack Developer & Designer",
            tagline: "Crafting exceptional digital experiences through innovative design and cutting-edge technology",
            bio: "I'm a passionate full-stack developer with 5+ years of experience building modern web applications. I specialize in creating beautiful, performant, and user-centric digital experiences that make a difference.",
            email: "hello@alexdev.com",
            phone: "+1 234 567 890",
            location: "San Francisco, CA",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&crop=face",
            resume: "#",
            social: {
                github: "https://github.com",
                linkedin: "https://linkedin.com",
                twitter: "https://twitter.com",
                instagram: "https://instagram.com"
            }
        },
        projects: [
            {
                id: 1,
                title: "E-Commerce Platform",
                description: "A full-featured e-commerce platform with real-time inventory, AI-powered recommendations, and seamless payment integration.",
                image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
                tags: ["React", "Node.js", "MongoDB", "Stripe"],
                category: "web",
                link: "#",
                github: "#",
                featured: true,
                status: "active"
            },
            {
                id: 2,
                title: "Task Management Suite",
                description: "Enterprise-grade task management with real-time collaboration, Gantt charts, and intelligent workflow automation.",
                image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
                tags: ["Vue.js", "Firebase", "Tailwind", "WebSocket"],
                category: "web",
                link: "#",
                github: "#",
                featured: true,
                status: "active"
            },
            {
                id: 3,
                title: "AI Weather Dashboard",
                description: "Predictive weather dashboard using machine learning for accurate forecasting with beautiful data visualizations.",
                image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
                tags: ["Python", "TensorFlow", "D3.js", "API"],
                category: "ai",
                link: "#",
                github: "#",
                featured: false,
                status: "active"
            },
            {
                id: 4,
                title: "Fitness Tracking App",
                description: "Cross-platform fitness app with workout tracking, nutrition planning, and AI-powered personal training.",
                image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=400&fit=crop",
                tags: ["React Native", "Python", "AI", "HealthKit"],
                category: "mobile",
                link: "#",
                github: "#",
                featured: true,
                status: "active"
            },
            {
                id: 5,
                title: "Portfolio CMS Pro",
                description: "Advanced headless CMS built specifically for creative portfolios with drag-and-drop editing.",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
                tags: ["Next.js", "GraphQL", "PostgreSQL"],
                category: "cms",
                link: "#",
                github: "#",
                featured: false,
                status: "active"
            },
            {
                id: 6,
                title: "Neural Chat Assistant",
                description: "Intelligent conversational AI with natural language understanding and multi-language support.",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
                tags: ["Python", "GPT", "NLP", "FastAPI"],
                category: "ai",
                link: "#",
                github: "#",
                featured: true,
                status: "active"
            }
        ],
        skills: [
            { id: 1, name: "React", icon: "⚛️", level: 95, category: "frontend" },
            { id: 2, name: "Vue.js", icon: "💚", level: 90, category: "frontend" },
            { id: 3, name: "TypeScript", icon: "📘", level: 92, category: "frontend" },
            { id: 4, name: "Node.js", icon: "🟢", level: 90, category: "backend" },
            { id: 5, name: "Python", icon: "🐍", level: 88, category: "backend" },
            { id: 6, name: "PostgreSQL", icon: "🐘", level: 85, category: "database" },
            { id: 7, name: "MongoDB", icon: "🍃", level: 87, category: "database" },
            { id: 8, name: "AWS", icon: "☁️", level: 82, category: "devops" },
            { id: 9, name: "Docker", icon: "🐳", level: 85, category: "devops" },
            { id: 10, name: "Figma", icon: "🎨", level: 88, category: "design" },
            { id: 11, name: "TensorFlow", icon: "🧠", level: 75, category: "ai" },
            { id: 12, name: "GraphQL", icon: "◼️", level: 85, category: "backend" },
            { id: 13, name: "WordPress", icon: "📝", level: 90, category: "cms" },
            { id: 14, name: "HTML/CSS", icon: "🌐", level: 98, category: "frontend" },
            { id: 15, name: "C/C++", icon: "⚙️", level: 78, category: "language" },
            { id: 16, name: "PHP", icon: "🔮", level: 82, category: "backend" }
        ],
        experience: [
            {
                id: 1,
                title: "Senior Full Stack Developer",
                company: "Tech Innovations Inc.",
                period: "2022 - Present",
                description: "Leading development of enterprise SaaS applications, mentoring junior developers, and implementing best practices."
            },
            {
                id: 2,
                title: "Full Stack Developer",
                company: "Digital Creatives Agency",
                period: "2020 - 2022",
                description: "Built responsive web applications and RESTful APIs for Fortune 500 clients worldwide."
            },
            {
                id: 3,
                title: "Frontend Developer",
                company: "Startup Ventures",
                period: "2018 - 2020",
                description: "Developed user interfaces and improved UX for multiple startup products, increasing user engagement by 40%."
            }
        ],
        education: [
            {
                id: 1,
                degree: "Master's in Computer Science",
                school: "Stanford University",
                period: "2016 - 2018"
            },
            {
                id: 2,
                degree: "Bachelor's in Software Engineering",
                school: "MIT",
                period: "2012 - 2016"
            }
        ],
        services: [
            {
                id: 1,
                title: "Web Development",
                icon: "🌐",
                description: "Full-stack web applications with modern technologies"
            },
            {
                id: 2,
                title: "Mobile Apps",
                icon: "📱",
                description: "Cross-platform mobile applications for iOS and Android"
            },
            {
                id: 3,
                title: "UI/UX Design",
                icon: "🎨",
                description: "Beautiful, intuitive interfaces that users love"
            },
            {
                id: 4,
                title: "AI Solutions",
                icon: "🤖",
                description: "Machine learning and AI-powered applications"
            }
        ],
        testimonials: [
            {
                id: 1,
                name: "Sarah Johnson",
                role: "CEO, TechStart",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
                text: "Exceptional work! Delivered our project ahead of schedule with outstanding quality."
            },
            {
                id: 2,
                name: "Michael Chen",
                role: "CTO, InnovateCo",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
                text: "The best developer I've worked with. Great communication and technical skills."
            },
            {
                id: 3,
                name: "Emily Rodriguez",
                role: "Product Manager, DigitalX",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
                text: "Transformed our vision into reality. Highly recommend for any project!"
            }
        ],
        messages: [],
        settings: {
            siteName: "Portfolio",
            siteTagline: "Creative Developer",
            primaryColor: "#6366f1",
            randomTheme: true,
            particlesEnabled: true,
            animationsEnabled: true,
            soundEnabled: false,
            cursorEnabled: true
        },
        admin: {
            email: "admin@portfolio.com",
            password: "admin123"
        }
    },

    // Initialize data
    init() {
        if (!localStorage.getItem('portfolio_initialized')) {
            this.resetToDefaults();
            localStorage.setItem('portfolio_initialized', 'true');
        }
    },

    // Reset all data to defaults
    resetToDefaults() {
        Object.entries(this.defaults).forEach(([key, value]) => {
            localStorage.setItem(`portfolio_${key}`, JSON.stringify(value));
        });
    },

    // Generic getter
    getData(key) {
        const data = localStorage.getItem(`portfolio_${key}`);
        return data ? JSON.parse(data) : this.defaults[key];
    },

    // Generic setter
    setData(key, value) {
        localStorage.setItem(`portfolio_${key}`, JSON.stringify(value));
    },

    // Profile methods
    getProfile() {
        return this.getData('profile');
    },

    updateProfile(profile) {
        this.setData('profile', profile);
    },

    // Projects methods
    getProjects() {
        return this.getData('projects');
    },

    getProject(id) {
        return this.getProjects().find(p => p.id === parseInt(id));
    },

    addProject(project) {
        const projects = this.getProjects();
        project.id = Date.now();
        project.status = 'active';
        projects.push(project);
        this.setData('projects', projects);
        return project;
    },

    updateProject(id, updatedProject) {
        const projects = this.getProjects();
        const index = projects.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            projects[index] = { ...projects[index], ...updatedProject };
            this.setData('projects', projects);
        }
    },

    deleteProject(id) {
        const projects = this.getProjects().filter(p => p.id !== parseInt(id));
        this.setData('projects', projects);
    },

    // Skills methods
    getSkills() {
        return this.getData('skills');
    },

    addSkill(skill) {
        const skills = this.getSkills();
        skill.id = Date.now();
        skills.push(skill);
        this.setData('skills', skills);
        return skill;
    },

    updateSkill(id, updatedSkill) {
        const skills = this.getSkills();
        const index = skills.findIndex(s => s.id === parseInt(id));
        if (index !== -1) {
            skills[index] = { ...skills[index], ...updatedSkill };
            this.setData('skills', skills);
        }
    },

    deleteSkill(id) {
        const skills = this.getSkills().filter(s => s.id !== parseInt(id));
        this.setData('skills', skills);
    },

    // Experience methods
    getExperience() {
        return this.getData('experience');
    },

    // Education methods
    getEducation() {
        return this.getData('education');
    },

    // Services methods
    getServices() {
        return this.getData('services');
    },

    // Testimonials methods
    getTestimonials() {
        return this.getData('testimonials');
    },

    // Messages methods
    getMessages() {
        return this.getData('messages') || [];
    },

    addMessage(message) {
        const messages = this.getMessages();
        message.id = Date.now();
        message.date = new Date().toISOString();
        message.read = false;
        messages.unshift(message);
        this.setData('messages', messages);
        return message;
    },

    markMessageRead(id) {
        const messages = this.getMessages();
        const index = messages.findIndex(m => m.id === parseInt(id));
        if (index !== -1) {
            messages[index].read = true;
            this.setData('messages', messages);
        }
    },

    deleteMessage(id) {
        const messages = this.getMessages().filter(m => m.id !== parseInt(id));
        this.setData('messages', messages);
    },

    // Settings methods
    getSettings() {
        return this.getData('settings');
    },

    updateSettings(settings) {
        this.setData('settings', settings);
    },

    // Admin methods
    getAdmin() {
        return this.getData('admin');
    },

    updateAdmin(admin) {
        this.setData('admin', admin);
    },

    verifyAdmin(email, password) {
        const admin = this.getAdmin();
        return admin.email === email && admin.password === password;
    },

    // Theme methods
    getCurrentTheme() {
        return localStorage.getItem('portfolio_theme') || 'default';
    },

    setTheme(theme) {
        localStorage.setItem('portfolio_theme', theme);
    },

    getRandomTheme() {
        const themes = ['default', 'ocean', 'sunset', 'forest', 'purple', 'neon', 'gold', 'rose'];
        return themes[Math.floor(Math.random() * themes.length)];
    },

    // Stats
    getStats() {
        const projects = this.getProjects();
        const skills = this.getSkills();
        const messages = this.getMessages();
        
        return {
            totalProjects: projects.length,
            activeProjects: projects.filter(p => p.status === 'active').length,
            featuredProjects: projects.filter(p => p.featured).length,
            totalSkills: skills.length,
            totalMessages: messages.length,
            unreadMessages: messages.filter(m => !m.read).length
        };
    },

    // Export data
    exportData() {
        const data = {};
        Object.keys(this.defaults).forEach(key => {
            data[key] = this.getData(key);
        });
        return JSON.stringify(data, null, 2);
    },

    // Import data
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            Object.entries(data).forEach(([key, value]) => {
                this.setData(key, value);
            });
            return true;
        } catch (e) {
            console.error('Import failed:', e);
            return false;
        }
    }
};

// Initialize on load
PortfolioData.init();

// Export
window.PortfolioData = PortfolioData;
