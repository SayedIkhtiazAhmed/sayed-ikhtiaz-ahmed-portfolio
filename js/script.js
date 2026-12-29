/* =========================================================
   CONTACT FORM - EMAILJS
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");

  if (!contactForm) return;

  const formStatus = document.getElementById("formStatus");
  const submitButton = contactForm.querySelector(".contact-submit-btn");

  // EmailJS Configuration
  const SERVICE_ID = "service_portfolio_SIA";
  const TEMPLATE_ID = "template_4n2qn5o";
  const PUBLIC_KEY = "LHbkLZDRkkvLcwLH2";

  // Check EmailJS SDK
  if (typeof emailjs === "undefined") {
    console.error("EmailJS SDK could not be loaded.");

    if (formStatus) {
      formStatus.textContent =
        "Email service is currently unavailable. Please try again later.";
      formStatus.classList.add("error");
    }

    return;
  }

  // Initialize EmailJS
  emailjs.init({
    publicKey: PUBLIC_KEY,
  });

  // Contact Form Submission
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const originalButtonHTML = submitButton.innerHTML;

    // Clear previous status
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }

    // Loading state
    submitButton.disabled = true;

    submitButton.innerHTML = `
      <span>SENDING...</span>
      <i class="fa-solid fa-spinner fa-spin"></i>
    `;

    try {
      // Send email through EmailJS
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, contactForm);

      // Success message
      if (formStatus) {
        formStatus.textContent =
          "Your message has been sent successfully! I'll get back to you soon.";

        formStatus.classList.add("success");
      }

      // Reset form after successful submission
      contactForm.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      // Error message
      if (formStatus) {
        formStatus.textContent =
          "Sorry! Your message could not be sent. Please try again or email me directly.";

        formStatus.classList.add("error");
      }
    } finally {
      // Restore submit button
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHTML;
    }
  });
});

/* =========================================================
   PAGE LOADER
========================================================= */

window.addEventListener("load", function () {
  const pageLoader = document.getElementById("pageLoader");

  if (!pageLoader) return;

  setTimeout(function () {
    pageLoader.classList.add("loader-hidden");
  }, 500);
});

/* =========================================================
   SECTION REVEAL ANIMATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const revealSections = document.querySelectorAll(".reveal-section");

  if (!revealSections.length) return;

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealSections.forEach(function (section) {
    revealObserver.observe(section);
  });
});

/* =========================================================
   BACK TO TOP BUTTON
========================================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* =========================================================
   DARK MODE / LIGHT MODE + DYNAMIC FAVICON
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle?.querySelector("i");
  const favicon = document.getElementById("site-favicon");

  if (!themeToggle || !themeIcon) return;

  // Update favicon according to active theme
  function updateFavicon(theme) {
    if (!favicon) return;

    favicon.href =
      theme === "dark"
        ? "images/sia-favicon-dark.png"
        : "images/sia-favicon-light.png";
  }

  // Load saved theme
  const savedTheme = localStorage.getItem("portfolioTheme");

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");

    themeIcon.classList.replace("fa-moon", "fa-sun");

    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else if (savedTheme === "light") {
    document.documentElement.removeAttribute("data-theme");

    themeIcon.classList.replace("fa-sun", "fa-moon");

    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }

  // Set favicon on initial page load
  const currentTheme =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";

  updateFavicon(currentTheme);

  // Toggle theme on click
  themeToggle.addEventListener("click", function () {
    const isDarkMode =
      document.documentElement.getAttribute("data-theme") === "dark";

    if (isDarkMode) {
      document.documentElement.removeAttribute("data-theme");

      localStorage.setItem("portfolioTheme", "light");

      themeIcon.classList.replace("fa-sun", "fa-moon");

      themeToggle.setAttribute("aria-label", "Switch to dark mode");

      updateFavicon("light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");

      localStorage.setItem("portfolioTheme", "dark");

      themeIcon.classList.replace("fa-moon", "fa-sun");

      themeToggle.setAttribute("aria-label", "Switch to light mode");

      updateFavicon("dark");
    }
  });
});

/* =========================================================
   HERO TYPING ANIMATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const typingElement = document.getElementById("heroTypingText");

  if (!typingElement) return;

  const words = ["Frontend Developer", "WordPress Developer", "Web Designer"];

  let wordIndex = 0;
  let charIndex = words[0].length;
  let isDeleting = true;

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  setTimeout(typeEffect, 1600);
});

/* =========================================================
   SLIDE 2 TYPING ANIMATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const typingElement2 = document.getElementById("heroTypingText2");

  if (!typingElement2) return;

  const words2 = [
    "Built for the Digital Age.",
    "Ready to Grow Online.",
    "Designed to Make an Impact.",
  ];

  let wordIndex2 = 0;
  let charIndex2 = words2[0].length;
  let isDeleting2 = true;

  function typeEffect2() {
    const currentWord2 = words2[wordIndex2];

    if (isDeleting2) {
      charIndex2--;
    } else {
      charIndex2++;
    }

    typingElement2.textContent = currentWord2.substring(0, charIndex2);

    let speed2 = isDeleting2 ? 45 : 90;

    if (!isDeleting2 && charIndex2 === currentWord2.length) {
      speed2 = 1600;
      isDeleting2 = true;
    } else if (isDeleting2 && charIndex2 === 0) {
      isDeleting2 = false;
      wordIndex2 = (wordIndex2 + 1) % words2.length;
      speed2 = 400;
    }

    setTimeout(typeEffect2, speed2);
  }

  setTimeout(typeEffect2, 1600);
});

/* =========================================================
   CONTACT TYPING ANIMATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const typingElement = document.getElementById("contactTypingText");

  if (!typingElement) return;

  const words = ["Meaningful.", "Responsive.", "User-Friendly.", "Purposeful."];

  let wordIndex = 0;
  let charIndex = words[0].length;
  let isDeleting = true;

  function contactTypeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = isDeleting ? 55 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 2500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 500;
    }

    setTimeout(contactTypeEffect, speed);
  }

  setTimeout(contactTypeEffect, 2000);
});

/* =========================================================
   TESTIMONIALS SECTION
   RESPONSIVE AUTO FADE CAROUSEL
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const carousel = document.querySelector("[data-testimonial-carousel]");

  if (!carousel) return;

  const section = carousel.closest(".testimonials-section");

  if (!section) return;

  const slides = Array.from(
    carousel.querySelectorAll("[data-testimonial-slide]"),
  );

  const navigation = section.querySelector(".testimonial-navigation");

  if (!slides.length || !navigation) return;

  /* =====================================================
     CONFIGURATION
  ===================================================== */

  const AUTO_SLIDE_DELAY = 6500;
  const FADE_DURATION = 850;

  const mobileQuery = window.matchMedia("(max-width: 767.98px)");

  let currentIndex = 0;
  let autoSlideTimer = null;
  let isPaused = false;
  let resizeTimeout = null;

  /* =====================================================
     COLLECT ALL TESTIMONIAL CARDS
  ===================================================== */

  const testimonialCards = slides.flatMap(function (slide) {
    return Array.from(slide.querySelectorAll(".testimonial-grid > div"));
  });

  if (!testimonialCards.length) return;

  /* =====================================================
     RESPONSIVE SETTINGS
  ===================================================== */

  function isMobile() {
    return mobileQuery.matches;
  }

  function getTotalSlides() {
    return isMobile() ? testimonialCards.length : slides.length;
  }

  /* =====================================================
     NAVIGATION DOTS
  ===================================================== */

  function createNavigationDots() {
    const totalSlides = getTotalSlides();

    navigation.innerHTML = "";

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "testimonial-nav-dot";

      dot.setAttribute("aria-label", "Show testimonial " + (i + 1));

      dot.addEventListener("click", function () {
        showSlide(i);
        restartAutoSlide();
      });

      navigation.appendChild(dot);
    }
  }

  function updateNavigationDots() {
    const dots = navigation.querySelectorAll(".testimonial-nav-dot");

    dots.forEach(function (dot, index) {
      const isActive = index === currentIndex;

      dot.classList.toggle("active", isActive);

      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  /* =====================================================
     DESKTOP SLIDE
     TWO TESTIMONIALS AT A TIME
  ===================================================== */

  function showDesktopSlide(index) {
    slides.forEach(function (slide, slideIndex) {
      const isActive = slideIndex === index;

      slide.classList.toggle("active", isActive);
    });

    testimonialCards.forEach(function (card) {
      card.classList.remove(
        "testimonial-mobile-hidden",
        "testimonial-mobile-visible",
      );
    });
  }

  /* =====================================================
     MOBILE SLIDE
     ONE TESTIMONIAL AT A TIME
  ===================================================== */

  function showMobileSlide(index) {
    slides.forEach(function (slide) {
      slide.classList.add("active");
    });

    testimonialCards.forEach(function (card, cardIndex) {
      const isActive = cardIndex === index;

      card.classList.toggle("testimonial-mobile-visible", isActive);

      card.classList.toggle("testimonial-mobile-hidden", !isActive);
    });
  }

  /* =====================================================
     MAIN SLIDE CONTROLLER
  ===================================================== */

  function showSlide(index) {
    const totalSlides = getTotalSlides();

    if (!totalSlides) return;

    currentIndex = (index + totalSlides) % totalSlides;

    if (isMobile()) {
      showMobileSlide(currentIndex);
    } else {
      showDesktopSlide(currentIndex);
    }

    updateNavigationDots();
  }

  /* =====================================================
     AUTO SLIDE TIMER
  ===================================================== */

  function stopAutoSlide() {
    if (autoSlideTimer !== null) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function startAutoSlide() {
    stopAutoSlide();

    if (isPaused || document.hidden) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (getTotalSlides() <= 1) return;

    autoSlideTimer = setInterval(function () {
      showSlide(currentIndex + 1);
    }, AUTO_SLIDE_DELAY);
  }

  function restartAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  /* =====================================================
     PAUSE ON HOVER
  ===================================================== */

  carousel.addEventListener("mouseenter", function () {
    isPaused = true;
    stopAutoSlide();
  });

  carousel.addEventListener("mouseleave", function () {
    isPaused = false;
    startAutoSlide();
  });

  /* =====================================================
     PAUSE ON KEYBOARD FOCUS
  ===================================================== */

  carousel.addEventListener("focusin", function () {
    isPaused = true;
    stopAutoSlide();
  });

  carousel.addEventListener("focusout", function (event) {
    if (!carousel.contains(event.relatedTarget)) {
      isPaused = false;
      startAutoSlide();
    }
  });

  /* =====================================================
     PAUSE WHEN TAB IS HIDDEN
  ===================================================== */

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopAutoSlide();
    } else {
      startAutoSlide();
    }
  });

  /* =====================================================
     RESPONSIVE MODE CHANGE
  ===================================================== */

  function handleResponsiveChange() {
    currentIndex = 0;

    createNavigationDots();

    showSlide(0);

    restartAutoSlide();
  }

  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener("change", handleResponsiveChange);
  } else {
    mobileQuery.addListener(handleResponsiveChange);
  }

  /* =====================================================
     INITIALIZE CAROUSEL
  ===================================================== */

  createNavigationDots();

  showSlide(0);

  startAutoSlide();
});
