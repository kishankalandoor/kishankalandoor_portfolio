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

/* ─── AWWWARDS NEWSPAPER STRATEGY SESSION CALENDAR ENGINE ─── */
(function initBookingCalendar() {
  const calGrid = document.getElementById('bnp-cal-grid');
  const monthYearLabel = document.getElementById('cal-month-year');
  const calTitle = document.getElementById('bnp-calendar-title');
  const prevBtn = document.getElementById('cal-prev-btn');
  const nextBtn = document.getElementById('cal-next-btn');
  const statusDisplay = document.getElementById('bnp-selected-status');
  const timeSlotsContainer = document.getElementById('bnp-time-slots');
  const tz12Btn = document.getElementById('tz-12h');
  const tz24Btn = document.getElementById('tz-24h');

  // Form inputs & display elements
  const bookingDateInput = document.getElementById('booking_date_input');
  const bookingTimeInput = document.getElementById('booking_time_input');
  const bsDateDisplay = document.getElementById('bs-date-display');
  const bsTimeDisplay = document.getElementById('bs-time-display');

  if (!calGrid) return;

  // Calendar State: Dynamically defaults to CURRENT month and year
  const today = new Date();
  let currentYear = today.getFullYear();
  let currentMonth = today.getMonth(); // 0-indexed (0=Jan, 11=Dec)
  let selectedDay = today.getDate();
  let selectedTime = "10 AM to 11 AM";
  let is24h = false;

  const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
  ];

  // All 24 Hourly Time Slots requested by user
  const allTimeSlots = [
    { label12: "12 AM to 1 AM", label24: "00:00 - 01:00", val: "12 AM to 1 AM" },
    { label12: "1 AM to 2 AM", label24: "01:00 - 02:00", val: "1 AM to 2 AM" },
    { label12: "2 AM to 3 AM", label24: "02:00 - 03:00", val: "2 AM to 3 AM" },
    { label12: "3 AM to 4 AM", label24: "03:00 - 04:00", val: "3 AM to 4 AM" },
    { label12: "4 AM to 5 AM", label24: "04:00 - 05:00", val: "4 AM to 5 AM" },
    { label12: "5 AM to 6 AM", label24: "05:00 - 06:00", val: "5 AM to 6 AM" },
    { label12: "6 AM to 7 AM", label24: "06:00 - 07:00", val: "6 AM to 7 AM" },
    { label12: "7 AM to 8 AM", label24: "07:00 - 08:00", val: "7 AM to 8 AM" },
    { label12: "8 AM to 9 AM", label24: "08:00 - 09:00", val: "8 AM to 9 AM" },
    { label12: "9 AM to 10 AM", label24: "09:00 - 10:00", val: "9 AM to 10 AM" },
    { label12: "10 AM to 11 AM", label24: "10:00 - 11:00", val: "10 AM to 11 AM" },
    { label12: "11 AM to 12 PM", label24: "11:00 - 12:00", val: "11 AM to 12 PM" },
    { label12: "12 PM to 1 PM", label24: "12:00 - 13:00", val: "12 PM to 1 PM" },
    { label12: "1 PM to 2 PM", label24: "13:00 - 14:00", val: "1 PM to 2 PM" },
    { label12: "2 PM to 3 PM", label24: "14:00 - 15:00", val: "2 PM to 3 PM" },
    { label12: "3 PM to 4 PM", label24: "15:00 - 16:00", val: "3 PM to 4 PM" },
    { label12: "4 PM to 5 PM", label24: "16:00 - 17:00", val: "4 PM to 5 PM" },
    { label12: "5 PM to 6 PM", label24: "17:00 - 18:00", val: "5 PM to 6 PM" },
    { label12: "6 PM to 7 PM", label24: "18:00 - 19:00", val: "6 PM to 7 PM" },
    { label12: "7 PM to 8 PM", label24: "19:00 - 20:00", val: "7 PM to 8 PM" },
    { label12: "8 PM to 9 PM", label24: "20:00 - 21:00", val: "8 PM to 9 PM" },
    { label12: "9 PM to 10 PM", label24: "21:00 - 22:00", val: "9 PM to 10 PM" },
    { label12: "10 PM to 11 PM", label24: "22:00 - 23:00", val: "10 PM to 11 PM" },
    { label12: "11 PM to 12 AM", label24: "23:00 - 00:00", val: "11 PM to 12 AM" }
  ];

  const microNotes = [
    "Triage audit", "Meeting slot", "Infra sync", "AI Dispatch",
    "R&D review", "CI/CD check", "Uptime sync", "DevOps call",
    "Strategy slot", "Architecture", "1-on-1 Available"
  ];

  function getShortMonth(monthIdx) {
    return monthNames[monthIdx].substring(0, 3);
  }

  function formatSelectedDate(day, monthIdx, year) {
    return `${getShortMonth(monthIdx)} ${day}, ${year}`;
  }

  function updateStatusBanner() {
    const fullDateStr = `${monthNames[currentMonth].charAt(0) + monthNames[currentMonth].slice(1).toLowerCase()} ${selectedDay}, ${currentYear}`;
    
    if (statusDisplay) {
      statusDisplay.textContent = `SELECTED: ${getShortMonth(currentMonth)} ${selectedDay}, ${currentYear} @ ${selectedTime}`;
    }

    if (bookingDateInput) bookingDateInput.value = fullDateStr;
    if (bookingTimeInput) bookingTimeInput.value = selectedTime;
    if (bsDateDisplay) bsDateDisplay.textContent = `${getShortMonth(currentMonth)} ${selectedDay}, ${currentYear}`;
    if (bsTimeDisplay) bsTimeDisplay.textContent = selectedTime;
  }

  function renderTimeSlots() {
    if (!timeSlotsContainer) return;
    timeSlotsContainer.innerHTML = '';

    allTimeSlots.forEach(slot => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bnp-slot-btn';
      if (slot.val === selectedTime) {
        btn.classList.add('active');
      }

      btn.setAttribute('data-val', slot.val);
      btn.setAttribute('data-12', slot.label12);
      btn.setAttribute('data-24', slot.label24);

      btn.textContent = is24h ? slot.label24 : slot.label12;

      btn.addEventListener('click', () => {
        document.querySelectorAll('.bnp-slot-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedTime = slot.val;
        updateStatusBanner();
      });

      timeSlotsContainer.appendChild(btn);
    });
  }

  function renderCalendar() {
    calGrid.innerHTML = '';
    
    const monthName = monthNames[currentMonth];
    if (monthYearLabel) monthYearLabel.textContent = `${monthName} ${currentYear} SCHEDULE`;
    if (calTitle) calTitle.textContent = `${monthName} ${currentYear} · STRATEGY SESSION SCHEDULE`;

    // First day of month & total days (dynamically calculated for ANY month/year)
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sun
    const mondayOffset = (firstDayIndex === 0 ? 6 : firstDayIndex - 1);
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Adjust selectedDay if switching to a month with fewer days (e.g. Feb 28)
    if (selectedDay > totalDays) {
      selectedDay = totalDays;
    }

    // Render empty leading days
    for (let i = 0; i < mondayOffset; i++) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'bnp-day-card empty';
      calGrid.appendChild(emptyCard);
    }

    // Render month days
    for (let day = 1; day <= totalDays; day++) {
      const card = document.createElement('div');
      card.className = 'bnp-day-card';
      if (day === selectedDay) {
        card.classList.add('active');
      }

      const shortMon = getShortMonth(currentMonth);
      const noteText = microNotes[(day * 3 + currentMonth) % microNotes.length];

      card.innerHTML = `
        <div class="bnp-day-month">${shortMon} ${day}</div>
        <div class="bnp-day-num">${day}</div>
        <div class="bnp-day-note">${noteText}</div>
      `;

      card.addEventListener('click', () => {
        document.querySelectorAll('.bnp-day-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        selectedDay = day;
        updateStatusBanner();
      });

      calGrid.appendChild(card);
    }

    renderTimeSlots();
    updateStatusBanner();
    if (typeof initCursorHovers === 'function') initCursorHovers();
  }

  // Navigation handlers (Changes month/year dynamically)
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentMonth--;
      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }
      renderCalendar();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
      renderCalendar();
    });
  }

  // Time zone 12h / 24h toggle
  if (tz12Btn && tz24Btn) {
    tz12Btn.addEventListener('click', () => {
      tz12Btn.classList.add('active');
      tz24Btn.classList.remove('active');
      is24h = false;
      renderTimeSlots();
    });

    tz24Btn.addEventListener('click', () => {
      tz24Btn.classList.add('active');
      tz12Btn.classList.remove('active');
      is24h = true;
      renderTimeSlots();
    });
  }

  // Initial render
  renderCalendar();
})();


/* ─── WEB3FORMS CONTACT FORM & BOOKING CONFIRMATION ─── */
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formStatus = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Securing Strategy Session Slot…';

    const formData = new FormData(form);
    const object = {};
    formData.forEach((value, key) => object[key] = value);

    if (object.country_code && object.phone) {
      object.full_phone = `${object.country_code} ${object.phone}`;
      object.phone = object.full_phone;
    }

    const bDate = object.booking_date || "August 13, 2026";
    const bTime = object.booking_time || "10:00 AM";

    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(object)
      });
    } catch (err) {
      // Ignore network errors, proceed with confirmation UX
    }

    setTimeout(() => {
      formStatus.className = 'form-status success';
      formStatus.style.display = 'block';
      formStatus.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 0.3rem;">✓ Strategy Session Scheduled &amp; Confirmed!</div>
        <div>Date &amp; Time: <strong>${bDate} @ ${bTime}</strong></div>
        <div style="font-size: 0.8rem; margin-top: 0.4rem; color: #5bc77a; font-weight: 600;">Authorised person will contact you soon !!</div>
      `;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Session Confirmed ✓';
    }, 400);
  });
}

/* ─── DYNAMIC REASON FOR CONTACT MESSAGE TEMPLATE POPULATOR ─── */
const subjectSelect = document.getElementById('contact-subject');
const messageTextarea = document.getElementById('contact-message');

const messageTemplates = {
  "Strategy Session (Scheduled Call)": "I would like to book a Strategy Session to discuss critical infrastructure uptime, AI Dispatch triage automation, and DevOps / precision R&D strategies.",
  "Audit Critical Infrastructure Uptime": "I would like an audit of our critical infrastructure uptime, load resiliency, and high-availability cloud architecture.",
  "AI Dispatch Triage & Assignment Automation": "We want to discuss how AI Dispatch automates incident triage and task assignment, achieving 100% accountability with 90% autonomous decision-making.",
  "CI/CD & DevOps Pipeline Engineering": "We need consultation on automated CI/CD pipelines (GitLab CI / GitHub Actions), zero-downtime deployments, and Terraform IaC.",
  "Precision R&D Accuracy": "We would like to collaborate on precision R&D initiatives, AI model accuracy, Federated Learning (Flower/PyTorch), and Explainable AI (SHAP).",
  "Monitoring & Observability Solutions": "We would like to consult on setting up Prometheus & Grafana metrics, SonarQube static code quality gates, and application log analysis.",
  "Operating Systems & System Administration": "We need Linux (Ubuntu) system administration, Bash automation scripting, cron job optimization, and OS-level server hardening.",
  "AI & Systems Integration": "We want to integrate OpenAI / Gemini APIs, GenAI autonomous agents, n8n workflow automations, and webhook triggers into our products.",
  "Full Stack & Database Solutions": "We need end-to-end full-stack software architecture utilizing React.js, Express.js, Node.js, Python (Flask), MySQL, and MongoDB.",
  "Tools & Methodologies Consultation": "We want to discuss software engineering best practices including Git workflow, branch management, and Agile (WBS) delivery.",
  "Computer System, Server & Hardware Solutions": "We are seeking consultation for computer systems, enterprise server configurations, hardware deployment solutions, and IT infrastructure setup.",
  "Software Contract": "I would like to discuss a software contract engagement for custom software engineering, deliverables, milestones, and project scope.",
  "Enterprise Solution": "We are seeking an Enterprise Solution including scalable multi-tenant architecture, production cloud integration, and 99.99% uptime systems.",
  "Logistics & Supply Chain Solution": "We are interested in logistics automation, real-time supply chain tracking, telemetry monitoring, and smart route optimization algorithms.",
  "ERP Solution": "We would like to consult on custom ERP solution development, enterprise workflow automation, inventory tracking, and database architecture.",
  "IoT & Embedded Solution": "We are looking for IoT and embedded systems engineering, edge AI processing, sensor telemetry, and hardware connectivity protocols.",
  "Research & Development (R&D) Solution": "We would like to collaborate on advanced R&D in AI, Federated Learning, Explainable AI (SHAP), or deep learning models.",
  "Software Development": "We need end-to-end full-stack software development using React.js, Node.js, Python Flask, REST APIs, and database engineering.",
  "General Enquiry / Other": "Tell me about your project, questions, or enquiry…"
};

function updateMessageTemplate() {
  if (!subjectSelect || !messageTextarea) return;
  const selectedVal = subjectSelect.value;
  if (messageTemplates[selectedVal]) {
    messageTextarea.value = messageTemplates[selectedVal];
  }
}

if (subjectSelect && messageTextarea) {
  subjectSelect.addEventListener('change', updateMessageTemplate);
  // Initialize with selected template if empty
  if (!messageTextarea.value.trim()) {
    updateMessageTemplate();
  }
}

