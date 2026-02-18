const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

function toggleMenu(){
    navLinks.classList.toggle('show');
    navToggle.classList.toggle('open');
}

navToggle && navToggle.addEventListener('click', toggleMenu);

// Close mobile menu when a link is clicked
navLinks && navLinks.addEventListener('click', (e) => {
    if(e.target.tagName === 'A'){
        navLinks.classList.remove('show');
        navToggle.classList.remove('open');
    }
});

// Simple active link on scroll
const links = document.querySelectorAll('.nav-links a');
function setActiveLink(){
    let fromTop = window.scrollY + 80;
    links.forEach(link => {
        const section = document.querySelector(link.getAttribute('href'));
        if(section && section.offsetTop <= fromTop && (section.offsetTop + section.offsetHeight) > fromTop){
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', setActiveLink);
setActiveLink();

// Theme (dark/light) toggle with persistence
function applyTheme(theme){
    if(theme === 'light'){
        body.classList.add('light');
        if(themeToggle) themeToggle.textContent = '☀️';
    } else {
        body.classList.remove('light');
        if(themeToggle) themeToggle.textContent = '🌙';
    }
}

function toggleTheme(){
    const isLight = body.classList.toggle('light');
    applyTheme(isLight ? 'light' : 'dark');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

if(themeToggle){
    themeToggle.addEventListener('click', toggleTheme);
}

// initialize theme from localStorage or system
const saved = localStorage.getItem('theme');
if(saved){
    applyTheme(saved);
} else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches){
    applyTheme('light');
} else {
    applyTheme('dark');
}
