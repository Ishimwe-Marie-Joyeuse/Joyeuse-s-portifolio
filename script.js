// ===== TYPEWRITER EFFECT =====
const typewriter = document.getElementById('typewriter');
const phrases = [
  'Software Engineer',
  'Backend Developer',
  'Python Developer',
  'Django Developer',
  'Java Developer'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriterEffect() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }
  
  typewriter.textContent = currentPhrase.substring(0, charIndex);
  
  if (!isDeleting && charIndex === currentPhrase.length) {
    setTimeout(() => isDeleting = true, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }
  
  setTimeout(typeWriterEffect, isDeleting ? 50 : 100);
}

if (typewriter) typeWriterEffect();

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU =====
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== SMOOTH SCROLL & ACTIVE NAV =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// ===== REVEAL ANIMATION ON SCROLL =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

// ===== SKILLS TABS =====
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabName = btn.getAttribute('data-tab');
    
    // Remove active from all buttons and contents
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active to clicked button and corresponding content
    btn.classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');
  });
});

// ===== MODAL FUNCTIONALITY =====
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto';
  }
}

// Close modal when pressing Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(modal => {
      modal.classList.remove('open');
    });
    document.body.style.overflow = 'auto';
  }
});

// ===== SCROLL TO TOP =====
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollTop.classList.add('visible');
  } else {
    scrollTop.classList.remove('visible');
  }
});

scrollTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (name && email && subject && message) {
      // Show success message
      formSuccess.classList.add('show');
      
      // Reset form
      contactForm.reset();
      
      // Hide message after 5 seconds
      setTimeout(() => {
        formSuccess.classList.remove('show');
      }, 5000);
      
      // Here you can add code to send the message to a backend
      // For now, we'll just show the success message
      console.log('Form submitted:', { name, email, subject, message });
    }
  });
}

// ===== PROJECT CARD ANIMATIONS =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// ===== FLOATING ANIMATION ENHANCEMENTS =====
// Add smooth parallax effect on mouse move for hero section
const heroImage = document.querySelector('.hero-image');
if (heroImage) {
  document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 900) {
      const x = (window.innerWidth / 2 - e.clientX) / 50;
      const y = (window.innerHeight / 2 - e.clientY) / 50;
      heroImage.style.transform = `translate(${x}px, ${y}px)`;
    }
  });
}

// ===== SKILL CHIP ANIMATIONS =====
document.querySelectorAll('.skill-chip').forEach(chip => {
  chip.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px) scale(1.05)';
  });
  
  chip.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// ===== CERTIFICATE CARD ANIMATIONS =====
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// ===== TIMELINE ANIMATIONS =====
document.querySelectorAll('.timeline-card').forEach((card, index) => {
  card.style.animation = `slideInLeft 0.6s ease forwards`;
  card.style.animationDelay = `${index * 0.2}s`;
  card.style.opacity = '0';
});

// Add animation for timeline cards
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);

// ===== INTERSECTION OBSERVER FOR STATS =====
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate numbers
      const stats = entry.target.querySelectorAll('.stat-num');
      stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 20;
        
        const counter = setInterval(() => {
          current += increment;
          if (current >= target) {
            stat.textContent = stat.textContent;
            clearInterval(counter);
          } else {
            stat.textContent = Math.ceil(current) + '+';
          }
        }, 50);
      });
      
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) {
  statsObserver.observe(aboutStats);
}

// ===== SMOOTH SCROLL BEHAVIOR FOR ALL ELEMENTS =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all tooltips and interactive elements
  console.log('Portfolio loaded and ready!');
});

// ===== DYNAMIC YEAR IN FOOTER =====
const year = new Date().getFullYear();
document.querySelectorAll('.footer-year').forEach(el => {
  el.textContent = year;
});

// ===== PREVENT FORM SUBMISSION IF EMPTY =====
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', (e) => {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--secondary)';
      } else {
        input.style.borderColor = '';
      }
    });
    
    if (!isValid) {
      e.preventDefault();
    }
  });
});
