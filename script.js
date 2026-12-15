'use strict';

const projects = [
    { id: 'calculator-app', name: 'Calculator App', description: 'A fully functional calculator with keyboard support, memory functions, and clean UI.', category: 'utilities', tech: ['HTML', 'CSS', 'JavaScript'], icon: '🧮', liveUrl: 'https://shivambth.github.io/calculator-app', repoUrl: 'https://github.com/shivambth/calculator-app' },
    { id: 'scientific-calculator', name: 'Scientific Calculator', description: 'Advanced calculator with trigonometry, logarithms, constants, and memory registers.', category: 'utilities', tech: ['HTML', 'CSS', 'JavaScript'], icon: '🔬', liveUrl: 'https://shivambth.github.io/scientific-calculator', repoUrl: 'https://github.com/shivambth/scientific-calculator' },
    { id: 'weather-app', name: 'Weather App', description: 'Real-time weather forecasts with location search, 5-day forecast, and dynamic backgrounds.', category: 'utilities', tech: ['HTML', 'CSS', 'JavaScript', 'API'], icon: '🌤️', liveUrl: 'https://shivambth.github.io/weather-app', repoUrl: 'https://github.com/shivambth/weather-app' },
    { id: 'todo-list', name: 'Todo List', description: 'Task manager with categories, priorities, due dates, filtering, and bulk actions.', category: 'productivity', tech: ['HTML', 'CSS', 'JavaScript'], icon: '✅', liveUrl: 'https://shivambth.github.io/todo-list', repoUrl: 'https://github.com/shivambth/todo-list' },
    { id: 'notes-app', name: 'Notes App', description: 'Markdown notes with live preview, tags, search, and localStorage persistence.', category: 'productivity', tech: ['HTML', 'CSS', 'JavaScript'], icon: '📝', liveUrl: 'https://shivambth.github.io/notes-app', repoUrl: 'https://github.com/shivambth/notes-app' },
    { id: 'expense-tracker', name: 'Expense Tracker', description: 'Track income and expenses with charts, categories, and monthly summaries.', category: 'productivity', tech: ['HTML', 'CSS', 'JavaScript', 'Chart.js'], icon: '💰', liveUrl: 'https://shivambth.github.io/expense-tracker', repoUrl: 'https://github.com/shivambth/expense-tracker' },
    { id: 'password-generator', name: 'Password Generator', description: 'Cryptographically secure password generator with strength meter and passphrase mode.', category: 'utilities', tech: ['HTML', 'CSS', 'JavaScript'], icon: '🔐', liveUrl: 'https://shivambth.github.io/password-generator', repoUrl: 'https://github.com/shivambth/password-generator' },
    { id: 'quiz-application', name: 'Quiz Application', description: 'Interactive quiz with multiple categories, difficulty levels, and score tracking.', category: 'tools', tech: ['HTML', 'CSS', 'JavaScript', 'API'], icon: '❓', liveUrl: 'https://shivambth.github.io/quiz-application', repoUrl: 'https://github.com/shivambth/quiz-application' },
    { id: 'snake-game', name: 'Snake Game', description: 'Classic snake game with smooth controls, high scores, and customizable settings.', category: 'games', tech: ['HTML', 'CSS', 'JavaScript'], icon: '🐍', liveUrl: 'https://shivambth.github.io/snake-game', repoUrl: 'https://github.com/shivambth/snake-game' },
    { id: 'study-planner', name: 'Study Planner', description: 'Weekly study planner with drag-and-drop scheduling and progress tracking.', category: 'productivity', tech: ['HTML', 'CSS', 'JavaScript', 'Chart.js'], icon: '📚', liveUrl: 'https://shivambth.github.io/study-planner', repoUrl: 'https://github.com/shivambth/study-planner' },
    { id: 'tic-tac-toe', name: 'Tic-Tac-Toe', description: 'Tic-tac-toe with minimax AI, win animations, and score tracking.', category: 'games', tech: ['HTML', 'CSS', 'JavaScript'], icon: '⭕', liveUrl: 'https://shivambth.github.io/tic-tac-toe', repoUrl: 'https://github.com/shivambth/tic-tac-toe' },
    { id: '2048-puzzle', name: '2048 Puzzle', description: 'Classic 2048 tile-merging puzzle with smooth animations and high score.', category: 'games', tech: ['HTML', 'CSS', 'JavaScript'], icon: '🎯', liveUrl: 'https://shivambth.github.io/2048-puzzle', repoUrl: 'https://github.com/shivambth/2048-puzzle' },
    { id: 'typing-speed-test', name: 'Typing Speed Test', description: 'Measure typing speed (WPM) and accuracy with timed tests and history.', category: 'tools', tech: ['HTML', 'CSS', 'JavaScript'], icon: '⌨️', liveUrl: 'https://shivambth.github.io/typing-speed-test', repoUrl: 'https://github.com/shivambth/typing-speed-test' },
    { id: 'clock-stopwatch', name: 'Clock & Stopwatch', description: 'Analog/digital clock with stopwatch, timer, and lap tracking.', category: 'tools', tech: ['HTML', 'CSS', 'JavaScript'], icon: '⏱️', liveUrl: 'https://shivambth.github.io/clock-stopwatch', repoUrl: 'https://github.com/shivambth/clock-stopwatch' },
    { id: 'portfolio-website', name: 'Portfolio Website', description: 'This very portfolio — built with vanilla HTML, CSS, and JavaScript.', category: 'tools', tech: ['HTML', 'CSS', 'JavaScript'], icon: '🌐', liveUrl: 'https://shivambth.github.io/portfolio-website', repoUrl: 'https://github.com/shivambth/portfolio-website' }
];

/* Theme Management */
const ThemeManager = {
    STORAGE_KEY: 'portfolio-theme',
    init() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = saved || (prefersDark ? 'dark' : 'light');
        this.apply(theme);
        this.bindToggle();
    },
    apply(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(this.STORAGE_KEY, theme);
    },
    toggle() {
        const current = document.documentElement.getAttribute('data-theme');
        this.apply(current === 'dark' ? 'light' : 'dark');
    },
    bindToggle() {
        const btn = document.getElementById('theme-toggle');
        if (btn) btn.addEventListener('click', () => this.toggle());
    }
};

/* Mobile Navigation */
const MobileNav = {
    init() {
        const hamburger = document.getElementById('nav-hamburger');
        const nav = document.getElementById('nav-menu');
        if (!hamburger || !nav) return;
        hamburger.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', String(open));
        });
        nav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }
};

/* Active Nav Link on Scroll */
const ScrollSpy = {
    init() {
        const sections = document.querySelectorAll('section[id]');
        const links = document.querySelectorAll('.nav-link');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    links.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach(s => observer.observe(s));
    }
};

/* Animated Counters */
const Counters = {
    init() {
        const numbers = document.querySelectorAll('.stat-number[data-count]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animate(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        numbers.forEach(n => observer.observe(n));
    },
    animate(el) {
        const target = parseInt(el.dataset.count, 10);
        const duration = 1500;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }
};

/* Skill Bar Animation */
const SkillBars = {
    init() {
        const fills = document.querySelectorAll('.skill-fill[data-width]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.width = entry.target.dataset.width + '%';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        fills.forEach(f => observer.observe(f));
    }
};

/* Reveal on Scroll */
const Reveal = {
    init() {
        const elements = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        elements.forEach(el => observer.observe(el));
    }
};

/* Project Rendering & Filtering */
const ProjectGrid = {
    grid: null,
    activeFilter: 'all',
    init() {
        this.grid = document.getElementById('projects-grid');
        if (!this.grid) return;
        this.render();
        this.bindFilters();
    },
    render() {
        this.grid.innerHTML = '';
        const filtered = this.activeFilter === 'all'
            ? projects
            : projects.filter(p => p.category === this.activeFilter);
        filtered.forEach(project => {
            const card = document.createElement('article');
            card.className = 'project-card';
            card.dataset.category = project.category;
            card.innerHTML = `
                <div class="project-thumb" aria-hidden="true">
                    <span style="font-size:3rem">${project.icon}</span>
                </div>
                <div class="project-info">
                    <h3>${this.escape(project.name)}</h3>
                    <p>${this.escape(project.description)}</p>
                    <div class="project-tags">
                        ${project.tech.map(t => `<span class="tag${t === project.tech[0] ? ' primary' : ''}">${this.escape(t)}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Demo</a>
                        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Source</a>
                    </div>
                </div>
            `;
            this.grid.appendChild(card);
        });
    },
    bindFilters() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.activeFilter = btn.dataset.filter;
                this.render();
            });
        });
    },
    escape(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
};

/* Contact Form */
const ContactForm = {
    init() {
        const form = document.getElementById('contact-form');
        if (!form) return;
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const note = document.getElementById('form-note');
            if (note) {
                note.textContent = 'Thanks! This is a demo — reach out via GitHub instead.';
                note.style.color = 'var(--accent)';
            }
            form.reset();
        });
    }
};

/* Footer Year */
const FooterYear = {
    init() {
        const el = document.getElementById('current-year');
        if (el) el.textContent = new Date().getFullYear();
    }
};

/* Initialization */
document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    MobileNav.init();
    ScrollSpy.init();
    Counters.init();
    SkillBars.init();
    Reveal.init();
    ProjectGrid.init();
    ContactForm.init();
    FooterYear.init();
});