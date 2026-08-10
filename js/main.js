"use strict";

const page = document.body.dataset.page || "home";

const navigation = [
  ["home", "index.html", "Home"],
  ["about", "about.html", "About"],
  ["services", "services.html", "Services"],
  ["portfolio", "portfolio.html", "Portfolio"],
  ["videos", "videos.html", "Videos"],
  ["careers", "careers.html", "Careers"],
  ["contact", "contact.html", "Contact"]
];

const icons = {
  facebook: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.7 22v-9h3l.45-3.5H13.7V7.27c0-1.01.28-1.7 1.74-1.7h1.86V2.44c-.32-.04-1.43-.14-2.72-.14-2.69 0-4.53 1.64-4.53 4.66V9.5H7v3.5h3.05v9h3.65Z"/>
    </svg>`,
  instagram: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.3 2h9.4A5.3 5.3 0 0 1 22 7.3v9.4a5.3 5.3 0 0 1-5.3 5.3H7.3A5.3 5.3 0 0 1 2 16.7V7.3A5.3 5.3 0 0 1 7.3 2Zm-.18 2A3.12 3.12 0 0 0 4 7.12v9.76A3.12 3.12 0 0 0 7.12 20h9.76A3.12 3.12 0 0 0 20 16.88V7.12A3.12 3.12 0 0 0 16.88 4H7.12Zm10.63 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/>
    </svg>`,
  linkedin: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.34 7.68A2.34 2.34 0 1 1 5.34 3a2.34 2.34 0 0 1 0 4.68ZM3.32 9.4h4.04V22H3.32V9.4Zm6.48 0h3.87v1.72h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.85 2.7 4.85 6.2V22h-4.03v-6.01c0-1.44-.03-3.28-2-3.28-2 0-2.31 1.56-2.31 3.17V22H9.8V9.4Z"/>
    </svg>`,
  youtube: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.58 12 3.58 12 3.58s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.12A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.55 15.55v-7.1L15.82 12l-6.27 3.55Z"/>
    </svg>`,
  whatsapp: `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16.03 3A12.8 12.8 0 0 0 5.15 22.55L3.3 29l6.6-1.73A12.8 12.8 0 1 0 16.03 3Zm0 23.44c-2.18 0-4.22-.66-5.91-1.8l-.42-.27-3.92 1.03 1.05-3.82-.28-.44a10.64 10.64 0 1 1 9.48 5.3Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.64 9.64 0 0 1-1.78-2.21c-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"/>
    </svg>`
};

function navigationLinks(className = "") {
  return navigation
    .map(([key, href, label]) => {
      const active = key === page ? "is-active" : "";
      const current = key === page ? 'aria-current="page"' : "";
      return `<a class="${className} ${active}" href="${href}" ${current}>${label}</a>`;
    })
    .join("");
}

function buildHeader() {
  const target = document.querySelector("[data-site-header]");
  if (!target) return;

  target.innerHTML = `
    <header class="site-header">
      <div class="topbar">
        <div class="container topbar__inner">
          <div class="topbar__links">
            <a href="tel:+919985421456">+91 99854 21456</a>
            <a href="mailto:aniladgraphics@gmail.com">aniladgraphics@gmail.com</a>
          </div>
          <div class="topbar__socials">
            <span>Miryalaguda, Telangana</span>
            <a href="https://www.instagram.com/aniladgraphics/" target="_blank" rel="noopener">Instagram</a>
          </div>
        </div>
      </div>

      <div class="navbar">
        <div class="container navbar__inner">
          <a class="brand" href="index.html" aria-label="Anil Ad Graphics home">
            <img src="assets/logo/logo.png" alt="Anil Ad Graphics logo">
            <span class="brand__text">
              <strong>Anil Ad Graphics</strong>
              <small>Creativity For All</small>
            </span>
          </a>

          <nav class="nav-links" aria-label="Primary navigation">
            ${navigationLinks()}
          </nav>

          <a class="button button--primary navbar__cta" href="contact.html">Start a Project →</a>

          <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>

        <nav class="mobile-menu" aria-label="Mobile navigation">
          ${navigationLinks()}
        </nav>
      </div>
    </header>
  `;

  const toggle = target.querySelector(".menu-toggle");
  const menu = target.querySelector(".mobile-menu");

  toggle?.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", open);
  });
}

function buildFooter() {
  const target = document.querySelector("[data-site-footer]");
  if (!target) return;

  target.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img src="assets/logo/logo.png" alt="Anil Ad Graphics logo">
            <span class="brand__text">
              <strong>Anil Ad Graphics</strong>
              <small>Creativity For All</small>
            </span>
          </a>
          <p>Independent advertising agency delivering strategic design, printing, video advertising and digital marketing since 2010.</p>
          <div class="footer-socials">
            <a href="https://www.facebook.com/aniladgraphics/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${icons.facebook}</a>
            <a href="https://www.instagram.com/aniladgraphics/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${icons.instagram}</a>
            <a href="https://www.linkedin.com/in/aniladgraphics" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</a>
            <a href="https://www.youtube.com/@aniladgraphics" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${icons.youtube}</a>
          </div>
        </div>

        <div class="footer-column">
          <h3>Company</h3>
          <div class="footer-links">
            <a href="about.html">About Us</a>
            <a href="portfolio.html">Portfolio</a>
            <a href="videos.html">Video Work</a>
            <a href="careers.html">Careers</a>
          </div>
        </div>

        <div class="footer-column">
          <h3>Services</h3>
          <div class="footer-links">
            <a href="services.html#branding">Branding & Design</a>
            <a href="services.html#printing">Printing Services</a>
            <a href="services.html#video">Video Advertising</a>
            <a href="services.html#social">Social Media</a>
          </div>
        </div>

        <div class="footer-column">
          <h3>Contact</h3>
          <div class="footer-links">
            <a href="tel:+919985421456">+91 99854 21456</a>
            <a href="mailto:aniladgraphics@gmail.com">aniladgraphics@gmail.com</a>
            <span>#18-1066, Vasavi Nagar, Saraswati Nagar, Miryalaguda, Telangana 508207</span>
          </div>
        </div>
      </div>

      <div class="container footer-bottom">
        <span>© <span data-year></span> Anil Ad Graphics. All rights reserved.</span>
        <span>Creativity For All</span>
      </div>
    </footer>

    <a class="whatsapp" href="https://wa.me/919985421456" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">${icons.whatsapp}</a>
    <button class="back-to-top" type="button" aria-label="Back to top">↑</button>
  `;

  target.querySelector("[data-year]").textContent = new Date().getFullYear();

  const backToTop = target.querySelector(".back-to-top");
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

buildHeader();
buildFooter();
initReveals();
