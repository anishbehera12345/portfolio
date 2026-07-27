/* ==========================================================================
   STUDENT PROFILE PORTFOLIO - INTERACTIVE JAVASCRIPT
   Author: Anish Behera
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. THEME ENGINE (DARK / LIGHT MODE)
     -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const htmlElement = document.documentElement;

  // Read saved theme preference or default to 'dark'
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
      themeIcon.style.color = '#fbbf24';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
      themeIcon.style.color = '#4f46e5';
    }
  }

  /* --------------------------------------------------------------------------
     2. MOBILE MENU TOGGLE
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars-staggered';
    }
  });

  // Close menu when clicking links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileToggle.querySelector('i').className = 'fa-solid fa-bars-staggered';
    });
  });

  /* --------------------------------------------------------------------------
     3. HEADER SCROLL & ACTIVE LINK HIGHLIGHTING
     -------------------------------------------------------------------------- */
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Header shadow on scroll
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Section Tracking
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------------------------------
     4. DYNAMIC TYPING EFFECT
     -------------------------------------------------------------------------- */
  const typingTextElement = document.getElementById('typing-text');
  const titles = [
    'Web Developer',
    'Full-Stack Developer',
    'AI & ML Enthusiast',
    'Problem Solver & Innovator'
  ];
  
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typingTextElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingTextElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  /* --------------------------------------------------------------------------
     5. STATS ANIMATED COUNTER ON SCROLL
     -------------------------------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  function animateStats() {
    const heroSection = document.getElementById('hero');
    const heroPos = heroSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (heroPos < screenPos && !statsAnimated) {
      statsAnimated = true;
      statNumbers.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        let count = 0;
        const duration = 2000;
        const stepTime = 30;
        const increment = target / (duration / stepTime);

        const suffix = stat.getAttribute('data-suffix') || '+';
        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            stat.textContent = isDecimal ? target.toFixed(2) + suffix : Math.floor(target) + suffix;
            clearInterval(timer);
          } else {
            stat.textContent = isDecimal ? count.toFixed(2) + suffix : Math.floor(count) + suffix;
          }
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', animateStats);
  animateStats(); // Initial check

  /* --------------------------------------------------------------------------
     6. ABOUT SECTION TABS
     -------------------------------------------------------------------------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(`tab-${tabId}`).classList.add('active');
    });
  });

  /* --------------------------------------------------------------------------
     7. PROJECT CATEGORY FILTERING
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     8. SKILLS MATRIX SEARCH & PROGRESS ANIMATION
     -------------------------------------------------------------------------- */
  const skillsSearch = document.getElementById('skills-search');
  const skillCategoryCards = document.querySelectorAll('.skill-category-card');
  const skillProgressBars = document.querySelectorAll('.skill-progress');

  // Search Filter
  skillsSearch.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();

    skillCategoryCards.forEach(card => {
      const skillsData = card.getAttribute('data-skills').toLowerCase();
      if (skillsData.includes(term)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });

  // Progress bar scroll trigger
  let skillsAnimated = false;
  function animateSkillBars() {
    const skillsSection = document.getElementById('skills');
    const sectionPos = skillsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if (sectionPos < screenPos && !skillsAnimated) {
      skillsAnimated = true;
      skillProgressBars.forEach(bar => {
        const width = bar.getAttribute('data-progress');
        bar.style.width = width;
      });
    }
  }

  window.addEventListener('scroll', animateSkillBars);
  animateSkillBars();

  /* --------------------------------------------------------------------------
     9. PROJECT DETAIL MODAL SHOWCASE
     -------------------------------------------------------------------------- */
  const modalOverlay = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalContent = document.getElementById('modal-content');

  const projectDetailsMap = {
    '1': {
      title: 'Smart Crop Care & Disease Web Portal',
      badge: 'Future Aim • AgriTech',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
      description: 'An upcoming web portal aimed at diagnosing crop leaf diseases from image uploads and providing farmers with organic treatment options, pesticides guidance, and regional crop health insights.',
      architecture: [
        'Responsive Web Interface built with HTML5, CSS3, and Vanilla JavaScript.',
        'Planned integration with Plant Disease Image Detection APIs.',
        'Localized language translation for local farming communities.'
      ],
      tags: ['HTML/CSS', 'JavaScript', 'Crop Care', 'AgriTech']
    },
    '2': {
      title: 'Smart Soil & Irrigation Dashboard',
      badge: 'Future Aim • IoT & Web',
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=600&q=80',
      description: 'A web-based dashboard concept for real-time monitoring of field soil moisture, temperature, and automated drip irrigation scheduling to prevent water wastage in crops.',
      architecture: [
        'Web Dashboard UI built with modern CSS Grid, Flexbox, and JavaScript.',
        'Sensors data visualization with interactive charts (Chart.js).',
        'SMS & Web alert notification trigger system for low moisture levels.'
      ],
      tags: ['Web Dashboard', 'Soil Sensors', 'Smart Irrigation', 'AgriTech']
    },
    '3': {
      title: 'Kisan Direct Farm Market Platform',
      badge: 'Future Aim • E-Commerce',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
      description: 'An online marketplace web app project to connect local farmers directly with consumers and local businesses, giving fair crop prices without middleman exploitation.',
      architecture: [
        'Frontend product listing and search filter interface.',
        'Crop price comparison dashboard across different regional mandis.',
        'Simple buyer-seller direct communication UI.'
      ],
      tags: ['Web App', 'Agri Market', 'JavaScript', 'UI / UX']
    },
    '4': {
      title: 'AgriWeather & Seasonal Crop Advisory',
      badge: 'Future Aim • Web Utility',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
      description: 'A web utility web application delivering live hyper-local weather alerts, rainfall predictions, and seasonal crop sowing advice tailored to specific soil types.',
      architecture: [
        'OpenWeather API integration for real-time weather forecasts.',
        'Seasonal crop recommendation filter engine based on weather pattern data.',
        'Mobile-first responsive web design for easy access on mobile phones.'
      ],
      tags: ['Weather API', 'Web Utility', 'Crop Calendar', 'Responsive']
    }
  };

  document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pId = btn.getAttribute('data-project');
      const data = projectDetailsMap[pId];

      if (data) {
        modalContent.innerHTML = `
          <span style="font-size: 0.85rem; font-weight: 700; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 1px;">${data.badge}</span>
          <h2 style="font-size: 1.8rem; margin: 0.4rem 0 1rem;">${data.title}</h2>
          <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: var(--radius-md); margin-bottom: 1.2rem;">
          <p style="color: var(--text-secondary); margin-bottom: 1rem; font-size: 0.95rem;">${data.description}</p>
          <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--accent-primary);">Architectural Highlights:</h4>
          <ul style="list-style: disc; padding-left: 1.2rem; color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1.5rem;">
            ${data.architecture.map(item => `<li style="margin-bottom: 0.3rem;">${item}</li>`).join('')}
          </ul>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
            ${data.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}
          </div>
          <div style="display: flex; gap: 1rem;">
            <a href="https://github.com" target="_blank" class="btn btn-primary" style="flex: 1;"><i class="fa-brands fa-github"></i> Repository</a>
            <a href="#" class="btn btn-secondary" style="flex: 1;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
          </div>
        `;
        modalOverlay.classList.add('active');
      }
    });
  });

  // Awareness Items Interactive Click / Touch Modal
  const awarenessDetailsMap = {
    '1': {
      title: 'Digital Farming & AgriTech Awareness',
      badge: 'AgriTech Vision',
      description: 'Understanding how mobile applications, web portals, and digital platforms can help farmers access real-time weather, crop disease diagnosis, and fair market prices.',
      highlights: [
        'Connecting rural farmers with modern digital web tools.',
        'Empowering agricultural engineering students to solve real farming issues.',
        'Building user-friendly websites accessible in local regional languages.'
      ]
    },
    '2': {
      title: 'Web Development for Agriculture',
      badge: 'Web Dev & Skill Growth',
      description: 'How beginner web developers can apply HTML, CSS, JavaScript, and React skills to create interactive dashboards, crop marketplaces, and farm management tools.',
      highlights: [
        'Mastering responsive layout design (Flexbox & CSS Grid).',
        'Creating clean UI dashboards for soil data and harvest metrics.',
        'Developing fast, light-weight web pages accessible on low-speed networks.'
      ]
    },
    '3': {
      title: 'Smart Irrigation & Sensor Tech Awareness',
      badge: 'Smart Farming',
      description: 'Exploring the intersection of IoT soil sensors, automated water management, and web dashboard visualization for water conservation in agriculture.',
      highlights: [
        'Automated soil moisture tracking to optimize irrigation cycles.',
        'Real-time alerts & weather forecast integration.',
        'Conserving water resources while maximizing agricultural crop yield.'
      ]
    }
  };

  document.querySelectorAll('.awareness-item').forEach(item => {
    item.addEventListener('click', () => {
      const aId = item.getAttribute('data-awareness');
      const data = awarenessDetailsMap[aId];
      if (data) {
        modalContent.innerHTML = `
          <span style="font-size: 0.85rem; font-weight: 700; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 1px;">${data.badge}</span>
          <h2 style="font-size: 1.8rem; margin: 0.4rem 0 1rem;">${data.title}</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1rem; font-size: 0.95rem;">${data.description}</p>
          <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--accent-primary);">Key Awareness Highlights:</h4>
          <ul style="list-style: disc; padding-left: 1.2rem; color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1.5rem;">
            ${data.highlights.map(h => `<li style="margin-bottom: 0.4rem;">${h}</li>`).join('')}
          </ul>
          <button onclick="document.getElementById('project-modal').classList.remove('active')" class="btn btn-primary" style="width: 100%;">
            <i class="fa-solid fa-check"></i> Got It!
          </button>
        `;
        modalOverlay.classList.add('active');
      }
    });
  });

  modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('active');
  });

  /* --------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION & TOAST NOTIFICATION
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const toastContainer = document.getElementById('toast-container');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    // Simulate successful form submission
    showToast(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
    contactForm.reset();
  });

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = type === 'success' ? 'var(--accent-success)' : 'var(--accent-pink)';
    toast.innerHTML = `
      <i class="${type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation'}" style="color: ${type === 'success' ? 'var(--accent-success)' : 'var(--accent-pink)'}"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 4000);
  }

});
