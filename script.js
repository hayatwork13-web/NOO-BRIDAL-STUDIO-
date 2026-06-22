/**
 * Noor Beauty Salon - Core Website Interaction Controller
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  /* ==========================================================================
     ST_01: READING PROGRESS BAR CONTROLLER
     ========================================================================== */
  const progressBar = document.getElementById('progress-bar');
  
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledRatio = (window.scrollY / windowHeight) * 100;
      progressBar.style.width = `${scrolledRatio}%`;
    });
  }

  /* ==========================================================================
     ST_02: STICKY HEADER SCROLL CLASS
     ========================================================================== */
  const header = document.getElementById('main-header');
  
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  /* ==========================================================================
     ST_03: PORTABLE DRAWER MOBILE NAVIGATION MENU
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const openMobileMenu = () => {
    menuToggle.classList.add('active');
    mobileMenu.classList.add('active');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeMobileMenu = () => {
    menuToggle.classList.remove('active');
    mobileMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Unlock background scroll
  };

  if (menuToggle && mobileMenu && menuOverlay) {
    menuToggle.addEventListener('click', () => {
      if (menuToggle.classList.contains('active')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    menuOverlay.addEventListener('click', closeMobileMenu);

    // Close when active links are selected
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });
  }

  /* ==========================================================================
     ST_04: IN-VIEWPORT SCROLL REVEAL ANIMATOR (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Unwatch once animated
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback: Apply revealed classes immediately if browser is old
    revealElements.forEach(element => {
      element.classList.add('revealed');
    });
  }

  /* ==========================================================================
     ST_05: ACTIVE NAV SCROLL SPY MECHANISM
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const highlightNav = () => {
    let scrollPosition = window.scrollY + 200; // Offset for sticky headers

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav);

  /* ==========================================================================
     ST_06: APP FORM ACTION SUBMISSION & SUCCESS MODAL
     ========================================================================== */
  const appointmentForm = document.getElementById('appointment-form');
  const formSuccessContainer = document.getElementById('form-success');
  const closeSuccessBtn = document.getElementById('close-success-btn');

  if (appointmentForm && formSuccessContainer) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Suspend actual reload

      // Collect data securely to display state awareness
      const formData = {
        name: document.getElementById('user-name').value,
        phone: document.getElementById('user-phone').value,
        service: document.getElementById('service-type').value,
        date: document.getElementById('booking-date').value || 'Unspecified',
        message: document.getElementById('user-message').value || 'None'
      };

      console.log('--- Noor Beauty Salon Slot Booking Ticket ---', formData);

      // Transition the state blocks
      formSuccessContainer.classList.remove('hidden');
      setTimeout(() => {
        formSuccessContainer.classList.add('active');
      }, 50);
    });

    if (closeSuccessBtn) {
      closeSuccessBtn.addEventListener('click', () => {
        formSuccessContainer.classList.remove('active');
        setTimeout(() => {
          formSuccessContainer.classList.add('hidden');
          appointmentForm.reset(); // Safely reset user input fields
        }, 300);
      });
    }
  }

  /* ==========================================================================
     ST_07: PRE-FILLING DATED SELECTION FOR APPOINTMENTS
     ========================================================================== */
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    // Restrict booking date selection strictly to today onwards
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    const todayStr = `${yyyy}-${mm}-${dd}`;
    dateInput.setAttribute('min', todayStr);
  }
});
