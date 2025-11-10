// ===== PORTFOLIO ANIMATIONS =====
window.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for nav links
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
    });
  });

  // Hero animations
  gsap.from(".headline", { y: 50, opacity: 0, duration: 1, ease: "power2.out" });
  gsap.from(".tagline", { y: 30, opacity: 0, duration: 1, delay: 0.3 });
  gsap.from(".cta", { scale: 0.8, opacity: 0, duration: 0.8, delay: 0.6 });

  // About section fade-in
  gsap.from(".about-section", {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 85%",
    },
  });

  // Skills fade-in + bar fill animation
  gsap.from(".skills-section", {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: ".skills-section",
      start: "top 85%",
    },
  });

  gsap.utils.toArray(".progress").forEach(bar => {
    const width = bar.style.width;
    bar.style.width = "0%";
    gsap.to(bar, {
      width: width,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: bar,
        start: "top 90%",
      },
    });
  });

  // Projects fade-in
  gsap.from(".project-card", {
    opacity: 0,
    y: 50,
    duration: 0.6,
    stagger: 0.2,
    scrollTrigger: {
      trigger: ".projects-section",
      start: "top 80%",
    },
  });

  // Contact section animation
  gsap.from(".site-footer", {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: ".site-footer",
      start: "top 90%",
    },
  });
});
