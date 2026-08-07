document.addEventListener('DOMContentLoaded', () => {
  // Sticky Header
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // Responsive Hamburger Menu Toggle
  const navWrapper = document.querySelector('.nav-wrapper');
  const navMenu = document.querySelector('.nav-menu');
  if (navWrapper && navMenu) {
    const menuToggle = document.createElement('button');
    menuToggle.id = 'menu-toggle';
    menuToggle.className = 'toggle-btn';
    menuToggle.title = 'Toggle Menu';
    menuToggle.innerHTML = '☰';
    menuToggle.style.display = 'none'; // Controlled via CSS media queries
    
    const navRight = navWrapper.querySelector('.nav-right');
    if (navRight) {
      navRight.insertBefore(menuToggle, navRight.firstChild);
    }
    
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      if (navMenu.classList.contains('active')) {
        menuToggle.innerHTML = '✕';
        document.body.classList.add('no-scroll');
      } else {
        menuToggle.innerHTML = '☰';
        document.body.classList.remove('no-scroll');
      }
    });

    // Close mobile menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '☰';
        document.body.classList.remove('no-scroll');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '☰';
        document.body.classList.remove('no-scroll');
      }
    });

    // Move / copy theme toggle, RTL toggle, and Signup button into hamburger menu for 1024px and below
    const mobileControls = document.createElement('div');
    mobileControls.className = 'mobile-controls';
    mobileControls.style.display = 'none'; // Controlled via CSS media query
    mobileControls.style.flexDirection = 'column';
    mobileControls.style.gap = '15px';
    mobileControls.style.width = '100%';
    mobileControls.style.marginTop = '20px';
    mobileControls.style.borderTop = '1px solid var(--border)';
    mobileControls.style.paddingTop = '20px';

    const themeToggle = document.getElementById('theme-toggle');
    const rtlToggle = document.getElementById('rtl-toggle');
    const signUpBtn = navWrapper.querySelector('a[href="register.html"]');

    const mobileIconsRow = document.createElement('div');
    mobileIconsRow.className = 'mobile-icons-row';
    mobileIconsRow.style.display = 'flex';
    mobileIconsRow.style.gap = '20px';
    mobileIconsRow.style.alignItems = 'center';
    mobileIconsRow.style.marginBottom = '10px';

    if (themeToggle) {
      const mobileThemeBtn = themeToggle.cloneNode(true);
      mobileThemeBtn.id = 'mobile-theme-toggle';
      mobileThemeBtn.style.display = 'flex';
      mobileThemeBtn.addEventListener('click', () => {
        themeToggle.click();
      });
      mobileIconsRow.appendChild(mobileThemeBtn);
    }

    if (rtlToggle) {
      const mobileRtlBtn = rtlToggle.cloneNode(true);
      mobileRtlBtn.id = 'mobile-rtl-toggle';
      mobileRtlBtn.style.display = 'flex';
      mobileRtlBtn.addEventListener('click', () => {
        rtlToggle.click();
      });
      mobileIconsRow.appendChild(mobileRtlBtn);
    }

    if (mobileIconsRow.children.length > 0) {
      mobileControls.appendChild(mobileIconsRow);
    }

    if (signUpBtn) {
      const mobileSignUp = signUpBtn.cloneNode(true);
      mobileSignUp.style.width = '100%';
      mobileSignUp.style.textAlign = 'center';
      mobileSignUp.style.padding = '12px 20px';
      mobileControls.appendChild(mobileSignUp);
    }

    navMenu.appendChild(mobileControls);
  }

  // Scroll to Top Button (Disabled on auth pages)
  if (!document.querySelector('.auth-container')) {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.classList.add('scroll-top');
    scrollTopBtn.innerHTML = '↑';
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  // Dark Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // Load Saved Theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }

  // RTL Toggle
  const rtlToggle = document.getElementById('rtl-toggle');
  if (rtlToggle) {
    rtlToggle.addEventListener('click', () => {
      const htmlDir = document.documentElement.getAttribute('dir');
      if (htmlDir === 'rtl') {
        document.documentElement.setAttribute('dir', 'ltr');
        document.body.classList.remove('rtl');
      } else {
        document.documentElement.setAttribute('dir', 'rtl');
        document.body.classList.add('rtl');
      }
    });
  }

  // Floating Petals Animation on Canvas
  const canvas = document.getElementById('petals-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let petals = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const petalColors = ['#C76B8A', '#E8B84F', '#F8F3EE', '#E39CAE'];

    class Petal {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.size = Math.random() * 8 + 4;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
        this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height) {
          this.y = -20;
          this.x = Math.random() * canvas.width;
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        
        // Draw petal shape
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize petals (reduced density for cleaner look)
    for (let i = 0; i < 15; i++) {
      petals.push(new Petal());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach(petal => {
        petal.update();
        petal.draw();
      });
      requestAnimationFrame(animate);
    };

    animate();
  }

  // Lightbox Implementation for Gallery Detail
  const galleryItems = document.querySelectorAll('.lightbox-trigger');
  if (galleryItems.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';

    const img = document.createElement('img');
    lightbox.appendChild(img);

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.innerHTML = '&times;';
    lightbox.appendChild(closeBtn);

    // Left arrow
    const leftArrow = document.createElement('button');
    leftArrow.className = 'lightbox-arrow lightbox-arrow-left';
    leftArrow.innerHTML = '&#10094;'; // ❮ symbol
    lightbox.appendChild(leftArrow);

    // Right arrow
    const rightArrow = document.createElement('button');
    rightArrow.className = 'lightbox-arrow lightbox-arrow-right';
    rightArrow.innerHTML = '&#10095;'; // ❯ symbol
    lightbox.appendChild(rightArrow);

    document.body.appendChild(lightbox);

    const images = Array.from(galleryItems).map(item => item.getAttribute('href') || item.getAttribute('src'));
    let currentIndex = 0;

    const updateLightboxImage = () => {
      img.src = images[currentIndex];
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        currentIndex = index;
        updateLightboxImage();
        lightbox.style.display = 'flex';
      });
    });

    const showNext = (e) => {
      if (e) e.stopPropagation();
      currentIndex = (currentIndex + 1) % images.length;
      updateLightboxImage();
    };

    const showPrev = (e) => {
      if (e) e.stopPropagation();
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateLightboxImage();
    };

    rightArrow.addEventListener('click', showNext);
    leftArrow.addEventListener('click', showPrev);

    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      lightbox.style.display = 'none';
    });

    // Close on click outside the image
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (lightbox.style.display === 'flex') {
        if (e.key === 'ArrowRight') {
          showNext();
        } else if (e.key === 'ArrowLeft') {
          showPrev();
        } else if (e.key === 'Escape') {
          lightbox.style.display = 'none';
        }
      }
    });
  }
});
