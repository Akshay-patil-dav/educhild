document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // STICKY HEADER & NAVBAR SCROLL TRIGGER
  // ==========================================
  const navbar = document.querySelector('.ec-navbar');
  
  const handleNavbarScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('ec-navbar-scrolled');
    } else {
      navbar.classList.remove('ec-navbar-scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Trigger initial execution in case of page refresh mid-scroll

  // ==========================================
  // SCROLL-REVEAL ENTRANCE ANIMATIONS
  // ==========================================
  const revealElements = document.querySelectorAll('.ec-scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ec-revealed');
          observer.unobserve(entry.target); // Stop observing once animated
        }
      });
    }, {
      threshold: 0.15, // Trigger when 15% of the element is visible
      rootMargin: '0px 0px -40px 0px' // Adjust trigger offset slightly
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(element => {
      element.classList.add('ec-revealed');
    });
  }

  // ==========================================
  // CUSTOM PREMIUM TOAST ALERTS
  // ==========================================
  const showToast = (message) => {
    // Check if toast container already exists, otherwise create it
    let toast = document.querySelector('.ec-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'ec-toast';
      toast.innerHTML = `
        <div class="ec-toast-icon"><i class="fas fa-check"></i></div>
        <div class="ec-toast-text"></div>
      `;
      document.body.appendChild(toast);
    }

    const toastText = toast.querySelector('.ec-toast-text');
    toastText.textContent = message;

    // Trigger reveal
    toast.classList.add('show');

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  };

  // ==========================================
  // FORM VALIDATION AND INTERACTIVITY
  // ==========================================
  
  // 1. Join Us CTA Form
  const joinForm = document.getElementById('ec-join-form');
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('ec-join-name');
      const emailInput = document.getElementById('ec-join-email');
      const messageInput = document.getElementById('ec-join-message');
      
      let isValid = true;

      // Simple validation highlighting
      if (!nameInput.value.trim()) {
        nameInput.style.borderColor = 'red';
        isValid = false;
      } else {
        nameInput.style.borderColor = '';
      }

      if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
        emailInput.style.borderColor = 'red';
        isValid = false;
      } else {
        emailInput.style.borderColor = '';
      }

      if (!messageInput.value.trim()) {
        messageInput.style.borderColor = 'red';
        isValid = false;
      } else {
        messageInput.style.borderColor = '';
      }

      if (isValid) {
        // Mock successful form submission
        showToast('Message sent! We will contact you soon.');
        joinForm.reset();
      }
    });
  }

  // 2. Newsletter Subscription Form
  const subscribeForm = document.getElementById('ec-subscribe-form');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailInput = document.getElementById('ec-subscribe-email');
      
      if (emailInput && emailInput.value.trim() && validateEmail(emailInput.value)) {
        showToast('Thank you for subscribing to our newsletter!');
        subscribeForm.reset();
      } else if (emailInput) {
        emailInput.style.borderColor = 'red';
        setTimeout(() => {
          emailInput.style.borderColor = '';
        }, 2000);
      }
    });
  }

  // Helper validation regex
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  // ==========================================
  // SMOOTH NAVBAR ANCHOR INTERACTION
  // ==========================================
  const navLinks = document.querySelectorAll('.ec-nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          // Collapse navbar menu on mobile after click
          const navbarCollapse = document.getElementById('ecNavbarContent');
          if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) bsCollapse.hide();
          }

          // Smooth scroll to target
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Set active state manually
          navLinks.forEach(n => n.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });
});
