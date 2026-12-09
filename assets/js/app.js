/* Site renderer: reads window.SITE (data.js) and draws pages by hash route. */
(function () {
  "use strict";
  var S = window.SITE;
  var CLUSTER_ORDER = ["mechanical", "optimization", "ml", "finance"];
  var clusters = CLUSTER_ORDER
    .map(function (id) { return S.clusters.filter(function (c) { return c.id === id; })[0]; })
    .filter(Boolean)
    .concat(S.clusters.filter(function (c) { return CLUSTER_ORDER.indexOf(c.id) < 0; }));

  /* ---------- icons ---------- */
  var I = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    edu: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M8 7V4h8v3M3 12h18"/>',
    thermal: '<path d="M10 14V4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/><path d="M12 9v7"/><path d="M18 5h3M18 9h3"/>',
    graph: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="12" cy="10" r="1.5"/><path d="M7 6h10M6 8l5 8.5M18 8l-5 8.5M6.5 7l4.5 2.5M17.5 7L13 9.5"/>',
    neural: '<circle cx="4" cy="7" r="1.6"/><circle cx="4" cy="17" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="20" cy="12" r="1.6"/><path d="M5.5 7.5l5-2M5.5 7.5l5 4M5.5 16.5l5-4M5.5 16.5l5 2.5M13.5 5.5l5 6M13.5 12h5M13.5 18.5l5-6"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 6-7"/><path d="M17 6h3v3"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    doc: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="1"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    mail: '<rect x="2" y="5" width="20" height="14" rx="1"/><path d="M2 6l10 7 10-7"/>',
    linkedin: '<rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-2 1-3 3-3s3 1 3 3v4"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-3.5a3 3 0 0 0-.9-2.4c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.9 4.9 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.7 12.7 0 0 0-6.6 0C5.9 1.9 4.8 2.2 4.8 2.2a4.9 4.9 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3 3 0 0 0-.9 2.4V22"/>',
    doi: '<path d="M10 14a4 4 0 0 0 5.7 0l3.6-3.6a4 4 0 0 0-5.7-5.7L12 6.3"/><path d="M14 10a4 4 0 0 0-5.7 0l-3.6 3.6a4 4 0 0 0 5.7 5.7l1.6-1.6"/>',
    pdf: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M12 11v6M9.5 14.5L12 17l2.5-2.5"/>',
    web: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    press: '<rect x="3" y="4" width="15" height="16" rx="1"/><path d="M18 8h3v10a2 2 0 0 1-2 2H5M7 8h7M7 12h7M7 16h4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    cv: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M12 11v6M9.5 14.5L12 17l2.5-2.5"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || "") + "</svg>";
  }

  var LINK_LABEL = { doi: "Publication (DOI)", pdf: "PDF", github: "GitHub repository", web: "Official record", press: "Press coverage" };

  function linkIcons(links) {
    if (!links) return "";
    var out = Object.keys(links).filter(function (k) { return links[k]; }).map(function (k) {
      return '<a class="lnk" href="' + links[k] + '" target="_blank" rel="noopener" title="' + LINK_LABEL[k] +
        '" aria-label="' + LINK_LABEL[k] + '">' + icon(k) + "<span>" + k.toUpperCase() + "</span></a>";
    });
    return out.length ? '<div class="links">' + out.join("") + "</div>" : "";
  }

  function newestFirst(list) {
    return list.slice().sort(function (a, b) { return (b.sort || "").localeCompare(a.sort || ""); });
  }

  /* ---------- nav ---------- */
  var NAV = [
    { group: "Profile", items: [
      { r: "/", label: "Home", ic: "home" },
      { r: "/education", label: "Education", ic: "edu" },
      { r: "/experience", label: "Teaching & Industry", ic: "work" }
    ]},
    { group: "Research", items: clusters.map(function (c) {
      return { r: "/research/" + c.id, label: c.title, ic: c.icon, count: c.projects.length };
    })},
    { group: "Beyond research", items: [
      { r: "/writing", label: "Non-Academic Writing", ic: "book", count: S.writing.length }
    ]},
    { group: "Record", items: [
      { r: "/publications", label: "Publications & Patent", ic: "doc" },
      { r: "/talks", label: "Presentations", ic: "mic" },
      { r: "/awards", label: "Awards & Service", ic: "award" },
      { r: "/skills", label: "Technical Skills", ic: "chip" },
      { r: "/contact", label: "Contact", ic: "mail" }
    ]}
  ];

  function renderNav() {
    document.getElementById("nav").innerHTML = NAV.map(function (g) {
      return '<div class="nav-group"><div class="nav-label">' + g.group + "</div>" +
        g.items.map(function (it) {
          return '<a class="nav-item" href="#' + it.r + '" data-route="' + it.r + '">' + icon(it.ic) +
            '<span class="nav-text">' + it.label + "</span>" +
            (it.count ? '<span class="count">' + String(it.count).padStart(2, "0") + "</span>" : "") + "</a>";
        }).join("") + "</div>";
    }).join("");
    document.getElementById("side-links").innerHTML =
      '<a href="mailto:' + S.email + '" aria-label="Email">' + icon("mail") + "</a>" +
      '<a href="' + S.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + icon("linkedin") + "</a>" +
      '<a href="' + S.github + '" target="_blank" rel="noopener" aria-label="GitHub">' + icon("github") + "</a>" +
      (S.cv ? '<a href="' + S.cv + '" target="_blank" rel="noopener" aria-label="CV">' + icon("cv") + "</a>" : "");
  }

  /* ---------- page parts ---------- */
  function header(kicker, title, sub) {
    return '<header class="page-head"><div class="kicker">' + kicker + "</div><h1 class=\"glitch\" data-text=\"" +
      title.replace(/"/g, "&quot;") + '">' + title + "</h1>" + (sub ? '<p class="lede">' + sub + "</p>" : "") + "</header>";
  }

  function projectCard(p, i) {
    return '<article class="card project reveal" style="--d:' + (i * 70) + 'ms">' +
      '<div class="card-top"><span class="when">' + p.when + "</span>" +
      (p.status ? '<span class="status-tag">' + p.status + "</span>" : "") + "</div>" +
      '<div class="project-body">' +
        '<div class="project-main">' +
          "<h2>" + p.title + "</h2>" +
          '<p class="summary">' + p.summary + "</p>" +
          (p.bullets && p.bullets.length ? "<ul>" + p.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" : "") +
          (p.tags ? '<div class="tags">' + p.tags.map(function (t) { return "<span>#" + t + "</span>"; }).join("") + "</div>" : "") +
        "</div>" +
        (p.metric || p.image ? '<div class="project-side">' +
          (p.image ? '<img src="' + p.image + '" alt="' + p.title + '" loading="lazy">' : "") +
          (p.metric ? '<div class="metric"><span class="mv">' + p.metric.value + '</span><span class="ml">' + p.metric.label + "</span></div>" : "") +
        "</div>" : "") +
      "</div>" + linkIcons(p.links) + "</article>";
  }

  /* ---------- pages ---------- */
  var pages = {
    "/": function () {
      return '<section class="hero">' +
        '<div class="hero-photo reveal"><div class="frame holo"><img src="assets/img/avatar.jpg" alt="Green wireframe portrait illustration" width="720" height="720">' +
          '<svg class="holo-fx" viewBox="0 0 100 100" aria-hidden="true">' +
            '<circle class="ring r1" cx="50" cy="38" r="33"/><circle class="ring r2" cx="50" cy="38" r="38"/>' +
            '<g class="sparks"><circle cx="50" cy="5" r=".9"/><circle cx="88" cy="38" r=".7"/><circle cx="17" cy="38" r=".7"/></g>' +
            '<g class="nodes">' + [[22,62],[78,60],[36,80],[64,78],[50,92],[27,95],[74,94],[85,74]].map(function (p, i) {
              return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r=".8" style="animation-delay:' + (i * 0.45) + 's"/>';
            }).join("") + "</g></svg>" +
          '<div class="scan" aria-hidden="true"></div></div></div>' +
        '<div class="hero-text">' +
          '<div class="kicker reveal">&gt; whoami</div>' +
          '<h1 class="hero-name glitch reveal" data-text="' + S.name + '">' + S.name + "</h1>" +
          '<p class="hero-role reveal">' + S.role + "</p>" +
          '<p class="hero-aff reveal">' + S.affiliation + " · Advisor: Dr. Esra Büyüktahtakın Toy</p>" +
          '<p class="typed reveal" id="typed" aria-hidden="true"></p>' +
          '<div class="cta reveal">' +
            '<a class="btn primary" href="#/research/' + clusters[0].id + '">Explore research ' + icon("arrow") + "</a>" +
            '<a class="btn" href="#/contact">Get in touch</a>' +
          "</div>" +
        "</div></section>" +
        '<section class="panel reveal"><div class="panel-label">// profile</div><p class="profile">' + S.profile + "</p></section>" +
        '<section class="stats">' + S.stats.map(function (s, i) {
          return '<div class="stat reveal" style="--d:' + i * 60 + 'ms"><span class="sv">' + s.value + '</span><span class="sl">' + s.label + "</span></div>";
        }).join("") + "</section>" +
        '<section><div class="section-label">// research clusters</div><div class="clusters">' +
          clusters.map(function (c, i) {
            return '<a class="cluster reveal" style="--d:' + i * 70 + 'ms" href="#/research/' + c.id + '">' +
              '<span class="cl-code">' + c.code + "</span>" + icon(c.icon, "cl-ic") +
              "<h3>" + c.title + "</h3><p>" + c.blurb + "</p>" +
              '<span class="cl-foot">' + c.projects.length + " project" + (c.projects.length > 1 ? "s" : "") + " " + icon("arrow") + "</span></a>";
          }).join("") +
          '<a class="cluster reveal" style="--d:' + clusters.length * 70 + 'ms" href="#/writing"><span class="cl-code">05</span>' + icon("book", "cl-ic") +
            "<h3>Non-Academic Writing</h3><p>Fiction: the psychological and historical thriller <i>Jon Oliver</i> (Notion Press, 2021).</p>" +
            '<span class="cl-foot">1 book ' + icon("arrow") + "</span></a>" +
        "</div></section>";
    },

    "/education": function () {
      return header("// education", "Education", "Operations research training at Virginia Tech, built on a mechanical engineering foundation.") +
        '<div class="timeline">' + S.education.map(function (e, i) {
          return '<div class="tl-item reveal" style="--d:' + i * 80 + 'ms"><div class="tl-when">' + e.when + "</div>" +
            '<div class="card"><h2>' + e.degree + '</h2><div class="org">' + e.school + " · " + e.place + "</div>" +
            (e.notes.length ? "<ul>" + e.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>" : "") + "</div></div>";
        }).join("") + "</div>" +
        '<div class="section-label">// relevant graduate coursework</div>' +
        '<div class="two-col">' + S.coursework.map(function (c) {
          return '<div class="card reveal"><h3>' + c.area + "</h3><p>" + c.items + "</p></div>";
        }).join("") + "</div>";
    },

    "/experience": function () {
      return header("// experience", "Teaching & Industry", "Classroom and shop-floor experience in cost, quality and systems thinking.") +
        S.experience.map(function (x, i) {
          return '<article class="card reveal" style="--d:' + i * 80 + 'ms"><div class="card-top"><span class="when">' + x.when + "</span></div>" +
            "<h2>" + x.title + '</h2><div class="org">' + x.org + "</div><ul>" +
            x.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul></article>";
        }).join("") +
        '<div class="panel reveal"><div class="panel-label">// teaching interests</div><p>' + S.teachingInterests +
        ' <span class="muted">(All taken at Virginia Tech with grades of A or A-.)</span></p></div>';
    },

    "/writing": function () {
      return header("// cluster 05 · beyond research", "Non-Academic Writing", "Stories written outside the lab.") +
        '<div class="list">' + newestFirst(S.writing).map(projectCard).join("") + "</div>";
    },

    "/publications": function () {
      function block(label, list) {
        return '<div class="section-label">// ' + label + '</div><ol class="pubs">' + list.map(function (p, i) {
          return '<li class="reveal" style="--d:' + i * 60 + 'ms"><p>' + p.text + '</p><p class="venue">' + p.venue + "</p>" + linkIcons(p.links) + "</li>";
        }).join("") + "</ol>";
      }
      return header("// record", "Publications & Patent", "Manuscripts, a published review, a patent, and a novel.") +
        block("manuscripts", S.publications.manuscripts) +
        block("published & patent", S.publications.published) +
        block("non-academic", S.publications.nonAcademic);
    },

    "/talks": function () {
      return header("// record", "Conference Presentations", "Talks, workshop papers and posters.") +
        '<div class="timeline">' + S.talks.map(function (t, i) {
          return '<div class="tl-item reveal" style="--d:' + i * 60 + 'ms"><div class="tl-when">' + t.when + '</div><div class="card"><p>' + t.text + "</p></div></div>";
        }).join("") + "</div>";
    },

    "/awards": function () {
      return header("// record", "Awards, Funding & Service", "") +
        '<div class="awards">' + S.awards.map(function (a, i) {
          return '<div class="card award reveal" style="--d:' + i * 60 + 'ms">' + icon("award") + "<div><p>" + a.text + "</p>" +
            (a.when ? '<span class="when">' + a.when + "</span>" : "") + "</div></div>";
        }).join("") + "</div>";
    },

    "/skills": function () {
      return header("// record", "Technical Skills", "Tools I use to model, optimize and build.") +
        '<div class="two-col">' + S.skills.map(function (s, i) {
          return '<div class="card reveal" style="--d:' + i * 60 + 'ms"><h3>' + s.area + '</h3><div class="chips">' +
            s.items.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div></div>";
        }).join("") + "</div>";
    },

    "/contact": function () {
      return header("// contact", "Get in Touch", "Open to research collaborations, teaching opportunities and conversations about optimization and forecasting.") +
        '<div class="contact">' +
          '<a class="card contact-item reveal" href="mailto:' + S.email + '">' + icon("mail") + "<div><h3>Email</h3><p>" + S.email + "</p></div></a>" +
          '<a class="card contact-item reveal" href="' + S.linkedin + '" target="_blank" rel="noopener">' + icon("linkedin") + "<div><h3>LinkedIn</h3><p>in/sushyanthsridhar</p></div></a>" +
          '<a class="card contact-item reveal" href="' + S.github + '" target="_blank" rel="noopener">' + icon("github") + "<div><h3>GitHub</h3><p>@sushyanthsridhar</p></div></a>" +
        "</div>" +
        '<div class="panel reveal"><div class="panel-label">// location</div><p>Grado Department of Industrial and Systems Engineering, Virginia Tech, Blacksburg, Virginia.</p></div>';
    }
  };

  function clusterPage(id) {
    var c = clusters.filter(function (x) { return x.id === id; })[0];
    if (!c) return null;
    return header("// cluster " + c.code + " · research", c.title, c.blurb) +
      '<div class="list">' + newestFirst(c.projects).map(projectCard).join("") + "</div>";
  }

  function notFound() {
    return header("// error 404", "Signal Lost", "That page does not exist.") +
      '<a class="btn primary" href="#/">Return home ' + icon("arrow") + "</a>";
  }

  /* ---------- router ---------- */
  var main = document.getElementById("main");
  var typedTimer;

  function currentRoute() {
    var h = location.hash || "#/";
    return h.indexOf("#/") === 0 ? h.slice(1) : null;
  }

  function render() {
    var r = currentRoute();
    if (r === null) return; // in-page anchor (e.g. skip link)
    r = r.replace(/\/+$/, "") || "/";
    var html = pages[r] ? pages[r]() : (r.indexOf("/research/") === 0 && clusterPage(r.split("/")[2])) || notFound();
    main.innerHTML = '<div class="page">' + html + footer() + "</div>";

    var title = (main.querySelector("h1") || {}).textContent || S.name;
    document.title = r === "/" ? S.name + " · Operations Research & Machine Learning" : title + " · " + S.name;

    document.querySelectorAll(".nav-item").forEach(function (a) {
      var on = a.getAttribute("data-route") === r;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    closeMenu();
    window.scrollTo(0, 0);
    reveal();
    if (r === "/") typeLoop();
  }

  function footer() {
    return '<footer class="foot"><span>© ' + new Date().getFullYear() + " " + S.name + "</span><span>// built with plain HTML, CSS & JS</span></footer>";
  }

  /* ---------- effects ---------- */
  function reveal() {
    var els = main.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  var PHRASES = [
    "optimizing under uncertainty",
    "forecasting mosquito-borne disease",
    "LLM-guided equation discovery",
    "Monte Carlo portfolio simulation",
    "solar-powered thermoelectric cooling"
  ];
  function typeLoop() {
    clearTimeout(typedTimer);
    var el = document.getElementById("typed");
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = "> " + PHRASES[0]; return; }
    var p = 0, i = 0, del = false;
    (function step() {
      if (!document.body.contains(el)) return;
      var word = PHRASES[p];
      i += del ? -1 : 1;
      el.textContent = "> " + word.slice(0, i);
      var wait = del ? 28 : 55;
      if (!del && i === word.length) { del = true; wait = 1600; }
      else if (del && i === 0) { del = false; p = (p + 1) % PHRASES.length; wait = 300; }
      typedTimer = setTimeout(step, wait);
    })();
  }

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector(".menu-btn");
  function closeMenu() {
    document.body.classList.remove("menu-open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Open menu");
  }
  btn.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.querySelector(".scrim").addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  document.querySelector(".skip").addEventListener("click", function (e) { e.preventDefault(); main.focus(); });

  renderNav();
  window.addEventListener("hashchange", render);
  render();
})();
