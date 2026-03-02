const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const scrollProgress = document.getElementById("scroll-progress");
const cursorGlow = document.getElementById("cursor-glow");
const revealItems = Array.from(document.querySelectorAll(".reveal"));
const progressBars = Array.from(document.querySelectorAll(".progress-track span"));
const typingNode = document.getElementById("typing-text");

const typingText = "Building Scalable, High-Performance Web Experiences";
let typingIndex = 0;
let typingDirection = 1;

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.classList.toggle("is-open");
    siteNav.classList.toggle("open");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!menuToggle || !siteNav) {
      return;
    }
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.classList.remove("is-open");
    siteNav.classList.remove("open");
  });
});

const updateScrollProgress = () => {
  if (!scrollProgress) {
    return;
  }
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${Math.max(0, Math.min(100, progress))}%`;
};

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("load", updateScrollProgress);

if (cursorGlow && window.matchMedia("(min-width: 921px)").matches) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.transform = `translate(${event.clientX - 176}px, ${event.clientY - 176}px)`;
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("in-view");

        if (entry.target.classList.contains("expertise-card")) {
          progressBars.forEach((bar) => {
            const width = bar.getAttribute("data-width") || "0";
            bar.style.width = `${width}%`;
          });
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
  progressBars.forEach((bar) => {
    const width = bar.getAttribute("data-width") || "0";
    bar.style.width = `${width}%`;
  });
}

const runTyping = () => {
  if (!typingNode) {
    return;
  }

  if (typingDirection === 1 && typingIndex < typingText.length) {
    typingIndex += 1;
    typingNode.textContent = typingText.slice(0, typingIndex);
    window.setTimeout(runTyping, 65);
    return;
  }

  if (typingDirection === 1 && typingIndex === typingText.length) {
    typingDirection = -1;
    window.setTimeout(runTyping, 1400);
    return;
  }

  if (typingDirection === -1 && typingIndex > 0) {
    typingIndex -= 1;
    typingNode.textContent = typingText.slice(0, typingIndex);
    window.setTimeout(runTyping, 24);
    return;
  }

  typingDirection = 1;
  window.setTimeout(runTyping, 280);
};

runTyping();
