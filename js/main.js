/* chuchu916elearning — shared site behaviour (no dependencies) */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");

  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function detailUrl(p) { return "project.html?id=" + encodeURIComponent(p.id); }

  /* ---------- Project card (used on home + detail pages) ---------- */
  function projectCard(p, index) {
    var img = p.thumbSmall || p.thumb;
    var srcset = p.thumbSmall && p.thumb ? ' srcset="' + esc(p.thumbSmall) + ' 640w, ' + esc(p.thumb) + ' 1280w" sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 380px"' : "";
    var eager = index < 3 ? ' fetchpriority="high"' : ' loading="lazy"';
    var features = (p.features || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
    var demo = p.demo
      ? '<a class="link-btn demo" href="' + esc(p.demo) + '" target="_blank" rel="noopener" aria-label="View demo: ' + esc(p.title) + ' (opens in a new tab)">' + ICON_PLAY + "Demo</a>"
      : "";

    return (
      '<article class="project-card reveal" data-category="' + esc(p.category) + '">' +
        '<div class="project-thumb">' +
          '<img src="' + esc(img) + '"' + srcset + ' alt="' + esc(p.title) + ' course title screen" width="640" height="360" decoding="async"' + eager + ">" +
          '<span class="project-category">' + esc(p.category) + "</span>" +
        "</div>" +
        '<div class="project-body">' +
          (p.industry ? '<span class="project-industry">' + esc(p.industry) + "</span>" : "") +
          '<h3><a href="' + detailUrl(p) + '">' + esc(p.title) + "</a></h3>" +
          "<p>" + esc(p.summary) + "</p>" +
          (features ? '<ul class="project-features" aria-label="Key features">' + features + "</ul>" : "") +
          '<div class="project-spacer"></div>' +
          '<div class="project-foot">' +
            '<span class="project-tools"><span class="sr-only">Tools: </span><strong>' + esc((p.tools || []).join(" · ")) + "</strong></span>" +
            '<span class="project-actions">' +
              '<a class="link-btn details" href="' + detailUrl(p) + '" aria-label="Project details: ' + esc(p.title) + '">Details</a>' +
              demo +
            "</span>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* ---------- Reveal on scroll ---------- */
  var revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" })
    : null;

  function observeReveals(root) {
    var els = (root || document).querySelectorAll(".reveal:not(.is-visible)");
    Array.prototype.forEach.call(els, function (el, i) {
      if (!revealObserver) { el.classList.add("is-visible"); return; }
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      revealObserver.observe(el);
    });
  }

  /* ---------- Header: scroll state + mobile menu ---------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("nav-menu");
    if (!header) return;

    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!toggle || !menu) return;
    function setOpen(open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) setOpen(false); });
  }

  /* ---------- Highlight the current section in the nav ---------- */
  function initScrollSpy() {
    var links = document.querySelectorAll('.nav-menu a[href^="#"]:not(.btn)');
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    Array.prototype.forEach.call(links, function (a) {
      var sec = document.getElementById(a.getAttribute("href").slice(1));
      if (sec) map[sec.id] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          Array.prototype.forEach.call(links, function (l) { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
          var a = map[entry.target.id];
          if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  /* ---------- Home: portfolio grid + filters ---------- */
  function initPortfolio() {
    var grid = document.getElementById("project-grid");
    var filterBar = document.getElementById("project-filters");
    var projects = window.PROJECTS || [];
    if (!grid || !projects.length) return;

    grid.innerHTML = projects.map(projectCard).join("");

    var countEl = document.getElementById("project-count");
    if (countEl) countEl.textContent = projects.length;

    if (!filterBar) return;
    var categories = [];
    projects.forEach(function (p) { if (categories.indexOf(p.category) === -1) categories.push(p.category); });
    var counts = {};
    projects.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });

    filterBar.innerHTML =
      '<button type="button" class="filter-btn" data-filter="all" aria-pressed="true">All<span class="count">' + projects.length + "</span></button>" +
      categories.map(function (c) {
        return '<button type="button" class="filter-btn" data-filter="' + esc(c) + '" aria-pressed="false">' + esc(c) + '<span class="count">' + counts[c] + "</span></button>";
      }).join("");

    var status = document.getElementById("filter-status");
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(filterBar.children, function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var shown = 0;
      Array.prototype.forEach.call(grid.children, function (card) {
        var match = f === "all" || card.getAttribute("data-category") === f;
        card.classList.toggle("is-hidden", !match);
        if (match) { card.classList.add("is-visible"); shown++; }
      });
      if (status) status.textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s") + (f === "all" ? "" : " in " + f);
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  window.Portfolio = { esc: esc, projectCard: projectCard, detailUrl: detailUrl, observeReveals: observeReveals, ICON_ARROW: ICON_ARROW, ICON_PLAY: ICON_PLAY };

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initScrollSpy();
    initPortfolio();
    initYear();
    observeReveals();
  });
})();
