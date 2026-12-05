const header = document.querySelector("#site-header");
const hero = document.querySelector("#inicio");
const work = document.querySelector("#trabajos");
const year = document.querySelector("#year");

if (year) year.textContent = String(new Date().getFullYear());

if (header && hero && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    header.classList.toggle("is-scrolled", entry.intersectionRatio < 0.08);
  }, { threshold: 0.08 });
  observer.observe(hero);
}

if (work && "IntersectionObserver" in window) {
  const workObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      work.classList.add("is-visible");
      workObserver.disconnect();
    }
  }, { threshold: 0.18 });
  workObserver.observe(work);
}

document.querySelectorAll(".gallery-back").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = button.closest("details");
    if (panel) panel.open = false;
    const trigger = panel?.querySelector("summary");
    if (trigger) trigger.focus({ preventScroll: true });
    const heading = document.querySelector(".portfolio-heading");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => heading?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }));
  });
});

document.querySelectorAll(".discipline-panel").forEach((panel) => {
  panel.addEventListener("toggle", () => {
    if (!panel.open) return;
    const heading = document.querySelector(".portfolio-heading");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => heading?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }));
  });
});

const separator = document.querySelector(".about-separator");
if (separator) {
  const paths = [...separator.querySelectorAll("path")];
  paths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
  });

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    separator.classList.add("is-static");
    paths.forEach((path) => { path.style.strokeDashoffset = "0"; });
  } else {
    const separatorObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      separator.classList.add("is-drawn");
      requestAnimationFrame(() => paths.forEach((path) => { path.style.strokeDashoffset = "0"; }));
      separatorObserver.disconnect();
    }, { threshold: 0.25 });
    separatorObserver.observe(separator);
  }
}

document.querySelectorAll(".about-text p").forEach((paragraph) => {
  const words = paragraph.textContent.trim().split(/\s+/);
  const fragment = document.createDocumentFragment();

  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "about-word";
    span.style.transitionDelay = `${Math.min(index * 22, 460)}ms`;
    span.textContent = word;
    fragment.append(span);
    if (index < words.length - 1) fragment.append(document.createTextNode(" "));
  });

  paragraph.replaceChildren(fragment);
});

const aboutSection = document.querySelector(".about-section");
const greeting = document.querySelector(".about-greeting");
const greetingUnderline = document.querySelector(".about-greeting__underline path");
const greetingFallback = greeting?.querySelector(".about-greeting__fallback");
if (aboutSection && greeting && greetingFallback && greetingUnderline) {
  const underlineLength = greetingUnderline.getTotalLength();
  greetingUnderline.style.strokeDasharray = `${underlineLength}`;
  greetingUnderline.style.strokeDashoffset = `${underlineLength}`;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let greetingStarted = false;
  const writeGreeting = () => {
    if (greetingStarted) return;
    greetingStarted = true;
    if (prefersReducedMotion) {
      greeting.classList.add("is-written");
      greetingUnderline.style.strokeDashoffset = "0";
      return;
    }

    greeting.classList.add("is-writing");
    requestAnimationFrame(() => requestAnimationFrame(() => greeting.classList.add("is-revealing")));

    const settleGreeting = () => {
      greeting.classList.add("is-written");
      greetingUnderline.style.strokeDashoffset = "0";
    };
    greetingFallback.addEventListener("transitionend", (event) => {
      if (event.propertyName === "clip-path") settleGreeting();
    }, { once: true });
    window.setTimeout(settleGreeting, 2050);
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    aboutSection.classList.add("is-visible");
    writeGreeting();
  } else {
    const aboutObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      aboutSection.classList.add("is-visible");
      writeGreeting();
      aboutObserver.disconnect();
    }, { threshold: 0.2 });
    aboutObserver.observe(aboutSection);
  }
}

const lightbox = document.querySelector(".art-lightbox");
const lightboxImage = lightbox?.querySelector(".art-lightbox__image");
const lightboxCaption = lightbox?.querySelector(".art-lightbox__caption");

document.querySelectorAll(".project-image").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    if (!lightbox || !image || !lightboxImage) return;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    if (lightboxCaption) lightboxCaption.textContent = button.closest("figure")?.querySelector("figcaption")?.innerText ?? "";
    lightbox.showModal();
  });
});

lightbox?.querySelector(".art-lightbox__close")?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener("close", () => {
  if (lightboxImage) lightboxImage.removeAttribute("src");
});
