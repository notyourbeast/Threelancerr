// Three Lancer - Interactive JavaScript

// Cursor Follower (only on non-touch devices)
const cursorFollower = document.getElementById('cursor-follower');
let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

// Check if device supports hover
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (!isTouchDevice && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursorFollower.style.left = followerX - 12 + 'px';
        cursorFollower.style.top = followerY - 12 + 'px';
        
        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Interactive hover effects for cursor
    const interactiveElements = document.querySelectorAll('a, button, .service-item, .project-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorFollower.style.transform = 'scale(1.5)';
            cursorFollower.style.borderColor = 'rgba(255, 255, 255, 0.4)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorFollower.style.transform = 'scale(1)';
            cursorFollower.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        });
    });
} else if (cursorFollower) {
    cursorFollower.style.display = 'none';
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        mobileMenu.classList.toggle('hidden');
        
        // Update button icon
        const icon = mobileMenuBtn.querySelector('svg path');
        if (mobileMenu.classList.contains('open')) {
            icon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
        } else {
            icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        }
    });
    
    // Close menu when clicking a link
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('svg path');
            icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        });
    });
}

// Statement Text Animation
const statementTexts = [
    'systems that scale',
    'infrastructure that works',
    'code that performs',
    'solutions that last'
];

let currentStatementIndex = 0;
const statementElement = document.getElementById('statement-text');

function rotateStatement() {
    currentStatementIndex = (currentStatementIndex + 1) % statementTexts.length;
    statementElement.style.opacity = '0';
    
    setTimeout(() => {
        statementElement.textContent = statementTexts[currentStatementIndex];
        statementElement.style.opacity = '1';
    }, 500);
}

setInterval(rotateStatement, 4000);

// System Canvas Visualization
const canvas = document.getElementById('system-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Node class for system visualization
class Node {
    constructor(x, y, label) {
        this.x = x;
        this.y = y;
        this.label = label;
        this.radius = 30;
        this.targetX = x;
        this.targetY = y;
        this.vx = 0;
        this.vy = 0;
    }
    
    update() {
        this.x += (this.targetX - this.x) * 0.1;
        this.y += (this.targetY - this.y) * 0.1;
    }
    
    draw() {
        // Draw connection lines
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 2;
        
        // Draw node
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#000';
        ctx.fill();
        ctx.stroke();
        
        // Draw label
        ctx.fillStyle = '#000';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(this.label, this.x, this.y + this.radius + 20);
    }
}

// Create nodes
const nodes = [];
const nodeLabels = ['Frontend', 'API', 'Database', 'Cache', 'CDN', 'Queue'];

function initNodes() {
    nodes.length = 0;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.3;
    
    nodeLabels.forEach((label, i) => {
        const angle = (i / nodeLabels.length) * Math.PI * 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        nodes.push(new Node(x, y, label));
    });
}

initNodes();

// Animate system canvas
let mousePos = { x: 0, y: 0 };

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mousePos.x = e.clientX - rect.left;
    mousePos.y = e.clientY - rect.top;
});

function animateSystem() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw connections
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
        }
    }
    
    // Update and draw nodes
    nodes.forEach((node, i) => {
        // Slight attraction to mouse
        const dx = mousePos.x - node.x;
        const dy = mousePos.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 200) {
            node.targetX = node.x + (dx / dist) * 5;
            node.targetY = node.y + (dy / dist) * 5;
        } else {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const radius = Math.min(canvas.width, canvas.height) * 0.3;
            const angle = (i / nodes.length) * Math.PI * 2;
            node.targetX = centerX + Math.cos(angle) * radius;
            node.targetY = centerY + Math.sin(angle) * radius;
        }
        
        node.update();
        node.draw();
    });
    
    requestAnimationFrame(animateSystem);
}

animateSystem();

// Multi-Monitor Command Center
const monitorFrames = document.querySelectorAll('.monitor-frame');
const processSection = document.getElementById('process');

let currentActivePhase = 0;
let animationTimeouts = [];
let animationIntervals = [];
let autoPlayInterval = null;
let isAutoPlaying = false;
let completedPhases = new Set(); // Track which phases have completed their animations

// Phase data for animations
const phaseData = {
    1: {
        metrics: [
            { id: 'metric-1-1', fill: 'fill-1-1', target: 100, label: 'System Audit' },
            { id: 'metric-1-2', fill: 'fill-1-2', target: 100, label: 'Requirements' },
            { id: 'metric-1-3', fill: 'fill-1-3', target: 100, label: 'Risk Analysis' }
        ]
    },
    2: {
        stacks: ['Frontend', 'Backend', 'Infrastructure']
    },
    3: {
        logs: [
            { text: 'Building project...', delay: 500 },
            { text: 'Running tests...', delay: 1500 },
            { text: 'Deploying to production...', delay: 2500 }
        ],
        stats: {
            tests: { target: 156, duration: 2000 },
            commits: { target: 42, duration: 2500 },
            deploys: { target: 3, duration: 3000 }
        }
    },
    4: {
        charts: [
            { id: 'fill-response', value: 'value-response', target: 85, text: '120ms', delay: 500 },
            { id: 'fill-uptime', value: 'value-uptime', target: 99, text: '99.97%', delay: 1000 },
            { id: 'fill-speed', value: 'value-speed', target: 92, text: '1.2s', delay: 1500 }
        ]
    }
};

function resetPhase(phaseNum) {
    // Reset phase 1
    if (phaseNum === 1) {
        ['metric-1-1', 'metric-1-2', 'metric-1-3'].forEach((id, index) => {
            const valueEl = document.getElementById(id);
            const fillEl = document.getElementById(`fill-${id.split('-').slice(1).join('-')}`);
            if (valueEl) valueEl.textContent = '0%';
            if (fillEl) fillEl.style.width = '0%';
        });
    }
    
    // Reset phase 2
    if (phaseNum === 2) {
        const stackItems = document.querySelectorAll('.stack-item');
        stackItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
        });
    }
    
    // Reset phase 3
    if (phaseNum === 3) {
        ['log-line-1', 'log-line-2', 'log-line-3'].forEach(id => {
            const logLine = document.getElementById(id);
            if (logLine) {
                logLine.classList.remove('active');
                if (id === 'log-line-1') logLine.textContent = 'Initializing...';
                else logLine.textContent = 'Waiting...';
            }
        });
        ['stat-tests', 'stat-commits', 'stat-deploys'].forEach(id => {
            const statEl = document.getElementById(id);
            if (statEl) statEl.textContent = '0';
        });
    }
    
    // Reset phase 4
    if (phaseNum === 4) {
        ['fill-response', 'fill-uptime', 'fill-speed'].forEach(id => {
            const fillEl = document.getElementById(id);
            if (fillEl) fillEl.style.width = '0%';
        });
        ['value-response', 'value-uptime', 'value-speed'].forEach(id => {
            const valueEl = document.getElementById(id);
            if (valueEl) {
                if (id === 'value-response') valueEl.textContent = '--ms';
                else if (id === 'value-uptime') valueEl.textContent = '--%';
                else valueEl.textContent = '--s';
            }
        });
    }
}

function activatePhase(phaseNum, keepState = false) {
    // Don't reset if we're keeping state and phase is already active
    if (!keepState && currentActivePhase === phaseNum) return;
    
    // If keeping state and phase already completed, just mark as active and return
    if (keepState && completedPhases.has(phaseNum)) {
        const targetFrame = monitorFrames[phaseNum - 1];
        if (targetFrame) {
            targetFrame.classList.add('active');
            const status = targetFrame.querySelector('.screen-status');
            if (status) status.textContent = 'ACTIVE';
        }
        return;
    }
    
    // Only clear animations if we're resetting
    if (!keepState) {
        animationTimeouts.forEach(timeout => clearTimeout(timeout));
        animationTimeouts = [];
        animationIntervals.forEach(interval => clearInterval(interval));
        animationIntervals = [];
        
        // Reset previous phase only if not keeping state
        if (currentActivePhase > 0) {
            resetPhase(currentActivePhase);
        }
    }
    
    // Update monitor frames - mark as active but don't remove others
    const targetFrame = monitorFrames[phaseNum - 1];
    if (targetFrame) {
        targetFrame.classList.add('active');
        const status = targetFrame.querySelector('.screen-status');
        if (status) status.textContent = 'ACTIVE';
    }
    
    if (!keepState) {
        currentActivePhase = phaseNum;
    }
    
    // Animate phase 1 (Discovery)
    if (phaseNum === 1) {
        const data = phaseData[1];
        data.metrics.forEach((metric, index) => {
            const timeout = setTimeout(() => {
                const valueEl = document.getElementById(metric.id);
                const fillEl = document.getElementById(metric.fill);
                
                if (valueEl && fillEl) {
                    let progress = 0;
                    const interval = setInterval(() => {
                        progress += 2;
                        if (progress >= metric.target) {
                            progress = metric.target;
                            clearInterval(interval);
                        }
                        valueEl.textContent = progress + '%';
                        fillEl.style.width = progress + '%';
                    }, 30);
                    animationIntervals.push(interval);
                    
                    // Mark phase as completed when all metrics are done
                    if (index === data.metrics.length - 1) {
                        setTimeout(() => {
                            completedPhases.add(1);
                        }, (index * 400) + (metric.target / 2 * 30));
                    }
                }
            }, index * 400);
            animationTimeouts.push(timeout);
        });
    }
    
    // Animate phase 2 (Architecture)
    if (phaseNum === 2) {
        const stackItems = document.querySelectorAll('.stack-item');
        stackItems.forEach((item, index) => {
            const timeout = setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
                
                // Mark phase as completed when last item animates
                if (index === stackItems.length - 1) {
                    setTimeout(() => {
                        completedPhases.add(2);
                    }, 500);
                }
            }, index * 200);
            animationTimeouts.push(timeout);
        });
    }
    
    // Animate phase 3 (Execution)
    if (phaseNum === 3) {
        const data = phaseData[3];
        
        // Animate log lines
        data.logs.forEach((log, index) => {
            const timeout = setTimeout(() => {
                const logLine = document.getElementById(`log-line-${index + 1}`);
                if (logLine) {
                    logLine.textContent = log.text;
                    logLine.classList.add('active');
                }
            }, log.delay);
            animationTimeouts.push(timeout);
        });
        
        // Animate stats
        Object.keys(data.stats).forEach((stat, index) => {
            const statEl = document.getElementById(`stat-${stat}`);
            const config = data.stats[stat];
            
            if (statEl) {
                const timeout = setTimeout(() => {
                    let current = 0;
                    const increment = config.target / (config.duration / 16);
                    const interval = setInterval(() => {
                        current += increment;
                        if (current >= config.target) {
                            current = config.target;
                            clearInterval(interval);
                        }
                        statEl.textContent = Math.floor(current);
                    }, 16);
                    animationIntervals.push(interval);
                }, index * 500);
                animationTimeouts.push(timeout);
            }
        });
        
        // Mark phase 3 as completed after all animations
        setTimeout(() => {
            completedPhases.add(3);
        }, Math.max(...data.logs.map(l => l.delay)) + 1000);
    }
    
    // Animate phase 4 (Optimization)
    if (phaseNum === 4) {
        const data = phaseData[4];
        
        data.charts.forEach((chart, index) => {
            const timeout = setTimeout(() => {
                const fillEl = document.getElementById(chart.id);
                const valueEl = document.getElementById(chart.value);
                
                if (fillEl && valueEl) {
                    let progress = 0;
                    const interval = setInterval(() => {
                        progress += 1;
                        if (progress >= chart.target) {
                            progress = chart.target;
                            clearInterval(interval);
                            valueEl.textContent = chart.text;
                        }
                        fillEl.style.width = progress + '%';
                    }, 20);
                    animationIntervals.push(interval);
                }
            }, chart.delay);
            animationTimeouts.push(timeout);
        });
        
        // Mark phase 4 as completed after all charts animate
        setTimeout(() => {
            completedPhases.add(4);
        }, Math.max(...data.charts.map(c => c.delay)) + 2000);
    }
}

// Auto-play function that cycles through all phases with 1 second stagger
function startAutoPlay() {
    if (isAutoPlaying) return;
    
    isAutoPlaying = true;
    
    // Activate all phases with 1 second difference, keeping their states
    activatePhase(1, true); // Phase 1 starts immediately
    setTimeout(() => activatePhase(2, true), 1000); // Phase 2 after 1 second
    setTimeout(() => activatePhase(3, true), 2000); // Phase 3 after 2 seconds
    setTimeout(() => activatePhase(4, true), 3000); // Phase 4 after 3 seconds
    
    // All phases are now active and will maintain their loaded states
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
    isAutoPlaying = false;
}

// Throttle scroll function for better performance (optional - for manual control)
let scrollTimeout;
let lastScrollTop = 0;

function updateActivePhase() {
    // If auto-play is enabled, don't interfere with scroll
    if (isAutoPlaying) {
        return;
    }
    
    if (scrollTimeout) {
        return;
    }
    
    scrollTimeout = requestAnimationFrame(() => {
        if (!processSection) {
            scrollTimeout = null;
            return;
        }
        
        const sectionTop = processSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        const sectionBottom = processSection.getBoundingClientRect().bottom;
        const triggerPoint = windowHeight * 0.4;
        
        // Only process if section is in view
        if (sectionBottom < 0 || sectionTop > windowHeight) {
            scrollTimeout = null;
            return;
        }
        
        let activePhase = 0;
        
        // Calculate scroll progress within the section
        const sectionHeight = processSection.offsetHeight;
        const scrollProgress = Math.max(0, Math.min(1, (windowHeight - sectionTop) / (sectionHeight + windowHeight)));
        
        // Determine active phase based on scroll progress
        if (scrollProgress < 0.25) {
            activePhase = 1;
        } else if (scrollProgress < 0.5) {
            activePhase = 2;
        } else if (scrollProgress < 0.75) {
            activePhase = 3;
        } else {
            activePhase = 4;
        }
        
        // If we're at the very start of the section, activate phase 1
        if (sectionTop > 0 && sectionTop < windowHeight * 0.5 && activePhase === 0) {
            activePhase = 1;
        }
        
        // Activate phase if changed
        if (activePhase !== currentActivePhase && activePhase > 0) {
            activatePhase(activePhase);
        }
        
        scrollTimeout = null;
    });
}

// Initialize on load
if (processSection && monitorFrames.length > 0) {
    // Start auto-play immediately
    setTimeout(() => {
        startAutoPlay();
    }, 500);
    
    // Optional: Allow scroll to override auto-play (uncomment if needed)
    // window.addEventListener('scroll', updateActivePhase, { passive: true });
    // window.addEventListener('resize', updateActivePhase);
}

// Horizontal Scroll Enhancement
const horizontalScroll = document.getElementById('horizontal-scroll');
let isScrolling = false;

horizontalScroll.addEventListener('scroll', () => {
    if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(() => {
            // Add any scroll-based animations here
            isScrolling = false;
        });
    }
});

// Contact Form Handler
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // In a real implementation, you would send this to a backend
    // For now, we'll just show a success message
    alert('Thank you for your submission. We\'ll respond within 24 hours.');
    
    // Reset form
    contactForm.reset();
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

// Intersection Observer for fade-in animations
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

// Observe service items and project cards
document.querySelectorAll('.service-item, .project-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Resize handler for canvas
window.addEventListener('resize', () => {
    resizeCanvas();
    initNodes();
});

