// ====== HAMBURGER MENU ======
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ====== NAVBAR SCROLL EFFECT ======
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.padding = '0.8rem 6%';
  } else {
    navbar.style.padding = '1.2rem 6%';
  }
});

// ====== SCROLL REVEAL ======
const revealElements = document.querySelectorAll('section, .project-card, .about-card, .skill-category, .cert-card');

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

// ====== ACTIVE NAV LINK ON SCROLL ======
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--accent)';
    }
  });
});

// ====== TYPING EFFECT ON HERO ======
const heroSub = document.querySelector('.hero-sub');
const text = "BCA Student  |  Developer  |  Tech Enthusiast";
heroSub.textContent = '';
let i = 0;

function typeWriter() {
  if (i < text.length) {
    heroSub.textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 45);
  }
}

// Start typing after page load
window.addEventListener('load', () => {
  setTimeout(typeWriter, 800);
});
