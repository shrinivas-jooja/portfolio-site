/* ============================================
   SHREENIVAS JOOJA — Portfolio Interactions
   ============================================ */

// Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1200);
});

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-mobile-link, .nav-mobile-hire').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Process / Skills Interactive Steps
const processSteps = document.querySelectorAll('.process-step');
const processDescs = document.querySelectorAll('.process-desc');
const processVisuals = document.querySelectorAll('.process-visual');

processSteps.forEach(step => {
    step.addEventListener('click', () => {
        const idx = step.dataset.step;

        // Update active step
        processSteps.forEach(s => s.classList.remove('active'));
        processDescs.forEach(d => d.classList.remove('active'));
        processVisuals.forEach(v => v.classList.remove('active'));

        step.classList.add('active');
        document.querySelector(`.process-desc[data-step="${idx}"]`).classList.add('active');
        document.querySelector(`.process-visual[data-step="${idx}"]`).classList.add('active');
    });
});

// Auto-cycle process steps
let currentStep = 0;
const totalSteps = processSteps.length;

setInterval(() => {
    currentStep = (currentStep + 1) % totalSteps;

    processSteps.forEach(s => s.classList.remove('active'));
    processDescs.forEach(d => d.classList.remove('active'));
    processVisuals.forEach(v => v.classList.remove('active'));

    processSteps[currentStep].classList.add('active');
    processDescs[currentStep].classList.add('active');
    processVisuals[currentStep].classList.add('active');
}, 4000);

// Scroll Reveal Animations
const revealElements = document.querySelectorAll(
    '.about-title, .about-body, .experience-header, .experience-row, ' +
    '.projects-header, .project-row, .process-card, ' +
    '.education-title, .edu-card, .certifications, ' +
    '.contact-top, .contact-info-row, .footer-name'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            const offset = 100;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// Parallax + Interactive 3D tilt on hero portrait
const heroSection = document.getElementById('home');
const heroPortrait3d = document.getElementById('heroPortrait3d');
const heroNameBg = document.querySelector('.hero-name-bg');

if (heroSection && heroPortrait3d) {
    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const rotateY = x * 18;
        const rotateX = -y * 12;

        heroPortrait3d.style.animation = 'none';
        heroPortrait3d.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(30px) scale(1.03)`;

        if (heroNameBg) {
            heroNameBg.style.transform = `translate(${-x * 20}px, ${-y * 14}px)`;
        }
    });

    heroSection.addEventListener('mouseleave', () => {
        heroPortrait3d.style.animation = 'portrait3dFloat 6s ease-in-out infinite';
        heroPortrait3d.style.transform = '';
        if (heroNameBg) {
            heroNameBg.style.transform = '';
        }
    });
}

window.addEventListener('scroll', () => {
    const portrait = document.querySelector('.hero-portrait');
    if (portrait) {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            portrait.style.transform = `translateX(-50%) translateY(${scrolled * 0.15}px)`;
        }
    }
});

/*
 * From Uiverse.io by Smit-Prajapati - https://uiverse.io/Smit-Prajapati/smart-liger-5
 * MIT License, Copyright (c) Smit-Prajapati (Smit Prajapati)
 */
const PROJECT_DOMAINS = [
    {
        id: 'software',
        label: 'Software & Full-Stack',
        projects: [
            {
                title: 'SmartTAG – Smart Lost and Found System',
                description: 'A web-based lost-and-found platform designed for schools and institutions. It uses dynamic QR codes to identify lost items, connect them with their owners, and support notifications to parents or relevant users.',
                technologies: ['React.js', 'FastAPI', 'Supabase', 'REST APIs', 'QR codes'],
                badge: '1st Place – ThinkSynk Hackathon',
                github: 'https://github.com/shrinivas-jooja/SmartTag'
            },
            {
                title: 'ClassShare – Temporary File-Sharing Platform',
                description: 'A student-focused file-sharing application that allows users to share classroom materials through unique session codes without requiring account registration. Includes automatic deletion of shared files after a limited period.',
                technologies: ['React.js', 'Vite', 'FastAPI', 'Supabase'],
                badge: '',
                github: ''
            }
        ]
    },
    {
        id: 'aiml',
        label: 'AI & Machine Learning',
        projects: [
            {
                title: 'MemoryTimelineAI',
                description: 'An AI-powered learning assistant that converts uploaded PDFs and notes into visual timelines, helping students understand, organize, and revise information using document processing, semantic search, and RAG.',
                technologies: ['React.js', 'Vite', 'Python', 'FastAPI', 'ChromaDB', 'Sentence Transformers', 'RAG', 'pypdf'],
                badge: '',
                github: 'https://github.com/shrinivas-jooja/MemoryTimeLineAI'
            },
            {
                title: 'AI-Based Dementia Risk Prediction System',
                description: 'An AI/ML-based system designed to assess potential dementia risk using speech, memory-related inputs, and cognitive assessment activities. Machine learning models analyze input features and generate risk predictions.',
                technologies: ['Python', 'Scikit-learn', 'Machine Learning', 'Random Forest', 'SVM', 'Logistic Regression', 'XGBoost'],
                badge: '',
                github: ''
            },
            {
                title: 'Cancer Prediction System',
                description: 'A machine learning project that analyzes medical dataset features to classify or predict cancer-related outcomes, paired with backend API and SQL database integration.',
                technologies: ['Python', 'Scikit-learn', 'Machine Learning', 'SQL', 'REST APIs'],
                badge: '',
                github: ''
            },
            {
                title: 'AI-Based EV Battery Performance Monitoring System',
                description: 'An EV battery monitoring and predictive maintenance project that analyzes voltage, current, temperature, and cell-level measurements to classify battery conditions as Normal, Warning, or Critical, with planned ESP32 integration.',
                technologies: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'FastAPI', 'ESP32', 'IoT sensors'],
                badge: 'Preliminary model trained & tested; live hardware integration planned',
                github: 'https://github.com/shrinivas-jooja/ev-battery-health-monitoring'
            }
        ]
    },
    {
        id: 'embedded',
        label: 'Embedded Systems & VLSI',
        projects: [
            {
                title: 'Smart Car Parking Management System',
                description: 'An embedded system designed to detect parking-space availability using sensors and a microcontroller, helping manage vehicle parking efficiently.',
                technologies: ['Embedded C', 'Arduino', 'Sensors', 'I²C'],
                badge: '',
                github: ''
            },
            {
                title: 'Coffee Vending Machine Using Verilog HDL',
                description: 'A digital system that models a coffee vending machine using a finite-state machine (FSM), handling user inputs, selection, and vending operations.',
                technologies: ['Verilog HDL', 'Vivado', 'FSM design'],
                badge: '',
                github: ''
            },
            {
                title: 'CMOS Digital Circuit Design',
                description: 'Design and simulation of fundamental CMOS digital circuits, including an inverter, multiplexer, counter, and basic ALU.',
                technologies: ['CMOS', 'VLSI', 'Cadence'],
                badge: '',
                github: ''
            },
            {
                title: 'Smart Irrigation System',
                description: 'An embedded automation concept that uses sensor inputs to monitor soil conditions and control irrigation based on the detected requirements.',
                technologies: ['Arduino', 'Embedded C', 'Sensors'],
                badge: '',
                github: ''
            },
            {
                title: 'STM32 Embedded Systems Projects',
                description: 'Microcontroller-based practice projects involving GPIO configuration, LED blinking, peripheral interfacing, and embedded C programming.',
                technologies: ['STM32', 'Embedded C', 'STM32CubeIDE', 'STM32CubeMX'],
                badge: '',
                github: ''
            }
        ]
    }
];

/*
 * Project Cards
 * From Uiverse.io by Fcodingx - https://uiverse.io/Fcodingx/afraid-lionfish-0
 * MIT License, Copyright (c) Fcodingx
 */
function renderProjectDomains() {
    const container = document.getElementById('projectsDomainsContainer');
    if (!container) return;

    container.innerHTML = PROJECT_DOMAINS.map(domain => {
        const cardsHtml = domain.projects.map((project, idx) => {
            const githubControl = project.github
                ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="fc-btn">GitHub</a>`
                : `<span class="fc-btn fc-btn-muted">Private</span>`;

            return `
            <div class="fc-card">
                <div class="fc-align">
                    <span class="fc-dot fc-dot-1"></span>
                    <span class="fc-dot fc-dot-2"></span>
                    <span class="fc-dot fc-dot-3"></span>
                </div>
                <h1>${project.title}</h1>
                <p class="fc-desc">${project.description}</p>
                <div class="fc-actions">
                    ${githubControl}
                    <button type="button" class="fc-btn js-open-project" data-domain="${domain.id}" data-index="${idx}">Details</button>
                </div>
            </div>`;
        }).join('');

        return `
        <div class="project-domain-group" data-domain="${domain.id}">
            <div class="project-domain-header">
                <h3 class="project-domain-title">${domain.label}</h3>
                <span class="project-domain-count">${domain.projects.length} PROJECTS</span>
            </div>
            <div class="fc-cards-grid">
                ${cardsHtml}
            </div>
        </div>`;
    }).join('');
}

/*
 * Hand of Cards domain showcase
 * From Uiverse.io by musashi-13 - https://uiverse.io/musashi-13/great-robin-10
 * MIT License, Copyright (c) musashi-13 (Karan Hathwar)
 */
function renderDomainHands() {
    const handsGrid = document.getElementById('domainHandsGrid');
    if (!handsGrid) return;

    handsGrid.innerHTML = PROJECT_DOMAINS.map(domain => {
        const totalCards = domain.projects.length + 1;
        const step = totalCards > 1 ? Math.min(18, 90 / (totalCards - 1)) : 0;
        const startAngle = -((totalCards - 1) * step) / 2;

        const cards = domain.projects.map((project, i) => {
            const angle = (startAngle + i * step).toFixed(1);
            return `
                <div class="js-open-project" data-domain="${domain.id}" data-index="${i}" title="${project.title}" style="--fan-angle: ${angle}deg;">
                    <span class="hand-card-index">0${i + 1}</span>
                    <span class="hand-card-name">${project.title}</span>
                    <span class="hand-card-tech">${project.technologies[0] || domain.label}</span>
                </div>
            `;
        });

        const coverAngle = (startAngle + domain.projects.length * step).toFixed(1);
        cards.push(`
            <div class="hand-card-cover js-filter-domain" data-domain="${domain.id}" style="--fan-angle: ${coverAngle}deg;">
                <span class="hand-card-index">${domain.projects.length} PROJECTS</span>
                <span class="hand-card-name">${domain.label}</span>
                <span class="hand-card-tech">Hover to fan →</span>
            </div>
        `);

        return `
        <div class="domain-hand-box">
            <div class="domain-hand-label">${domain.label}</div>
            <div class="domain-hand-hint">Hover to fan projects · Click card for details</div>
            <div class="hand-cards-container">
                ${cards.join('')}
            </div>
        </div>`;
    }).join('');
}

function initProjectInteractions() {
    renderDomainHands();
    renderProjectDomains();

    const filterButtons = document.querySelectorAll('.project-filter-btn');
    const domainGroups = document.querySelectorAll('.project-domain-group');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const selected = btn.dataset.domain;
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            domainGroups.forEach(group => {
                if (selected === 'all' || group.dataset.domain === selected) {
                    group.classList.remove('hidden');
                } else {
                    group.classList.add('hidden');
                }
            });
        });
    });

    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('projectModalClose');
    const modalDomain = document.getElementById('modalDomain');
    const modalTitle = document.getElementById('modalTitle');
    const modalBadge = document.getElementById('modalBadge');
    const modalDesc = document.getElementById('modalDesc');
    const modalTech = document.getElementById('modalTech');
    const modalActions = document.getElementById('modalActions');

    function openModal(domainId, idx) {
        const domain = PROJECT_DOMAINS.find(d => d.id === domainId);
        if (!domain) return;
        const project = domain.projects[Number(idx)];
        if (!project) return;

        modalDomain.textContent = domain.label;
        modalTitle.textContent = project.title;
        modalBadge.textContent = project.badge || '';
        modalDesc.textContent = project.description;
        modalTech.innerHTML = project.technologies.map(t => `<span>${t}</span>`).join('');

        if (project.github) {
            modalActions.innerHTML = `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-modal-link"><i class="fab fa-github"></i> View GitHub Repository</a>`;
        } else {
            modalActions.innerHTML = `<span class="project-modal-note">Repository link not available in current records.</span>`;
        }

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    document.getElementById('projectsDomainsContainer')?.addEventListener('click', (e) => {
        const trigger = e.target.closest('.js-open-project');
        if (trigger) {
            openModal(trigger.dataset.domain, trigger.dataset.index);
        }
    });

    document.getElementById('domainHandsGrid')?.addEventListener('click', (e) => {
        const projectCard = e.target.closest('.js-open-project');
        if (projectCard) {
            openModal(projectCard.dataset.domain, projectCard.dataset.index);
            return;
        }
        const filterTrigger = e.target.closest('.js-filter-domain');
        if (filterTrigger) {
            const targetBtn = document.querySelector(`.project-filter-btn[data-domain="${filterTrigger.dataset.domain}"]`);
            targetBtn?.click();
            document.getElementById('projectsDomainsContainer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    modalClose?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
    });
}

initProjectInteractions();
