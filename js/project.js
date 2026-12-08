/* chuchu916elearning — renders project.html?id=<project id> from js/projects.js */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var P = window.Portfolio;
    var projects = window.PROJECTS || [];
    var main = document.getElementById("main");
    if (!P || !main) return;
    var esc = P.esc;

    var id = new URLSearchParams(window.location.search).get("id");
    var project = null;
    for (var i = 0; i < projects.length; i++) { if (projects[i].id === id) { project = projects[i]; break; } }

    if (!project) {
      document.title = "Project not found | chuchu916elearning";
      main.innerHTML =
        '<section class="notfound"><div class="container">' +
          '<span class="eyebrow">404</span>' +
          "<h1>Project not found</h1>" +
          "<p>The project you're looking for doesn't exist or may have moved. Browse the full portfolio instead.</p>" +
          '<a class="btn btn-primary" href="./#portfolio">View all projects' + P.ICON_ARROW + "</a>" +
        "</div></section>";
      return;
    }

    var p = project;

    /* ---- Page metadata ---- */
    var pageTitle = p.title + " | chuchu916elearning Portfolio";
    document.title = pageTitle;
    setMeta('meta[name="description"]', p.summary);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', p.summary);
    setMeta('meta[property="og:image"]', new URL(p.thumb, window.location.href).href);

    function setMeta(selector, value) {
      var el = document.querySelector(selector);
      if (el && value) el.setAttribute("content", value);
    }

    function list(items, cls) {
      if (!items || !items.length) return "";
      return '<ul class="' + cls + '">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    }

    function section(title, body) {
      return body ? '<section class="detail-section reveal"><h2>' + esc(title) + "</h2>" + body + "</section>" : "";
    }

    var demoBtn = p.demo
      ? '<a class="btn btn-primary" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' + "Launch Live Demo" + P.ICON_ARROW + '<span class="sr-only"> (opens in a new tab)</span></a>'
      : "";

    var stats = (p.stats || []).map(function (s) {
      return "<div><strong>" + esc(s.value) + "</strong><span>" + esc(s.label) + "</span></div>";
    }).join("");

    var shots = (p.screenshots && p.screenshots.length ? p.screenshots : [{ src: p.thumb, caption: p.title + " title screen" }])
      .map(function (s) {
        var src = typeof s === "string" ? s : s.src;
        var cap = typeof s === "string" ? p.title + " screenshot" : (s.caption || p.title + " screenshot");
        return '<figure><img src="' + esc(src) + '" alt="' + esc(cap) + '" width="1280" height="720" loading="lazy" decoding="async"></figure>';
      }).join("");

    var facts = [
      ["Category", p.category],
      ["Industry", p.industry],
      ["Audience", p.audience],
      ["Tools", (p.tools || []).join(", ")],
      ["Format", p.format || "Interactive HTML5 course"]
    ].filter(function (f) { return f[1]; }).map(function (f) {
      return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }).join("");

    /* ---- Related projects: same category first, then the rest ---- */
    var others = projects.filter(function (x) { return x.id !== p.id; });
    others.sort(function (a, b) { return (b.category === p.category) - (a.category === p.category); });
    var related = others.slice(0, 3);

    main.innerHTML =
      '<section class="detail-hero" aria-labelledby="project-title">' +
        '<div class="container">' +
          '<nav aria-label="Breadcrumb"><ol class="breadcrumb">' +
            '<li><a href="./">Home</a></li><li><a href="./#portfolio">Portfolio</a></li><li aria-current="page">' + esc(p.title) + "</li>" +
          "</ol></nav>" +
          '<div class="detail-grid">' +
            '<div class="reveal">' +
              '<div class="detail-meta"><span class="pill pill-navy">' + esc(p.category) + "</span>" +
                (p.industry ? '<span class="pill pill-soft">' + esc(p.industry) + "</span>" : "") + "</div>" +
              '<h1 id="project-title">' + esc(p.title) + "</h1>" +
              '<p class="lead">' + esc(p.summary) + "</p>" +
              (stats ? '<div class="detail-stats">' + stats + "</div>" : "") +
              '<div class="hero-actions">' + demoBtn + '<a class="btn btn-secondary" href="./#portfolio">All Projects</a></div>' +
            "</div>" +
            '<div class="detail-shot reveal"><img src="' + esc(p.thumb) + '" alt="' + esc(p.title) + ' course title screen" width="1280" height="720" fetchpriority="high"></div>' +
          "</div>" +
        "</div>" +
      "</section>" +

      '<div class="detail-body"><div class="container detail-layout">' +
        "<div>" +
          section("Project overview", "<p>" + esc(p.overview) + "</p>") +
          section("Learning objectives", list(p.objectives, "check-list")) +
          section("Design approach", "<p>" + esc(p.approach) + "</p>") +
          section("Interactive elements", list(p.interactions, "interaction-grid")) +
          section("Screenshots", '<div class="shots">' + shots + "</div>") +
        "</div>" +
        '<aside class="detail-aside reveal" aria-label="Project facts">' +
          "<h2>Project at a glance</h2>" +
          '<dl class="facts">' + facts + "</dl>" +
          demoBtn +
          '<a class="btn btn-secondary" href="./#contact">Discuss a Similar Project</a>' +
        "</aside>" +
      "</div></div>" +

      (related.length
        ? '<section class="more-projects" aria-labelledby="more-title"><div class="container">' +
            '<div class="section-head reveal"><span class="eyebrow">More work</span><h2 id="more-title">Explore other projects</h2></div>' +
            '<div class="project-grid">' + related.map(function (r, idx) { return P.projectCard(r, idx + 3); }).join("") + "</div>" +
          "</div></section>"
        : "");

    P.observeReveals(main);
  });
})();
