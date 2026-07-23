/* ========================================================
   Kishan Kalandoor — Portfolio JS
   Custom cursor · Scroll reveal · Nav · Mobile menu · Web3Forms
   ======================================================== */

/* ─── CUSTOM CURSOR ─── */
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
document.querySelectorAll('a, button, .project-item, .research-card, select').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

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
    formStatus.className = 'form-status';
    formStatus.style.display = 'none';

    const formData = new FormData(form);
    const object = {};
    formData.forEach((value, key) => object[key] = value);
    const json = JSON.stringify(object);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      });
      const data = await res.json();

      if (data.success) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Message sent! I\'ll get back to you soon.';
        form.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      formStatus.className = 'form-status error';
      formStatus.textContent = '✕ Oops! Something went wrong. Email me directly at gmail@kishankalandoor.com';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message →';
    }
  });
}
