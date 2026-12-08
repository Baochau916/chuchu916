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
    // "View Project" opens the in-page preview modal. Its href (the detail page) is the
    // fallback for no-JS visitors and for middle-click / Ctrl+click "open in new tab".
    var preview = p.demo ? ' data-preview="' + esc(p.id) + '"' : "";
    var view = p.demo
      ? '<a class="link-btn demo" href="' + detailUrl(p) + '"' + preview + ' aria-haspopup="dialog" aria-label="View project: ' + esc(p.title) + ' (opens an interactive preview)">' + ICON_PLAY + "View Project</a>"
      : "";

    return (
      '<article class="project-card reveal" data-category="' + esc(p.category) + '">' +
        '<div class="project-thumb">' +
          '<img src="' + esc(img) + '"' + srcset + ' alt="' + esc(p.title) + ' course title screen" width="640" height="360" decoding="async"' + eager + ">" +
          '<span class="project-category">' + esc(p.category) + "</span>" +
          (p.demo ? '<span class="project-play" aria-hidden="true">' + ICON_PLAY + "</span>" : "") +
        "</div>" +
        '<div class="project-body">' +
          (p.industry ? '<span class="project-industry">' + esc(p.industry) + "</span>" : "") +
          '<h3><a href="' + detailUrl(p) + '"' + preview + (p.demo ? ' aria-haspopup="dialog"' : "") + ">" + esc(p.title) + "</a></h3>" +
          "<p>" + esc(p.summary) + "</p>" +
          (features ? '<ul class="project-features" aria-label="Key features">' + features + "</ul>" : "") +
          '<div class="project-spacer"></div>' +
          '<div class="project-foot">' +
            '<span class="project-tools"><span class="sr-only">Tools: </span><strong>' + esc((p.tools || []).join(" · ")) + "</strong></span>" +
            '<span class="project-actions">' +
              '<a class="link-btn details" href="' + detailUrl(p) + '" aria-label="Project details page: ' + esc(p.title) + '">Details</a>' +
              view +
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

  /* ---------- Project preview modal (Storyline course in an iframe) ----------
   * Built on <dialog>.showModal(): the browser supplies dialog semantics, a focus
   * trap, an inert background and Escape-to-close. The course iframe is created
   * only when a project is opened and is destroyed on close, which stops any
   * audio/video and means no course loads on the initial page view.
   */
  var preview = (function () {
    var dialog, stage, titleEl, descEl, catEl, detailsLink, newTabLink, fsBtn, closeBtn, loader, iframe, trigger;
    var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    var ICON_EXPAND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>';
    var ICON_EXTERNAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>';
    var ICON_INFO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';

    var canFullscreen = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

    function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }

    function build() {
      dialog = document.createElement("dialog");
      dialog.className = "preview-modal";
      dialog.setAttribute("aria-labelledby", "preview-title");
      dialog.setAttribute("aria-describedby", "preview-desc");
      dialog.innerHTML =
        '<div class="preview-shell">' +
          '<header class="preview-head">' +
            '<div class="preview-info">' +
              '<span class="preview-cat"></span>' +
              '<h2 id="preview-title"></h2>' +
              '<p id="preview-desc"></p>' +
            "</div>" +
            '<div class="preview-actions">' +
              '<a class="preview-btn" data-role="details" href="#">' + ICON_INFO + '<span class="label">Details</span></a>' +
              '<a class="preview-btn" data-role="newtab" href="#" target="_blank" rel="noopener" aria-label="Open course in a new tab">' + ICON_EXTERNAL + '<span class="label">New tab</span></a>' +
              (canFullscreen ? '<button type="button" class="preview-btn" data-role="fullscreen" aria-label="View course fullscreen">' + ICON_EXPAND + '<span class="label">Fullscreen</span></button>' : "") +
              '<button type="button" class="preview-close" data-role="close" aria-label="Close preview">' + ICON_CLOSE + "</button>" +
            "</div>" +
          "</header>" +
          '<p class="preview-hint">' + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2" transform="rotate(90 12 12)"/></svg>' + "Tip: turn your phone sideways for a larger view." + "</p>" +
          '<div class="preview-stage">' +
            '<div class="preview-loading" role="status"><span class="spinner" aria-hidden="true"></span><span>Loading interactive course…</span></div>' +
          "</div>" +
        "</div>";
      document.body.appendChild(dialog);

      stage = dialog.querySelector(".preview-stage");
      loader = dialog.querySelector(".preview-loading");
      titleEl = dialog.querySelector("#preview-title");
      descEl = dialog.querySelector("#preview-desc");
      catEl = dialog.querySelector(".preview-cat");
      detailsLink = dialog.querySelector('[data-role="details"]');
      newTabLink = dialog.querySelector('[data-role="newtab"]');
      fsBtn = dialog.querySelector('[data-role="fullscreen"]');
      closeBtn = dialog.querySelector('[data-role="close"]');

      closeBtn.addEventListener("click", close);
      // Click on the backdrop (outside the shell) closes the dialog
      dialog.addEventListener("click", function (e) { if (e.target === dialog) close(); });
      // Native Escape handling fires "cancel"; route it through close() for cleanup
      dialog.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
      dialog.addEventListener("close", cleanup);

      if (fsBtn) {
        fsBtn.addEventListener("click", toggleFullscreen);
        document.addEventListener("fullscreenchange", syncFullscreen);
        document.addEventListener("webkitfullscreenchange", syncFullscreen);
      }
    }

    function toggleFullscreen() {
      if (fsElement()) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        var req = stage.requestFullscreen || stage.webkitRequestFullscreen;
        if (req) {
          var r = req.call(stage);
          if (r && r.catch) r.catch(function () {});
        }
      }
    }

    function syncFullscreen() {
      if (!fsBtn) return;
      var on = fsElement() === stage;
      fsBtn.querySelector(".label").textContent = on ? "Exit fullscreen" : "Fullscreen";
      fsBtn.setAttribute("aria-label", on ? "Exit fullscreen" : "View course fullscreen");
      // Return focus to the course so keyboard users can keep interacting
      if (on && iframe) iframe.focus();
    }

    function open(project, opener) {
      if (!dialog) build();
      if (dialog.open) return;
      trigger = opener || document.activeElement;

      titleEl.textContent = project.title;
      descEl.textContent = project.summary || "";
      catEl.textContent = project.category || "";
      detailsLink.href = detailUrl(project);
      detailsLink.setAttribute("aria-label", "Project details page: " + project.title);
      newTabLink.href = project.demo;

      loader.hidden = false;
      iframe = document.createElement("iframe");
      iframe.className = "preview-frame";
      iframe.title = "Interactive course: " + project.title;
      iframe.setAttribute("allow", "fullscreen; autoplay; clipboard-write");
      iframe.setAttribute("allowfullscreen", "");
      iframe.addEventListener("load", onFrameLoad);
      iframe.src = project.demo;           // lazy: the course only starts loading now
      stage.appendChild(iframe);

      // Lock background scroll; compensate for the disappearing scrollbar
      var sbw = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty("--scrollbar-comp", sbw + "px");
      document.documentElement.classList.add("modal-open");

      dialog.showModal();
      closeBtn.focus();
    }

    function onFrameLoad() {
      if (!iframe) return;
      loader.hidden = true;
      // Keystrokes inside the course go to the course document, not the dialog.
      // The courses are same-origin, so listen there for Escape as well.
      try {
        iframe.contentWindow.document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && !fsElement()) { e.preventDefault(); close(); }
        });
      } catch (err) { /* cross-origin course: native dialog Escape still works outside the frame */ }
    }

    function close() {
      if (!dialog || !dialog.open) return;
      if (fsElement()) {
        var p = (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        if (p && p.catch) p.catch(function () {});
      }
      dialog.close();   // -> "close" event -> cleanup()
    }

    function cleanup() {
      if (iframe) {
        iframe.removeEventListener("load", onFrameLoad);
        iframe.src = "about:blank";         // stop audio, video and timers immediately
        iframe.remove();
        iframe = null;
      }
      loader.hidden = false;
      syncFullscreen();
      document.documentElement.classList.remove("modal-open");
      document.documentElement.style.removeProperty("--scrollbar-comp");
      if (trigger && document.contains(trigger)) trigger.focus();
      trigger = null;
    }

    function init() {
      var projects = window.PROJECTS || [];
      if (!projects.length || typeof HTMLDialogElement === "undefined") return; // old browser: links go to detail pages
      document.addEventListener("click", function (e) {
        var link = e.target.closest && e.target.closest("a[data-preview]");
        if (!link) return;
        // Let the browser handle "open in new tab/window" gestures normally
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var id = link.getAttribute("data-preview");
        var project = null;
        for (var i = 0; i < projects.length; i++) { if (projects[i].id === id) { project = projects[i]; break; } }
        if (!project || !project.demo) return;
        e.preventDefault();
        open(project, link);
      });
    }

    return { init: init, open: open, close: close };
  })();

  /* ---------- Footer year ---------- */
  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  window.Portfolio = { esc: esc, projectCard: projectCard, detailUrl: detailUrl, observeReveals: observeReveals, preview: preview, ICON_ARROW: ICON_ARROW, ICON_PLAY: ICON_PLAY };

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initScrollSpy();
    initPortfolio();
    preview.init();
    initYear();
    observeReveals();
  });
})();
