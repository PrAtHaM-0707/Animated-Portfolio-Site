/* ═══════════════════════════════════════════════════════════════════════════
   OPTIMIZED PARTICLE SYSTEM - Smooth & Lightweight
   ═══════════════════════════════════════════════════════════════════════════ */

class ParticleSystem {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        // Reduced defaults for performance
        this.options = {
            particleCount: options.particleCount || 25,
            particleColor: options.particleColor || '#6366f1',
            secondaryColor: options.secondaryColor || '#ec4899',
            particleRadius: options.particleRadius || 2,
            connectDistance: options.connectDistance || 120,
            speed: options.speed || 0.3,
            interactive: options.interactive !== false,
            ...options
        };

        this.particles = [];
        this.mouse = { x: null, y: null, radius: 100 };
        this.animationId = null;
        this.isRunning = false;

        this.init();
    }

    init() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d', { alpha: true });
        this.container.appendChild(this.canvas);
        this.resize();
        this.createParticles();

        // Throttled resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => this.resize(), 200);
        });
        
        if (this.options.interactive) {
            // Throttled mouse move
            let lastMove = 0;
            window.addEventListener('mousemove', (e) => {
                const now = Date.now();
                if (now - lastMove > 16) {
                    this.mouse.x = e.clientX;
                    this.mouse.y = e.clientY;
                    lastMove = now;
                }
            }, { passive: true });

            window.addEventListener('mouseout', () => {
                this.mouse.x = null;
                this.mouse.y = null;
            }, { passive: true });
        }

        this.start();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * this.options.speed,
                vy: (Math.random() - 0.5) * this.options.speed,
                radius: Math.random() * this.options.particleRadius + 1,
                color: Math.random() > 0.5 ? this.options.particleColor : this.options.secondaryColor
            });
        }
    }

    animate() {
        if (!this.isRunning) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const particles = this.particles;
        const len = particles.length;

        // Update and draw particles
        for (let i = 0; i < len; i++) {
            const p = particles[i];
            
            p.x += p.vx;
            p.y += p.vy;

            // Boundary wrap
            if (p.x < 0) p.x = this.canvas.width;
            else if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            else if (p.y > this.canvas.height) p.y = 0;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.fill();

            // Draw connections (limited)
            for (let j = i + 1; j < len; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const distSq = dx * dx + dy * dy;
                const maxDistSq = this.options.connectDistance * this.options.connectDistance;

                if (distSq < maxDistSq) {
                    const opacity = (1 - distSq / maxDistSq) * 0.3;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.animate();
    }

    stop() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }

    updateColors(primary, secondary) {
        this.options.particleColor = primary;
        this.options.secondaryColor = secondary || primary;
        this.particles.forEach(p => {
            p.color = Math.random() > 0.5 ? primary : secondary;
        });
    }

    destroy() {
        this.stop();
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

/* ═══════════════════════════════════════════════════════════════════════════
   FLOATING SHAPES ANIMATION
   ═══════════════════════════════════════════════════════════════════════════ */

class FloatingShapes {
    constructor(container, options = {}) {
        this.container = typeof container === 'string' ? document.querySelector(container) : container;
        if (!this.container) return;

        this.options = {
            count: options.count || 12,
            shapes: options.shapes || ['circle', 'square', 'triangle', 'hexagon'],
            colors: options.colors || ['#6366f1', '#ec4899', '#06b6d4', '#22c55e'],
            minSize: options.minSize || 20,
            maxSize: options.maxSize || 80,
            speed: options.speed || 2
        };

        this.shapes = [];
        this.init();
    }

    init() {
        for (let i = 0; i < this.options.count; i++) {
            this.createShape();
        }
    }

    createShape() {
        const shape = document.createElement('div');
        const shapeType = this.options.shapes[Math.floor(Math.random() * this.options.shapes.length)];
        const color = this.options.colors[Math.floor(Math.random() * this.options.colors.length)];
        const size = Math.random() * (this.options.maxSize - this.options.minSize) + this.options.minSize;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 10;

        shape.className = 'floating-shape';
        shape.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: 0.06;
            pointer-events: none;
            animation: floatShape ${duration}s ease-in-out infinite;
            animation-delay: -${delay}s;
        `;

        switch (shapeType) {
            case 'circle':
                shape.style.borderRadius = '50%';
                shape.style.background = `linear-gradient(135deg, ${color}, transparent)`;
                break;
            case 'square':
                shape.style.background = `linear-gradient(135deg, ${color}, transparent)`;
                shape.style.transform = `rotate(${Math.random() * 360}deg)`;
                break;
            case 'triangle':
                shape.style.width = '0';
                shape.style.height = '0';
                shape.style.borderLeft = `${size / 2}px solid transparent`;
                shape.style.borderRight = `${size / 2}px solid transparent`;
                shape.style.borderBottom = `${size}px solid ${color}`;
                shape.style.background = 'transparent';
                break;
            case 'hexagon':
                shape.style.clipPath = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';
                shape.style.background = `linear-gradient(135deg, ${color}, transparent)`;
                break;
        }

        this.container.appendChild(shape);
        this.shapes.push(shape);
    }

    destroy() {
        this.shapes.forEach(shape => shape.remove());
        this.shapes = [];
    }
}

/* ═══════════════════════════════════════════════════════════════════════════
   AURORA BACKGROUND
   ═══════════════════════════════════════════════════════════════════════════ */

class AuroraBackground {
    constructor(container) {
        this.container = typeof container === 'string' ? document.querySelector(container) : container;
        if (!this.container) return;
        this.init();
    }

    init() {
        const aurora = document.createElement('div');
        aurora.className = 'aurora-bg';
        aurora.innerHTML = `
            <div class="aurora-layer aurora-layer-1"></div>
            <div class="aurora-layer aurora-layer-2"></div>
            <div class="aurora-layer aurora-layer-3"></div>
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .aurora-bg {
                position: fixed;
                inset: 0;
                z-index: -8;
                overflow: hidden;
            }
            .aurora-layer {
                position: absolute;
                width: 200%;
                height: 200%;
                background: linear-gradient(
                    45deg,
                    transparent 0%,
                    rgba(var(--primary-rgb), 0.03) 25%,
                    transparent 50%,
                    rgba(var(--secondary-rgb), 0.03) 75%,
                    transparent 100%
                );
                animation: auroraMove 30s ease-in-out infinite;
            }
            .aurora-layer-1 {
                top: -50%;
                left: -50%;
                animation-delay: 0s;
            }
            .aurora-layer-2 {
                top: -30%;
                left: -30%;
                animation-delay: -10s;
                animation-duration: 35s;
            }
            .aurora-layer-3 {
                top: -70%;
                left: -70%;
                animation-delay: -20s;
                animation-duration: 40s;
            }
            @keyframes auroraMove {
                0%, 100% { transform: translate(0, 0) rotate(0deg); }
                33% { transform: translate(5%, 5%) rotate(120deg); }
                66% { transform: translate(-5%, 5%) rotate(240deg); }
            }
        `;
        
        document.head.appendChild(style);
        this.container.appendChild(aurora);
    }
}

// Add keyframes for floating shapes
const floatKeyframes = `
@keyframes floatShape {
    0%, 100% {
        transform: translateY(0) rotate(0deg) scale(1);
    }
    25% {
        transform: translateY(-30px) rotate(90deg) scale(1.1);
    }
    50% {
        transform: translateY(-15px) rotate(180deg) scale(0.95);
    }
    75% {
        transform: translateY(-40px) rotate(270deg) scale(1.05);
    }
}
`;

if (!document.getElementById('floating-shapes-style')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'floating-shapes-style';
    styleSheet.textContent = floatKeyframes;
    document.head.appendChild(styleSheet);
}

// Export
window.ParticleSystem = ParticleSystem;
window.FloatingShapes = FloatingShapes;
window.AuroraBackground = AuroraBackground;
