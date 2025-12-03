// basic interactivity: menu, theme toggle, skill bar animation, contact validation
document.addEventListener("DOMContentLoaded", () => {
  // elements
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  const themeToggle = document.getElementById("themeToggle");
  const htmlBody = document.body;
  const skillFills = document.querySelectorAll(".skill-fill");
  const yearEl = document.getElementById("year");
  const contactForm = document.getElementById("contactForm");
  const formMsg = document.getElementById("formMsg");

  // set year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // mobile menu: clone nav to full-screen mobile overlay
  let mobileNav;
  menuBtn.addEventListener("click", () => {
    if (!mobileNav) {
      mobileNav = document.createElement("div");
      mobileNav.className = "mobile-nav";
      mobileNav.innerHTML = `<button aria-label="Close menu" id="closeMobile" class="menu-btn" style="margin-bottom:18px">✕</button>` + nav.innerHTML;
      document.body.appendChild(mobileNav);
      document.getElementById("closeMobile").addEventListener("click", () => mobileNav.classList.remove("show"));
      mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileNav.classList.remove("show")));
    }
    mobileNav.classList.add("show");
  });

  // theme toggle (persist in localStorage)
  const savedTheme = localStorage.getItem("site-theme");
  if (savedTheme) htmlBody.className = savedTheme;
  themeToggle.addEventListener("click", () => {
    const next = htmlBody.classList.contains("theme-dark") ? "theme-light" : "theme-dark";
    htmlBody.className = next;
    localStorage.setItem("site-theme", next);
  });

  // animate skill bars when visible
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillFills.forEach(el => {
          const val = el.getAttribute("data-fill") || "60";
          el.style.width = val + "%";
        });
        obs.disconnect();
      }
    });
  }, { threshold: 0.4 });

  if (skillFills.length) obs.observe(skillFills[0]);

  // small photo hover effect (desktop)
  const profilePhoto = document.getElementById("profilePhoto");
  if (profilePhoto) {
    profilePhoto.addEventListener("mouseenter", () => profilePhoto.style.transform = "scale(1.06)");
    profilePhoto.addEventListener("mouseleave", () => profilePhoto.style.transform = "scale(1.02)");
  }

  // simple contact form handler (frontend)
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formMsg.textContent = "";
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if (!name || !email || !message) {
      formMsg.textContent = "Please fill all fields.";
      return;
    }
    // simulate send (replace with real backend later)
    formMsg.textContent = "Sending...";
    setTimeout(() => {
      formMsg.textContent = "Message sent — thank you! I'll reply soon.";
      contactForm.reset();
    }, 900);
  });
});
