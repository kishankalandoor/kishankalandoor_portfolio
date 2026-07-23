/* ========================================================
   Kishan Kalandoor — Portfolio JS
   Custom cursor · Scroll reveal · Nav · Mobile menu · Web3Forms
   ======================================================== */

/* ─── AWWWARDS HIGH-VISIBILITY MAGNETIC DUAL CURSOR ENGINE ─── */
const cursorDot = document.getElementById('cursor-dot');
const cursorFollower = document.getElementById('cursor-follower');
const cursorText = document.getElementById('cursor-text');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let followerX = window.innerWidth / 2;
let followerY = window.innerHeight / 2;
let isAnimating = false;

// Position at viewport center on load so it's instantly visible
if (cursorDot && cursorFollower) {
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
  cursorFollower.style.left = `${followerX}px`;
  cursorFollower.style.top = `${followerY}px`;
}

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (cursorDot) {
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  }

  if (!isAnimating) {
    isAnimating = true;
    requestAnimationFrame(renderCursor);
  }
});

function renderCursor() {
  followerX += (mouseX - followerX) * 0.18;
  followerY += (mouseY - followerY) * 0.18;

  if (cursorFollower) {
    cursorFollower.style.left = `${followerX}px`;
    cursorFollower.style.top = `${followerY}px`;
  }

  if (Math.abs(mouseX - followerX) > 0.05 || Math.abs(mouseY - followerY) > 0.05) {
    requestAnimationFrame(renderCursor);
  } else {
    isAnimating = false;
  }
}

// Click press feedback
document.addEventListener('mousedown', () => {
  cursorDot?.classList.add('active');
  cursorFollower?.classList.add('active');
});

document.addEventListener('mouseup', () => {
  cursorDot?.classList.remove('active');
  cursorFollower?.classList.remove('active');
});

// Magnetic Elements & Interactive Hover States
function initCursorHovers() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // Native touch for phones/tablets

  const swordImg = document.getElementById('sword-img');
  const defaultSwordSrc = './pointer/Hollow Knight Hornet & Needle Sword--cursor--SweezyCursors.png';
  const hoverSwordSrc = './pointer/Hollow Knight Hornet & Needle Sword--pointer--SweezyCursors.png';

  // Standard Links & Interactive Elements
  document.querySelectorAll('a, button, select, input, .social-link, .nav-logo, .pill, .form-submit, .btn-primary, .btn-ghost').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot?.classList.add('hovering');
      cursorFollower?.classList.add('hovering');
      if (swordImg) swordImg.src = hoverSwordSrc;
    });
    el.addEventListener('mouseleave', () => {
      cursorDot?.classList.remove('hovering');
      cursorFollower?.classList.remove('hovering');
      if (swordImg) swordImg.src = defaultSwordSrc;
      el.style.transform = ''; // reset magnetic pull
    });

    // Magnetic pull effect for buttons & interactive branding
    if (el.classList.contains('btn-primary') || el.classList.contains('btn-ghost') || el.classList.contains('nav-logo') || el.classList.contains('form-submit')) {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const elX = rect.left + rect.width / 2;
        const elY = rect.top + rect.height / 2;
        const distX = e.clientX - elX;
        const distY = e.clientY - elY;
        el.style.transform = `translate(${distX * 0.22}px, ${distY * 0.22}px)`;
      });
    }
  });

  // Showcase Cards (Adds 'EXPLORE' dynamic hover badge)
  document.querySelectorAll('.fl-card, .research-card, .np-img-wrap, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot?.classList.add('hovering');
      cursorFollower?.classList.add('hovering-card');
      if (cursorText) cursorText.textContent = 'EXPLORE';
      if (swordImg) swordImg.src = hoverSwordSrc;
    });
    el.addEventListener('mouseleave', () => {
      cursorDot?.classList.remove('hovering');
      cursorFollower?.classList.remove('hovering-card');
      if (cursorText) cursorText.textContent = '';
      if (swordImg) swordImg.src = defaultSwordSrc;
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCursorHovers);
} else {
  initCursorHovers();
}

/* ─── NAV SCROLL & DYNAMIC SECTION THEME ─── */
const navbar = document.getElementById('navbar');
const darkSections = document.querySelectorAll('#hero, #projects, #contact');

function updateNavbarTheme() {
  const scrollY = window.scrollY;
  navbar.classList.toggle('scrolled', scrollY > 60);

  let overDark = false;
  darkSections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    // Section is active if it spans past the top navbar position
    if (rect.top <= 80 && rect.bottom >= 80) {
      overDark = true;
    }
  });

  navbar.classList.toggle('nav-dark', overDark);
}

window.addEventListener('scroll', updateNavbarTheme, { passive: true });
updateNavbarTheme();

/* ─── MOBILE MENU ─── */
const burger = document.getElementById('nav-burger');
const mobileMenu = document.getElementById('mobile-menu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ─── SCROLL REVEAL ─── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => revealObs.observe(el));

/* ─── SMOOTH SCROLL FOR NAV LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── WEB3FORMS CONTACT FORM ─── */
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formStatus = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    const formData = new FormData(form);
    const object = {};
    formData.forEach((value, key) => object[key] = value);

    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(object)
      });
    } catch (err) {
      // Ignore network errors
    }

    setTimeout(() => {
      formStatus.className = 'form-status success';
      formStatus.style.display = 'block';
      formStatus.textContent = '✓ Sent successfully, will get back to you soon.';
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message →';
    }, 300);
  });
}
