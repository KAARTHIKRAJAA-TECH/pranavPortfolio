const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const sections = [...document.querySelectorAll("body > section")];

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal each group in a short sequence rather than triggering the whole page at once.
const revealElements = [...document.querySelectorAll(".reveal")];
revealElements.forEach((element) => {
  const siblings = [...element.parentElement.querySelectorAll(":scope > .reveal")];
  element.style.transitionDelay = `${Math.max(0, siblings.indexOf(element)) * 80}ms`;
});

const showElement = (element) => {
  element.classList.add("revealed");
  window.setTimeout(() => { element.style.transitionDelay = "0ms"; }, reducedMotion ? 0 : 700);
};

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach(showElement);
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        showElement(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -12%", threshold: 0.08 });
  revealElements.forEach((element) => revealObserver.observe(element));
}

const updateNavigation = () => {
  nav?.classList.toggle("scrolled", window.scrollY > 24);
  const activeSection = sections.findLast(
    (section) => section.getBoundingClientRect().top <= window.innerHeight * 0.42,
  );
  const activeId = activeSection?.id || "home";
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
  });
};

window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("open") || false;
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("open");
    navToggle?.classList.remove("active");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const typewriter = document.getElementById("typewriter");
const roles = ["Data & Analytics Enthusiast", "AI & IoT Project Builder", "Problem Solver"];
if (typewriter) {
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;
  const type = () => {
    const role = roles[roleIndex];
    typewriter.textContent = role.slice(0, characterIndex);
    if (!deleting && characterIndex < role.length) characterIndex += 1;
    else if (deleting && characterIndex > 0) characterIndex -= 1;
    else if (!deleting) deleting = true;
    else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
    window.setTimeout(type, deleting ? 45 : characterIndex === role.length ? 1400 : 90);
  };
  if (reducedMotion) typewriter.textContent = roles[0];
  else type();
}

const animateCount = (element) => {
  const target = Number(element.dataset.target || 0);
  const decimalPlaces = Number.isInteger(target) ? 0 : 2;
  const startedAt = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - startedAt) / 900, 1);
    element.textContent = (target * progress).toFixed(decimalPlaces);
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const aboutStats = document.querySelector(".about-stats");
if (aboutStats && "IntersectionObserver" in window && !reducedMotion) {
  const statsObserver = new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting) {
      aboutStats.querySelectorAll(".stat-number").forEach(animateCount);
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.35 });
  statsObserver.observe(aboutStats);
} else {
  document.querySelectorAll(".stat-number").forEach((element) => {
    element.textContent = element.dataset.target || "0";
  });
}

const skills = document.getElementById("skills");
const setSkillProgress = () => document.querySelectorAll(".skill-progress").forEach((bar) => {
  bar.style.width = `${bar.dataset.width || 0}%`;
});
if (skills && "IntersectionObserver" in window && !reducedMotion) {
  const skillsObserver = new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting) {
      setSkillProgress();
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.25 });
  skillsObserver.observe(skills);
} else setSkillProgress();

const particles = document.querySelector(".particles");
if (particles && !reducedMotion) {
  Array.from({ length: 16 }, (_, index) => {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.cssText = `width:${8 + (index % 5) * 6}px;height:${8 + (index % 5) * 6}px;left:${(index * 29) % 100}%;top:${(index * 47) % 100}%;animation-delay:-${index * 1.2}s;`;
    particles.appendChild(particle);
  });
}

// Only the nearby section video plays, avoiding six simultaneous heavy animations.
const videos = [...document.querySelectorAll(".bg-video")];
if ("IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting && !reducedMotion) video.play().catch(() => {});
      else video.pause();
    });
  }, { rootMargin: "20% 0px", threshold: 0.01 });
  videos.forEach((video) => videoObserver.observe(video));
}

document.getElementById("contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  if (status) status.textContent = "Thanks! Your message is ready to send.";
});
