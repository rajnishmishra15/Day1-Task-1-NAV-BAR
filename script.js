const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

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
