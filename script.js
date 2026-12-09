"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

function closeMenu() {
  if (!menuToggle || !navList) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navList.classList.remove("is-open");
}

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navList.classList.toggle("is-open", !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!navList.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const projectDetails = {
  tripease: {
    title: "TripEase",
    description: "A web-based travel reservation system concept for browsing trip options and organizing booking requests. Update this overview with the features, responsibilities, and outcomes from the final project.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"]
  },
  "smoke-detector": {
    title: "Smoke Detector",
    description: "A smoke detection project designed to sense smoke and provide an alert. Update this overview with the features, components, and results from your build.",
    technologies: ["Smoke detection", "Alert system", "Add your components"]
  },
  "fish-cage-map": {
    title: "Fish Cage Map",
    description: "A fish cage management dashboard prototype for mapping registered and detected cages, with tools for monitoring and inspections.",
    technologies: ["GIS mapping", "Leaflet", "OpenStreetMap"],
    url: "https://ypantojohnpatrick9-eng.github.io/project/"
  }
};

const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogTechnologies = document.querySelector("#dialog-technologies");
const dialogProjectLink = document.querySelector("#dialog-project-link");
const dialogClose = document.querySelector(".dialog-close");

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (!project || !projectDialog) return;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogTechnologies.replaceChildren(...project.technologies.map((technology) => {
      const item = document.createElement("li");
      item.textContent = technology;
      return item;
    }));
    if (project.url && dialogProjectLink) {
      dialogProjectLink.href = project.url;
      dialogProjectLink.hidden = false;
    } else if (dialogProjectLink) {
      dialogProjectLink.hidden = true;
    }
    projectDialog.showModal();
  });
});

if (projectDialog && dialogClose) {
  dialogClose.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
  projectDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      projectDialog.close();
    }
  });
  projectDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    projectDialog.close();
  });
}

const imageZoomDialog = document.querySelector("#image-zoom-dialog");
const imageZoomTitle = document.querySelector("#image-zoom-title");
const imageZoomImage = document.querySelector("#image-zoom-image");
const imageZoomClose = document.querySelector(".image-zoom-close");

document.querySelectorAll(".project-image-zoom").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    if (!imageZoomDialog || !imageZoomTitle || !imageZoomImage || !image) return;
    imageZoomTitle.textContent = `${button.dataset.projectTitle} image preview`;
    imageZoomImage.src = image.currentSrc || image.src;
    imageZoomImage.alt = button.dataset.imageAlt;
    imageZoomDialog.showModal();
  });
});

if (imageZoomDialog && imageZoomClose) {
  imageZoomClose.addEventListener("click", () => imageZoomDialog.close());
  imageZoomDialog.addEventListener("click", (event) => {
    if (event.target === imageZoomDialog) imageZoomDialog.close();
  });
  imageZoomDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      imageZoomDialog.close();
    }
  });
  imageZoomDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    imageZoomDialog.close();
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = ["name", "email", "subject", "message"];

function validateField(field) {
  const input = contactForm.elements[field];
  const error = document.querySelector(`#${field}-error`);
  let message = "";

  if (!input.value.trim()) {
    message = "Please enter your " + (field === "message" ? "message." : field + ".");
  } else if (field === "email" && !input.validity.valid) {
    message = "Enter a valid email address.";
  } else if (field === "name" && input.value.trim().length < 2) {
    message = "Name must be at least 2 characters.";
  } else if (field === "subject" && input.value.trim().length < 2) {
    message = "Subject must be at least 2 characters.";
  } else if (field === "message" && input.value.trim().length < 10) {
    message = "Message must be at least 10 characters.";
  }

  input.setAttribute("aria-invalid", String(Boolean(message)));
  if (message) input.setAttribute("aria-describedby", `${field}-error`);
  else input.removeAttribute("aria-describedby");
  error.textContent = message;
  return !message;
}

if (contactForm && formStatus) {
  fields.forEach((field) => {
    contactForm.elements[field].addEventListener("input", () => {
      if (contactForm.elements[field].getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = fields.map(validateField).every(Boolean);
    formStatus.classList.toggle("is-valid", isValid);
    formStatus.classList.toggle("is-invalid", !isValid);
    if (isValid) {
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const subject = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      formStatus.textContent = "Opening your email app so you can send this message.";
      window.location.href = `mailto:ypantojohnpatrick9@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    } else {
      formStatus.textContent = "Please review the highlighted fields and correct the errors above.";
    }
    if (!isValid) {
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
    }
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

// Reading progress
const progressBar = document.querySelector("#scroll-progress-bar");
function updateScrollProgress() {
  if (!progressBar) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// Theme preference
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-toggle-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  if (themeColor) themeColor.setAttribute("content", isDark ? "#282e35" : "#f2f1ed");
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }
  if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
  savedTheme = null;
}
const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      // Theme preference remains active for this page if storage is unavailable.
    }
  });
}

// Simple role text animation
const typedRole = document.querySelector("#typed-role");
const roleWords = ["Web Development", "IT Fundamentals", "Problem Solving"];
let roleIndex = 0;

function typeRole(word, onComplete) {
  if (!typedRole || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (typedRole) typedRole.textContent = word;
    return;
  }
  let characterIndex = 0;
  typedRole.textContent = "";
  const typingTimer = window.setInterval(() => {
    typedRole.textContent = word.slice(0, characterIndex + 1);
    characterIndex += 1;
    if (characterIndex === word.length) {
      window.clearInterval(typingTimer);
      window.setTimeout(onComplete, 1800);
    }
  }, 65);
}

function eraseRole(onComplete) {
  if (!typedRole || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (typedRole) typedRole.textContent = "";
    if (onComplete) onComplete();
    return;
  }
  const eraseTimer = window.setInterval(() => {
    const currentText = typedRole.textContent;
    if (currentText.length <= 1) {
      window.clearInterval(eraseTimer);
      typedRole.textContent = "";
      if (onComplete) onComplete();
    } else {
      typedRole.textContent = currentText.slice(0, -1);
    }
  }, 35);
}

if (typedRole) {
  window.setTimeout(() => {
    eraseRole(() => {
      roleIndex = (roleIndex + 1) % roleWords.length;
      typeRole(roleWords[roleIndex], () => {
        window.setTimeout(() => {
          eraseRole(() => {
            roleIndex = (roleIndex + 1) % roleWords.length;
            typeRole(roleWords[roleIndex], () => {});
          });
        }, 300);
      });
    });
  }, 2200);
}

// Project category filters
const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
projectFilters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const selectedFilter = filterButton.dataset.filter;
    projectFilters.forEach((button) => {
      const isSelected = button === filterButton;
      button.classList.toggle("is-active", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });
    projectCards.forEach((card) => {
      const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.classList.toggle("is-filtered-out", !shouldShow);
    });
  });
});

// Copy email address
const copyEmailButton = document.querySelector(".copy-email");
if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const email = copyEmailButton.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailButton.textContent = "Copied";
      copyEmailButton.setAttribute("aria-label", "Email address copied");
      window.setTimeout(() => {
        copyEmailButton.textContent = "Copy";
        copyEmailButton.setAttribute("aria-label", "Copy email address");
      }, 1800);
    } catch (error) {
      window.prompt("Copy this email address:", email);
    }
  });
}
