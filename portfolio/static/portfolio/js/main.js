// ===== ENHANCED PORTFOLIO ANIMATIONS =====

window.addEventListener("DOMContentLoaded", () => {
  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // ===== SMOOTH SCROLL NAVIGATION =====
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);
      
      if (target) {
        const offset = 80;
        const targetPosition = target.offsetTop - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      }
    });
  });

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.querySelector(".top-nav");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    
    lastScroll = currentScroll;
  });

  // ===== HERO SECTION ANIMATIONS =====
  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  
  heroTimeline
    .from(".brand", {
      y: -50,
      opacity: 0,
      duration: 0.8
    })
    .from(".nav-links a", {
      y: -30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1
    }, "-=0.5")
    .from(".headline", {
      y: 80,
      opacity: 0,
      duration: 1,
      scale: 0.9
    }, "-=0.3")
    .from(".tagline", {
      y: 50,
      opacity: 0,
      duration: 0.8
    }, "-=0.6")
    .from(".cta", {
      scale: 0,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.4");

  // ===== FLOATING ANIMATION FOR HERO =====
  gsap.to(".hero-content", {
    y: 20,
    duration: 3,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

  // ===== ABOUT SECTION ANIMATIONS =====
  gsap.from(".about-image", {
    x: -100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 80%",
      end: "top 30%",
      scrub: 1
    }
  });

  gsap.from(".about-content", {
    x: 100,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 80%",
      end: "top 30%",
      scrub: 1
    }
  });

  // Profile image parallax effect
  gsap.to(".profile-img", {
    y: -30,
    scrollTrigger: {
      trigger: ".about-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 2
    }
  });

  // ===== SKILLS SECTION ANIMATIONS =====
  gsap.from(".skills-section .section-title", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: ".skills-section",
      start: "top 80%"
    }
  });

  // Animated skill cards with stagger
  gsap.from(".skill-card", {
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".skills-section",
      start: "top 70%"
    }
  });

  // Progress bar animations
  gsap.utils.toArray(".progress").forEach((bar, index) => {
    const width = bar.style.width;
    bar.style.width = "0%";
    
    gsap.to(bar, {
      width: width,
      duration: 1.5,
      ease: "power2.out",
      delay: index * 0.1,
      scrollTrigger: {
        trigger: bar,
        start: "top 85%"
      }
    });
  });

  // Skill card hover 3D effect
  document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
    });
    
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)";
    });
  });

  // ===== PROJECTS SECTION ANIMATIONS =====
  gsap.from(".projects-section .section-title", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: ".projects-section",
      start: "top 80%"
    }
  });

  // Staggered project card animations
  gsap.from(".project-card", {
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".projects-section",
      start: "top 70%"
    }
  });

  // Project card 3D tilt effect
  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 15;
      const rotateY = (centerX - x) / 15;
      
      gsap.to(card, {
        duration: 0.3,
        rotateX: rotateX,
        rotateY: rotateY,
        ease: "power2.out",
        transformPerspective: 1000
      });
    });
    
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        duration: 0.5,
        rotateX: 0,
        rotateY: 0,
        ease: "power2.out"
      });
    });
  });

  // ===== CONTACT SECTION ANIMATIONS =====
  gsap.from(".site-footer .section-title", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: ".site-footer",
      start: "top 85%"
    }
  });

  gsap.from(".site-footer p", {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    scrollTrigger: {
      trigger: ".site-footer",
      start: "top 85%"
    }
  });

  gsap.from(".contact-btn", {
    scale: 0,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: ".contact-links",
      start: "top 90%"
    }
  });

  // ===== MAGNETIC BUTTON EFFECT =====
  document.querySelectorAll(".cta, .contact-btn").forEach(button => {
    button.addEventListener("mousemove", (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(button, {
        duration: 0.3,
        x: x * 0.3,
        y: y * 0.3,
        ease: "power2.out"
      });
    });
    
    button.addEventListener("mouseleave", () => {
      gsap.to(button, {
        duration: 0.5,
        x: 0,
        y: 0,
        ease: "elastic.out(1, 0.5)"
      });
    });
  });

  // ===== CURSOR TRAIL EFFECT =====
  const cursor = document.createElement("div");
  cursor.classList.add("custom-cursor");
  document.body.appendChild(cursor);

  const cursorStyle = document.createElement("style");
  cursorStyle.innerHTML = `
    .custom-cursor {
      width: 20px;
      height: 20px;
      border: 2px solid #00b4d8;
      border-radius: 50%;
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.2s ease;
      mix-blend-mode: difference;
    }
    .custom-cursor.active {
      transform: scale(1.5);
      background: rgba(0, 180, 216, 0.3);
    }
  `;
  document.head.appendChild(cursorStyle);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    
    cursor.style.left = cursorX - 10 + "px";
    cursor.style.top = cursorY - 10 + "px";
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor interactions
  document.querySelectorAll("a, button, .cta").forEach(el => {
    el.addEventListener("mouseenter", () => cursor.classList.add("active"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
  });

  // ===== PARALLAX SCROLL EFFECT =====
  gsap.utils.toArray(".section-title").forEach((title, i) => {
    gsap.to(title, {
      y: 50,
      scrollTrigger: {
        trigger: title,
        start: "top bottom",
        end: "bottom top",
        scrub: 2
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = gsap.utils.toArray(".bio, .card-body");
  revealElements.forEach((elem) => {
    gsap.from(elem, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: elem,
        start: "top 90%"
      }
    });
  });

  console.log("🚀 Enhanced portfolio animations loaded!");
});