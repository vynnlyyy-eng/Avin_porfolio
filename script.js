// --- Navbar Menu Toggle & Mobile Navigation ---
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle FontAwesome Icon (Hamburger to Cross)
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
const navItemsMobile = document.querySelectorAll('.nav-links a');
navItemsMobile.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// --- Scroll Effects ---
window.addEventListener('scroll', () => {
    // 1. Add background to Navbar on scroll
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // 2. Active Link Highlight based on scroll position
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Check if viewport is within the section
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// --- Scroll Reveal Animation ---
// Uses Intersection Observer to add 'show' class when elements enter the viewport
const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // Stop observing once shown
        }
    });
}, observerOptions);

// Select all elements to animate
const hiddenElements = document.querySelectorAll(`
    .hero-content, .hero-img, 
    .about-container, 
    .skill-card, 
    .portfolio-item, 
    .contact-container, 
    .section-title
`);

// Add 'hidden' class initially and observe
hiddenElements.forEach((el) => {
    el.classList.add('hidden');
    observer.observe(el);
});

// --- Modal Project Detail ---
const modal = document.getElementById('projectModal');
const closeBtn = document.querySelector('.close-btn');
const detailBtns = document.querySelectorAll('.portfolio-item .btn-outline');

// Elements inside Modal
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');

// Add click event to all "Lihat Detail" buttons
detailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Prevent default anchor behavior
        e.preventDefault(); 
        
        // Find the closest portfolio item to extract data
        const item = btn.closest('.portfolio-item');
        const imgSrc = item.querySelector('.portfolio-img img').src;
        const title = item.querySelector('.portfolio-info h4').innerText;
        const desc = item.querySelector('.portfolio-info p').innerText;

        // Populate Modal
        modalImg.src = imgSrc;
        modalTitle.innerText = title;
        modalDesc.innerText = desc;

        // Show Modal
        if (modal) modal.classList.add('active');
    });
});

// Close Modal when X button is clicked
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}

// Close Modal when clicking outside the content box
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// --- Typewriter Effect ---
const typingElement = document.querySelector('.typing');
// Kata/kalimat yang akan diketik bergantian
const typingWords = ['Siswa XI RPL 1', 'Pelajar SMK', 'Web Frontend Developer', 'Graphic Designer', 'Tech Enthusiast'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = typingWords[wordIndex];
    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500; // Jeda saat kalimat selesai diketik
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length; // Lanjut ke kata berikutnya
        typeSpeed = 500; // Jeda sebelum mengetik kalimat baru
    }

    setTimeout(typeEffect, typeSpeed);
}

// Mulai animasi jika elemen ada
if (typingElement) {
    typeEffect();
}
