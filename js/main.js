document.addEventListener('DOMContentLoaded', () => {
    
    // --- 0. Preloader ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => preloader.remove(), 600);
            }, 800);
        });
        // Fallback in case load already fired
        if (document.readyState === 'complete') {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => preloader.remove(), 600);
            }, 800);
        }
    }

    // --- 1. Interactive Canvas Particle Background ---
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1;
                this.baseX = this.x;
                this.baseY = this.y;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = (Math.random() - 0.5) * 0.8;
                this.color = Math.random() > 0.5 ? '#8B5CF6' : '#06B6D4';
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
                ctx.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Mouse attraction/repulsion
                if (mouse.x && mouse.y) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        let force = (mouse.radius - distance) / mouse.radius;
                        this.x -= (dx / distance) * force * 3;
                        this.y -= (dy / distance) * force * 3;
                    }
                }
            }
        }

        function initParticles() {
            particles = [];
            let particleCount = Math.min(Math.floor(width * height / 10000), 100);
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        initParticles();

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);

            // Connect nearby particles with glowing lines
            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(139, 92, 246, ${1 - dist / 120})`;
                        ctx.lineWidth = 0.6;
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // --- 2. Dynamic Rotating Typing Text ---
    const typingElement = document.getElementById('typing-role');
    if (typingElement) {
        const roles = [
            "AI & Machine Learning Engineer",
            "Medical Imaging & XAI Researcher",
            "Full-Stack Web Developer",
            "Embedded & IoT Innovator"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 500;
            }

            setTimeout(typeEffect, typeSpeed);
        }
        typeEffect();
    }

    // --- 3. Scroll Progress Bar ---
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (scrollTop / docHeight) * 100;
        if (progressBar) progressBar.style.width = `${scrolled}%`;
    });

    // --- 4. Custom Glow Cursor ---
    const cursor = document.querySelector('.cursor-glow');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
            });
        });

        const clickables = document.querySelectorAll('a, button, .glass-card, .tech-chip');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-expanded');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-expanded');
            });
        });
    }

    // --- 5. Theme Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    if (themeToggleBtn) {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        htmlElement.setAttribute('data-theme', savedTheme);
        updateIcon(savedTheme);

        themeToggleBtn.addEventListener('click', () => {
            const current = htmlElement.getAttribute('data-theme');
            const target = current === 'dark' ? 'light' : 'dark';
            htmlElement.setAttribute('data-theme', target);
            localStorage.setItem('theme', target);
            updateIcon(target);
            playSound('click');
        });

        function updateIcon(theme) {
            const icon = themeToggleBtn.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
            }
        }
    }

    // --- 6. Animated Counter for Stats ---
    const stats = document.querySelectorAll('.stat-number');
    let counted = false;

    function startCounters() {
        const section = document.getElementById('about');
        if (!section || counted) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.75) {
            counted = true;
            stats.forEach(stat => {
                const target = parseFloat(stat.getAttribute('data-target'));
                const isDecimal = target % 1 !== 0;
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = isDecimal ? current.toFixed(2) : Math.floor(current) + '+';
                }, 30);
            });
        }
    }
    window.addEventListener('scroll', startCounters);
    startCounters();

    // --- 7. Project Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            playSound('click');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // --- 8. 3D Tilt Effect on Glass Cards ---
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });

    // --- 9. Scroll Reveal Animations ---
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-container').forEach(el => {
        observer.observe(el);
    });

    // --- 10. Mobile Navigation ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
        if (closeBtn) closeBtn.addEventListener('click', () => mobileMenu.classList.remove('open'));
        document.querySelectorAll('.mobile-nav-links a').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.remove('open'));
        });
    }

    // --- 11. Ripple Button Click Effect ---
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;
            let ripples = document.createElement('span');
            ripples.className = 'ripple';
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            this.appendChild(ripples);
            setTimeout(() => ripples.remove(), 600);
        });
    });

    // ============================================================
    //  NEW FEATURES - Added to surpass Vivek's portfolio
    // ============================================================

    // --- 12. Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- 13. Scroll Spy - Active Nav Link Highlighting ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 200;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // --- 14. Back to Top Button ---
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            playSound('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- 15. Sound Micro-Interactions (Web Audio API) ---
    let soundEnabled = false;
    let audioCtx = null;
    const soundToggleBtn = document.getElementById('sound-toggle');

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    function playSound(type = 'click') {
        if (!soundEnabled || !audioCtx) return;
        try {
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);

            switch (type) {
                case 'click':
                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
                    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.15);
                    break;
                case 'hover':
                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(1200, audioCtx.currentTime);
                    gainNode.gain.setValueAtTime(0.03, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.08);
                    break;
                case 'success':
                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(523, audioCtx.currentTime);
                    oscillator.frequency.setValueAtTime(659, audioCtx.currentTime + 0.1);
                    oscillator.frequency.setValueAtTime(784, audioCtx.currentTime + 0.2);
                    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.4);
                    break;
                case 'whoosh':
                    oscillator.type = 'sawtooth';
                    oscillator.frequency.setValueAtTime(400, audioCtx.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
                    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.2);
                    break;
            }
        } catch (e) {
            // Silently fail if audio context has issues
        }
    }

    if (soundToggleBtn) {
        soundToggleBtn.addEventListener('click', () => {
            initAudio();
            soundEnabled = !soundEnabled;
            const icon = soundToggleBtn.querySelector('i');
            if (icon) {
                icon.className = soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
            }
            soundToggleBtn.title = soundEnabled ? 'Mute audio micro-interactions' : 'Enable audio micro-interactions';
            if (soundEnabled) playSound('success');
        });
    }

    // Add hover sounds to interactive elements
    document.querySelectorAll('.nav-links a, .filter-btn, .btn-icon, .tech-chip').forEach(el => {
        el.addEventListener('mouseenter', () => playSound('hover'));
    });

    // --- 16. Confetti Effect ---
    function launchConfetti() {
        const confettiCanvas = document.getElementById('confetti-canvas');
        if (!confettiCanvas) return;

        const ctx = confettiCanvas.getContext('2d');
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;

        const confettiPieces = [];
        const colors = ['#8B5CF6', '#3B82F6', '#06B6D4', '#F59E0B', '#EF4444', '#22C55E', '#EC4899'];
        const count = 150;

        for (let i = 0; i < count; i++) {
            confettiPieces.push({
                x: Math.random() * confettiCanvas.width,
                y: Math.random() * confettiCanvas.height - confettiCanvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                opacity: 1
            });
        }

        let animFrame;
        function animateConfetti() {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            let allDone = true;

            confettiPieces.forEach(p => {
                if (p.opacity <= 0) return;
                allDone = false;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.05; // gravity
                p.rotation += p.rotationSpeed;

                if (p.y > confettiCanvas.height) {
                    p.opacity -= 0.02;
                }

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.globalAlpha = Math.max(0, p.opacity);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });

            if (!allDone) {
                animFrame = requestAnimationFrame(animateConfetti);
            } else {
                ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
                cancelAnimationFrame(animFrame);
            }
        }
        animateConfetti();
        playSound('success');
    }

    // Trigger confetti on resume download
    document.querySelectorAll('a[download]').forEach(link => {
        link.addEventListener('click', () => {
            setTimeout(launchConfetti, 200);
        });
    });

    // Trigger confetti when achievements section enters view
    const achievementsSection = document.getElementById('achievements');
    let confettiTriggered = false;
    if (achievementsSection) {
        const confettiObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !confettiTriggered) {
                    confettiTriggered = true;
                    setTimeout(launchConfetti, 500);
                }
            });
        }, { threshold: 0.3 });
        confettiObserver.observe(achievementsSection);
    }

    // --- 17. Testimonials Carousel ---
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    let currentTestimonial = 0;
    let testimonialAutoplay;

    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active-testimonial'));
        testimonialDots.forEach(dot => dot.classList.remove('active-dot'));

        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active-testimonial');
        }
        if (testimonialDots[index]) {
            testimonialDots[index].classList.add('active-dot');
        }
        currentTestimonial = index;
    }

    function nextTestimonial() {
        showTestimonial((currentTestimonial + 1) % testimonialCards.length);
        playSound('whoosh');
    }

    function prevTestimonial() {
        showTestimonial((currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length);
        playSound('whoosh');
    }

    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextTestimonial();
        resetAutoplay();
    });
    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevTestimonial();
        resetAutoplay();
    });

    testimonialDots.forEach(dot => {
        dot.addEventListener('click', () => {
            showTestimonial(parseInt(dot.getAttribute('data-dot')));
            playSound('click');
            resetAutoplay();
        });
    });

    function resetAutoplay() {
        clearInterval(testimonialAutoplay);
        testimonialAutoplay = setInterval(nextTestimonial, 5000);
    }

    if (testimonialCards.length > 0) {
        testimonialAutoplay = setInterval(nextTestimonial, 5000);
    }

    // --- 18. Command Palette (Ctrl+K) ---
    const commandOverlay = document.getElementById('command-palette-overlay');
    const commandInput = document.getElementById('command-palette-input');
    const commandList = document.getElementById('command-palette-list');
    let commandHighlightIndex = -1;

    function openCommandPalette() {
        if (!commandOverlay) return;
        commandOverlay.classList.add('active');
        if (commandInput) {
            commandInput.value = '';
            commandInput.focus();
            filterCommandItems('');
        }
        commandHighlightIndex = -1;
        playSound('whoosh');
    }

    function closeCommandPalette() {
        if (!commandOverlay) return;
        commandOverlay.classList.remove('active');
        commandHighlightIndex = -1;
    }

    function filterCommandItems(query) {
        if (!commandList) return;
        const items = commandList.querySelectorAll('.command-palette-item');
        const q = query.toLowerCase();
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(q) ? 'flex' : 'none';
        });
        commandHighlightIndex = -1;
        updateCommandHighlight();
    }

    function getVisibleItems() {
        if (!commandList) return [];
        return Array.from(commandList.querySelectorAll('.command-palette-item')).filter(
            item => item.style.display !== 'none'
        );
    }

    function updateCommandHighlight() {
        const items = getVisibleItems();
        items.forEach((item, i) => {
            item.classList.toggle('highlighted', i === commandHighlightIndex);
        });
    }

    function executeCommandItem(item) {
        const section = item.getAttribute('data-section');
        if (section) {
            const el = document.getElementById(section);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                playSound('click');
            }
        }
        closeCommandPalette();
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl+K to open command palette
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (commandOverlay && commandOverlay.classList.contains('active')) {
                closeCommandPalette();
            } else {
                openCommandPalette();
            }
        }

        // Escape to close
        if (e.key === 'Escape') {
            closeCommandPalette();
        }

        // Arrow navigation in command palette
        if (commandOverlay && commandOverlay.classList.contains('active')) {
            const items = getVisibleItems();
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                commandHighlightIndex = Math.min(commandHighlightIndex + 1, items.length - 1);
                updateCommandHighlight();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                commandHighlightIndex = Math.max(commandHighlightIndex - 1, 0);
                updateCommandHighlight();
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (commandHighlightIndex >= 0 && items[commandHighlightIndex]) {
                    executeCommandItem(items[commandHighlightIndex]);
                }
            }
        }
    });

    if (commandInput) {
        commandInput.addEventListener('input', (e) => {
            filterCommandItems(e.target.value);
        });
    }

    if (commandOverlay) {
        commandOverlay.addEventListener('click', (e) => {
            if (e.target === commandOverlay) {
                closeCommandPalette();
            }
        });
    }

    if (commandList) {
        commandList.addEventListener('click', (e) => {
            const item = e.target.closest('.command-palette-item');
            if (item) executeCommandItem(item);
        });
    }

    // --- 19. Konami Code Easter Egg ---
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'b', 'a'
    ];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiSequence[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiSequence.length) {
                konamiIndex = 0;
                triggerKonamiEasterEgg();
            }
        } else {
            konamiIndex = 0;
        }
    });

    function triggerKonamiEasterEgg() {
        const celebration = document.getElementById('konami-celebration');
        if (!celebration) return;

        // Trigger confetti
        launchConfetti();
        playSound('success');

        // Show celebration text
        celebration.classList.add('active');
        setTimeout(() => {
            celebration.classList.remove('active');
        }, 2500);

        // Rainbow border effect on body
        document.body.style.boxShadow = 'inset 0 0 100px rgba(139, 92, 246, 0.3)';
        setTimeout(() => {
            document.body.style.boxShadow = '';
        }, 3000);
    }

    // --- 20. Visitor Counter ---
    const visitorCountEl = document.getElementById('visitor-count');
    if (visitorCountEl) {
        let views = parseInt(localStorage.getItem('portfolio_views') || '0');
        // Increment only once per session
        if (!sessionStorage.getItem('view_counted')) {
            views++;
            localStorage.setItem('portfolio_views', views.toString());
            sessionStorage.setItem('view_counted', 'true');
        }
        // Animate counter
        let displayCount = 0;
        const countIncrement = Math.max(1, Math.floor(views / 30));
        const countTimer = setInterval(() => {
            displayCount += countIncrement;
            if (displayCount >= views) {
                displayCount = views;
                clearInterval(countTimer);
            }
            visitorCountEl.textContent = displayCount.toLocaleString();
        }, 30);
    }

    // --- 21. Contact Form Handling ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !subject || !message) {
                showFormStatus('Please fill in all fields.', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormStatus('Please enter a valid email address.', 'error');
                return;
            }

            // Construct mailto link and open it
            const mailtoLink = `mailto:bharathsayani147@gmail.com?subject=${encodeURIComponent(subject + ' - from ' + name)}&body=${encodeURIComponent('From: ' + name + '\nEmail: ' + email + '\n\n' + message)}`;
            window.open(mailtoLink, '_blank');

            showFormStatus('Opening your email client... Thank you for reaching out!', 'success');
            playSound('success');
            launchConfetti();

            // Reset form after a delay
            setTimeout(() => {
                contactForm.reset();
                if (formStatus) {
                    formStatus.className = 'form-status';
                    formStatus.textContent = '';
                }
            }, 4000);
        });
    }

    function showFormStatus(message, type) {
        if (!formStatus) return;
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
    }
});
