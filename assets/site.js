// Crux website: shared header, footer, docs sidebar, theme, tabs, lightbox, copy buttons.
(function () {
  const ROOT = document.body.dataset.root || ".";
  const PAGE = document.body.dataset.page || "";
  const R = (p) => (ROOT === "." ? p : ROOT + "/" + p);
  const DL = "https://github.com/ZEUSXXIV/crux-downloads/releases/latest/download/";
  window.CRUX = { DL, R };

  // A page opened on a link to one of its headings (releases.html#v0-5-3) jumps straight there. With the
  // stylesheet's smooth scrolling the browser glides down the whole page instead: over a second on a long page,
  // and a touch on a phone stops it wherever it has got to. Smooth scrolling comes back once the page has loaded.
  if (location.hash.length > 1) {
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    addEventListener("load", () => {
      let to = null;
      try { to = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* a malformed hash */ }
      if (to) to.scrollIntoView();
      requestAnimationFrame(() => { root.style.scrollBehavior = ""; });
    }, { once: true });
  }

  const icon = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
  };
  window.CRUX.icon = icon;

  // Theme
  const saved = localStorage.getItem("crux-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  function setTheme(t) { document.documentElement.dataset.theme = t; localStorage.setItem("crux-theme", t); paintThemeBtn(); }
  function paintThemeBtn() {
    const b = document.getElementById("theme-btn");
    if (b) b.innerHTML = document.documentElement.dataset.theme === "light" ? icon.moon : icon.sun;
  }

  // Header
  const I = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  Object.assign(icon, {
    spark: I('<path d="M12 3l1.8 4.9L19 9.7l-5.2 1.8L12 16.5l-1.8-5L5 9.7l5.2-1.8z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>'),
    book: I('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'),
    term: I('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9l3 3-3 3M12.5 15H17"/>'),
    shield: I('<path d="M12 3l8 3v6c0 4.6-3.4 8.3-8 9-4.6-.7-8-4.4-8-9V6z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>'),
    search: I('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
    flag: I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    chat: I('<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>'),
    db: I('<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>'),
    box: I('<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>'),
    branch: I('<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 7.2v9.6M18 11.2c0 3.5-4 3.8-10.5 6"/>'),
    file: I('<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>'),
    plug: I('<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>'),
    list: I('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
    chev: I('<path d="M9 6l6 6-6 6"/>'),
    arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    hash: I('<path d="M5 9h14M5 15h14M10 3L8 21M16 3l-2 18"/>'),
    x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  });
  const nav = [
    ["features", "Features", "features.html", "spark"],
    ["docs", "Docs", "docs/index.html", "book"],
    ["claude", "Crux for Claude", "docs/claude.html", "term"],
    ["security", "Security", "docs/security.html", "shield"],
  ];
  const navActive = (k) => PAGE === k || (k === "docs" && PAGE.startsWith("docs") && PAGE !== "docs-claude" && PAGE !== "docs-security") || (k === "claude" && PAGE === "docs-claude") || (k === "security" && PAGE === "docs-security");
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="${R("index.html")}"><span class="brand-mark"><img src="${R("assets/crux-logo.svg")}" alt=""></span><span class="brand-name">Crux</span><span class="brand-ver" data-version>v0.21.0</span></a>
    <nav class="nav" id="nav" aria-label="Main">${nav.map(([k, t, h, ic]) => `<a href="${R(h)}" class="${navActive(k) ? "active" : ""}">${icon[ic]}<span>${t}</span></a>`).join("")}
      <a class="nav-dl-mobile" href="${R("download.html")}">${icon.dl}<span>Download</span></a></nav>
    <div class="header-actions">
      <button class="search-btn" id="search-btn" type="button" aria-label="Search the docs">${icon.search}<span>Search docs</span><kbd>${isMac ? "⌘" : "Ctrl"} K</kbd></button>
      <a class="icon-btn" href="https://github.com/ZEUSXXIV/crux-downloads" title="Crux on GitHub" aria-label="GitHub">${icon.gh}</a>
      <button class="icon-btn" id="theme-btn" title="Light or dark" aria-label="Switch theme"></button>
      <a class="btn btn-primary btn-sm header-dl ${PAGE === "download" ? "on" : ""}" href="${R("download.html")}">${icon.dl} Download</a>
      <button class="icon-btn menu-btn" id="menu-btn" aria-label="Menu" aria-expanded="false">${icon.menu}</button>
    </div></div>`;
  document.body.prepend(header);
  paintThemeBtn();
  document.getElementById("theme-btn").onclick = () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  document.getElementById("menu-btn").onclick = (e) => {
    const open = document.getElementById("nav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  };
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Docs pages, in order
  const DOCS = [
    ["Get started", "flag", [["index", "Overview"], ["install", "Install"], ["first-30-minutes", "Your first 30 minutes", "new"], ["quickstart", "Quick start"], ["teams", "Crux for a team", "new"], ["serial-key", "Serial key", "new"], ["releases", "What's new"]]],
    ["Ask and explore", "chat", [["chat", "Chat and answers"], ["reports", "Reports"], ["impact", "Impact and diagrams"], ["compare", "Compare two points"], ["desktop", "The desktop app"]]],
    ["Running database", "db", [["connect", "Connect and drift"], ["usage", "Usage and growth"]]],
    ["Sandbox", "box", [["sandbox", "The sandbox"], ["sample-data", "Sample data", "preview"], ["rehearse", "Rehearse and simulate", "preview"], ["playground", "Query playground", "preview"]]],
    ["Change safely", "branch", [["pull-requests", "Check a pull request"], ["release-check", "Check a release", "preview"], ["ci", "CI and the GitHub Action"], ["designer", "Schema designer", "preview"], ["plan-mode", "Plan mode and checked fixes"], ["start-migrations", "Start from a database"], ["new-database", "Design a new database", "preview"]]],
    ["Document and score", "file", [["describe", "Document the database"], ["readiness", "SQL Readiness"]]],
    ["AI and tools", "plug", [["claude", "Crux for Claude", "new"], ["mcp", "MCP for AI tools"], ["ssms", "SSMS 22"], ["editors", "Editors", "preview"]]],
    ["Reference", "list", [["postgres", "PostgreSQL"], ["flyway", "Flyway and layouts"], ["ef-core", "EF Core"], ["azure-devops", "Azure DevOps", "preview"], ["cli", "Command line"], ["security", "Security and privacy"], ["limits", "Limits and troubleshooting"]]],
  ];
  window.CRUX.DOCS = DOCS.map(([g, , items]) => [g, items]);
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const doc = document.querySelector(".doc");
  if (doc) {
    const me = PAGE.replace(/^docs-/, "");
    const flat = DOCS.flatMap(([, , items]) => items);
    const folded = new Set(JSON.parse(localStorage.getItem("crux-docs-folded") || "[]"));
    const side = document.createElement("aside");
    side.className = "sidebar"; side.id = "sidebar"; side.setAttribute("aria-label", "Docs pages");
    side.innerHTML = `<div class="side-top"><label class="side-filter">${icon.search}<input class="search" type="search" placeholder="Filter pages" aria-label="Filter pages"><kbd>/</kbd></label></div>
      <nav class="side-groups">${DOCS.map(([g, ic, items]) => {
        const here = items.some(([k]) => k === me);
        const shut = folded.has(g) && !here;
        return `<div class="group${here ? " here" : ""}${shut ? " shut" : ""}" data-group="${esc(g)}">
          <button class="group-title" type="button" aria-expanded="${!shut}"><span class="g-ic">${icon[ic]}</span><span class="g-name">${g}</span><span class="g-count">${items.length}</span><span class="g-chev">${icon.chev}</span></button>
          <div class="group-items">${items.map(([k, t, tag]) => `<a href="${k}.html" class="${k === me ? "active" : ""}"${k === me ? ' aria-current="page"' : ""}><span>${t}</span>${tag ? `<span class="tag ${tag}">${tag}</span>` : ""}</a>`).join("")}</div></div>`;
      }).join("")}</nav>
      <div class="side-card"><span class="sc-title">Crux <span data-version>v0.21.0</span></span><span class="sc-text">Free until April 2027, then with a serial key. Windows app; the command line runs on Linux and macOS.</span><a class="btn btn-primary btn-sm" href="../download.html">${icon.dl} Download</a></div>`;
    doc.parentElement.prepend(side);
    side.querySelectorAll(".group-title").forEach((b) => b.addEventListener("click", () => {
      const g = b.parentElement, shut = g.classList.toggle("shut");
      b.setAttribute("aria-expanded", !shut);
      shut ? folded.add(g.dataset.group) : folded.delete(g.dataset.group);
      localStorage.setItem("crux-docs-folded", JSON.stringify([...folded]));
    }));
    const filter = side.querySelector(".search");
    filter.addEventListener("input", () => {
      const q = filter.value.trim().toLowerCase();
      side.classList.toggle("filtering", !!q);
      side.querySelectorAll(".group").forEach((g) => {
        let any = false;
        g.querySelectorAll("a").forEach((a) => { const show = !q || a.textContent.toLowerCase().includes(q) || g.dataset.group.toLowerCase().includes(q); a.style.display = show ? "" : "none"; any ||= show; });
        g.style.display = any ? "" : "none";
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); filter.focus(); }
    });
    // the current page in view
    const cur = side.querySelector("a.active");
    if (cur) setTimeout(() => { const r = cur.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.bottom > sr.bottom - 120) side.scrollTop += r.top - sr.top - 140; }, 0);
    // mobile drawer
    const scrim = document.createElement("div"); scrim.className = "side-scrim"; document.body.append(scrim);
    const mb = document.createElement("button");
    mb.className = "docs-menu"; mb.type = "button";
    const here = DOCS.find(([, , items]) => items.some(([k]) => k === me));
    mb.innerHTML = `${icon.menu}<span>${here ? here[0] : "Docs"}</span><span class="dm-sep">/</span><b>${(flat.find(([k]) => k === me) || ["", "All pages"])[1]}</b>`;
    const setDrawer = (open) => { side.classList.toggle("open", open); scrim.classList.toggle("open", open); };
    mb.onclick = () => setDrawer(true);
    scrim.onclick = () => setDrawer(false);
    doc.prepend(mb);
    // pager
    const i = flat.findIndex(([k]) => k === me);
    if (i >= 0) {
      const p = flat[i - 1], n = flat[i + 1];
      const pager = document.createElement("nav"); pager.className = "pager";
      pager.innerHTML = (p ? `<a href="${p[0]}.html"><small>Previous</small>${p[1]}</a>` : "") + (n ? `<a class="next" href="${n[0]}.html"><small>Next</small>${n[1]}</a>` : "");
      doc.append(pager);
    }
    // On this page
    const hs = doc.querySelectorAll(doc.dataset.toc || "h2, h3");
    if (hs.length > 2) {
      const toc = document.createElement("aside"); toc.className = "toc";
      toc.innerHTML = `<span class="side-label">${icon.list} On this page</span><div class="toc-links"></div>
        <div class="toc-foot"><a href="#" class="toc-top">Back to top</a><a href="https://github.com/ZEUSXXIV/crux-downloads/issues">Report a problem with this page</a></div>`;
      const box = toc.querySelector(".toc-links");
      hs.forEach((h) => {
        if (!h.id) h.id = slug(h.textContent);
        const a = document.createElement("a"); a.href = "#" + h.id; a.textContent = h.childNodes[0] ? [...h.childNodes].filter((n) => !(n.classList && n.classList.contains("pill"))).map((n) => n.textContent).join("").trim() : h.textContent; if (h.tagName === "H3") a.className = "h3";
        box.append(a);
      });
      toc.querySelector(".toc-top").onclick = (e) => { e.preventDefault(); window.scrollTo({ top: 0 }); };
      doc.parentElement.append(toc);
      const links = [...box.querySelectorAll("a")];
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id)); }
      }), { rootMargin: "-80px 0px -70% 0px" });
      hs.forEach((h) => io.observe(h));
    }
  }

  // What's new: releases newer than the ones tools/release_notes.py wrote into the page, from GitHub's public API.
  // renderNotes() turns release notes into HTML the same way as render() in tools/release_notes.py: keep them in step.
  if (PAGE === "docs-releases") {
    const REPO = "ZEUSXXIV/crux-downloads";
    const anchor = (tag) => tag.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const escT = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
    const DROP_SECTIONS = ["installing", "downloads"], UNWRAP = ["what's new"];
    const DROP_SENTENCE = /\s*If you have (?:[^.]|\.\d)*?installs this one\./g;
    const DROP_PARAGRAPH = /^(`CruxSetup-|Built from commit|The app is not signed yet|Download \*\*CruxSetup\.exe\*\*)/;
    const TAG_LINK = new RegExp("^https://github\\.com/" + REPO.replace(/[.\/]/g, "\\$&") + "/releases/tag/(v[\\w.\\-]+)$");
    const inline = (text) => {
      const codes = [];
      text = text.replace(/`([^`]+)`/g, (m, c) => { codes.push("<code>" + escT(c) + "</code>"); return "\0" + (codes.length - 1) + "\0"; });
      text = escT(text);
      text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
        url = url.replace(/&amp;/g, "&");
        const t = url.match(TAG_LINK);
        if (t) url = "#" + anchor(t[1]);
        else if (!/^(https?:\/\/|#)/.test(url)) return label;
        return `<a href="${esc(url)}">${label}</a>`;
      });
      text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      return text.replace(/\0(\d+)\0/g, (m, k) => codes[+k]);
    };
    const blocks = (lines) => {
      const out = []; let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) i++;
        else if (line.startsWith("```")) {
          let j = i + 1; while (j < lines.length && !lines[j].startsWith("```")) j++;
          out.push(["pre", lines.slice(i + 1, j).join("\n")]); i = j + 1;
        } else if (/^#{1,6} /.test(line)) {
          const level = line.match(/^#+/)[0].length; out.push(["h", level, line.slice(level).trim()]); i++;
        } else if (/^[-*] /.test(line)) {
          const items = [];
          while (i < lines.length && /^[-*] /.test(lines[i])) {
            const item = [lines[i].slice(2)]; i++;
            while (i < lines.length) {
              if (lines[i].startsWith("  ")) item.push(lines[i].slice(2));
              else if (!lines[i].trim() && i + 1 < lines.length && lines[i + 1].startsWith("  ")) item.push("");
              else break;
              i++;
            }
            items.push(blocks(item));
          }
          out.push(["ul", items]);
        } else {
          const para = [];
          while (i < lines.length && lines[i].trim() && !/^(#{1,6} |[-*] |```)/.test(lines[i])) para.push(lines[i++].trim());
          out.push(["p", para.join(" ")]);
        }
      }
      return out;
    };
    const tidy = (bs) => {
      const out = []; let skipping = null;
      for (const b of bs) {
        if (b[0] === "h") {
          if (skipping !== null && b[1] > skipping) continue;
          skipping = null;
          const name = b[2].trim().toLowerCase();
          if (DROP_SECTIONS.includes(name)) { skipping = b[1]; continue; }
          if (UNWRAP.includes(name)) continue;
          out.push(b);
        } else if (skipping !== null) continue;
        else if (b[0] === "p") {
          const text = b[1].replace(DROP_SENTENCE, "").trim();
          if (text && !DROP_PARAGRAPH.test(text)) out.push(["p", text]);
        } else out.push(b);
      }
      return out;
    };
    const htmlOf = (bs, prefix, tight) => bs.map((b, k) => {
      if (b[0] === "h") { const l = b[1] <= 3 ? 3 : 4; return `<h${l} id="${prefix}-${slug(b[2])}">${inline(b[2])}</h${l}>`; }
      if (b[0] === "p") return tight && k === 0 ? inline(b[1]) : `<p>${inline(b[1])}</p>`;
      if (b[0] === "pre") return `<pre><code>${escT(b[1])}</code></pre>`;
      return "<ul>" + b[1].map((item) => "<li>" + htmlOf(item, prefix, true) + "</li>").join("") + "</ul>";
    }).join("\n");
    const renderNotes = (r, latest) => {
      const a = anchor(r.tag_name), v = r.tag_name.replace(/^v/, "");
      let bs = tidy(blocks((r.body || "").replace(/\r/g, "").split("\n"))), lede = "";
      if (bs.length && bs[0][0] === "p") { lede = `<p class="rel-lede">${inline(bs[0][1])}</p>`; bs = bs.slice(1); }
      const d = new Date(r.published_at), day = r.published_at.slice(0, 10);
      const pill = r.tag_name === latest ? '<span class="pill new">Latest</span>' : r.prerelease ? '<span class="pill preview">Preview</span>' : "";
      const sec = document.createElement("section");
      sec.className = "release"; sec.dataset.tag = r.tag_name; sec.dataset.published = r.published_at;
      sec.innerHTML = `<h2 id="${a}">${esc(v)}${pill}<span class="pill rel-date"><time datetime="${day}">${d.getUTCDate()} ${d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" })} ${d.getUTCFullYear()}</time></span></h2>
${lede}${htmlOf(bs, a)}
<p class="rel-gh"><a href="https://github.com/${REPO}/releases/tag/${encodeURIComponent(r.tag_name)}">${esc(v)} on GitHub, with its downloads</a></p>`;
      return sec;
    };
    const have = [...doc.querySelectorAll(".release")];
    const newest = have.reduce((m, s) => (s.dataset.published > m ? s.dataset.published : m), "");
    fetch(`https://api.github.com/repos/${REPO}/releases?per_page=20`).then((r) => (r.ok ? r.json() : [])).then((list) => {
      const fresh = list.filter((r) => !r.draft && r.published_at && r.published_at > newest && !have.some((s) => s.dataset.tag === r.tag_name))
        .sort((x, y) => (x.published_at < y.published_at ? 1 : -1));
      if (!fresh.length) return;
      const full = fresh.filter((r) => !r.prerelease);
      const latest = full.length ? full[0].tag_name : null;
      if (latest) have.forEach((s) => s.querySelectorAll("h2 .pill.new").forEach((p) => p.remove()));
      const secs = fresh.map((r) => renderNotes(r, latest));
      const first = have[0];
      secs.forEach((s) => (first ? first.before(s) : doc.append(s)));
      const box = document.querySelector(".toc-links");
      if (box) [...secs].reverse().forEach((s) => {
        const h = s.querySelector("h2"), l = document.createElement("a");
        l.href = "#" + h.id; l.textContent = s.dataset.tag.replace(/^v/, ""); box.prepend(l);
      });
    }).catch(() => {});
  }

  // Search: every page, and every section of the docs, fetched the first time the box opens.
  const DOCROOT = ROOT === "." ? "docs/" : ROOT === ".." ? "" : ROOT + "/docs/";
  const TOP = [["Home", "index.html", "Know why your database is the way it is"], ["Features", "features.html", "Every feature, in one place"], ["Download", "download.html", "Windows installer, Linux and macOS"]];
  const entries = [
    ...TOP.map(([t, h, d]) => ({ title: t, sub: d, href: R(h), kind: "page", group: "Crux" })),
    ...DOCS.flatMap(([g, , items]) => items.map(([k, t]) => ({ title: t, sub: g, href: DOCROOT + k + ".html", kind: "page", group: g, key: k }))),
  ];
  let indexed = null;
  function buildIndex() {
    if (indexed) return indexed;
    indexed = Promise.all(entries.filter((e) => e.key).map((e) => fetch(e.href).then((r) => r.text()).then((html) => {
      const d = new DOMParser().parseFromString(html, "text/html");
      const intro = d.querySelector(".intro"); if (intro) e.text = intro.textContent.trim();
      d.querySelectorAll(".doc h2, .doc h3").forEach((h) => {
        const t = [...h.childNodes].filter((n) => !(n.classList && n.classList.contains("pill"))).map((n) => n.textContent).join("").trim();
        const next = h.nextElementSibling;
        entries.push({ title: t, sub: e.title, href: e.href + "#" + (h.id || slug(h.textContent)), kind: "section", group: e.group, text: next ? next.textContent.trim().slice(0, 160) : "" });
      });
    }).catch(() => {}))).then(() => entries);
    return indexed;
  }
  const pal = document.createElement("div");
  pal.className = "cmdk"; pal.setAttribute("role", "dialog"); pal.setAttribute("aria-label", "Search");
  pal.innerHTML = `<div class="cmdk-box"><label class="cmdk-in">${icon.search}<input type="text" placeholder="Search pages and sections…" aria-label="Search" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></label>
    <div class="cmdk-list" role="listbox"></div><div class="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span><span class="cmdk-count"></span></div></div>`;
  document.body.append(pal);
  const pin = pal.querySelector("input"), plist = pal.querySelector(".cmdk-list");
  let results = [], sel = 0;
  function score(e, words) {
    const t = e.title.toLowerCase(), all = (e.title + " " + e.sub + " " + (e.text || "")).toLowerCase();
    let s = 0;
    for (const w of words) {
      if (!all.includes(w)) return -1;
      s += t.startsWith(w) ? 6 : t.includes(w) ? 4 : (e.sub.toLowerCase().includes(w) ? 2 : 1);
    }
    return s + (e.kind === "page" ? 2 : 0);
  }
  function mark(t, words) {
    let h = esc(t);
    for (const w of words) if (w) h = h.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
    return h;
  }
  function draw() {
    const q = pin.value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
    results = !words.length ? entries.filter((e) => e.kind === "page").slice(0, 14)
      : entries.map((e) => [score(e, words), e]).filter(([s]) => s >= 0).sort((a, b) => b[0] - a[0]).slice(0, 30).map(([, e]) => e);
    sel = Math.min(sel, Math.max(0, results.length - 1));
    plist.innerHTML = results.length ? results.map((e, k) => `<a href="${e.href}" class="cmdk-item${k === sel ? " sel" : ""}" role="option" data-k="${k}">
      <span class="ci-ic">${e.kind === "page" ? icon.file : icon.hash}</span>
      <span class="ci-main"><span class="ci-title">${mark(e.title, words)}</span><span class="ci-sub">${esc(e.sub)}${e.text && words.length ? " · " + mark(e.text.slice(0, 90), words) : ""}</span></span>
      <span class="ci-go">${icon.arrow}</span></a>`).join("") : `<div class="cmdk-empty">Nothing matches “${esc(pin.value)}”.</div>`;
    pal.querySelector(".cmdk-count").textContent = words.length ? `${results.length} result${results.length === 1 ? "" : "s"}` : "";
  }
  function openSearch() {
    pal.classList.add("open"); document.body.classList.add("no-scroll");
    pin.value = ""; sel = 0; draw(); setTimeout(() => pin.focus(), 10);
    buildIndex().then(() => { if (pal.classList.contains("open")) draw(); });
  }
  function closeSearch() { pal.classList.remove("open"); document.body.classList.remove("no-scroll"); }
  document.getElementById("search-btn").onclick = openSearch;
  pal.addEventListener("click", (e) => { if (e.target === pal) closeSearch(); });
  pin.addEventListener("input", () => { sel = 0; draw(); });
  plist.addEventListener("mousemove", (e) => { const a = e.target.closest(".cmdk-item"); if (a && +a.dataset.k !== sel) { sel = +a.dataset.k; plist.querySelectorAll(".cmdk-item").forEach((x, k) => x.classList.toggle("sel", k === sel)); } });
  plist.addEventListener("click", () => closeSearch());
  pin.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + results.length) % Math.max(1, results.length);
      plist.querySelectorAll(".cmdk-item").forEach((x, k) => x.classList.toggle("sel", k === sel));
      const s = plist.querySelector(".sel"); if (s) s.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && results[sel]) { e.preventDefault(); closeSearch(); location.href = results[sel].href; }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("open") ? closeSearch() : openSearch(); }
    else if (e.key === "Escape" && pal.classList.contains("open")) closeSearch();
  });

  // Footer
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="wrap"><div class="footer-grid">
    <div><a class="brand" href="${R("index.html")}"><img src="${R("assets/crux-logo.svg")}" alt=""> Crux</a>
      <p style="margin-top:12px;max-width:300px">Know why your database is the way it is, and what a change will do, before you make it. Runs on your computer. Reads metadata, never rows.</p></div>
    <div><h4>Product</h4><a href="${R("features.html")}">Features</a><a href="${R("download.html")}">Download</a><a href="${R("docs/releases.html")}">What's new</a><a href="${R("docs/claude.html")}">Crux for Claude</a><a href="${R("docs/ci.html")}">GitHub Action</a></div>
    <div><h4>Docs</h4><a href="${R("docs/quickstart.html")}">Quick start</a><a href="${R("docs/reports.html")}">Reports</a><a href="${R("docs/sandbox.html")}">Sandbox</a><a href="${R("docs/cli.html")}">Command line</a></div>
    <div><h4>Trust</h4><a href="${R("docs/security.html")}">Security and privacy</a><a href="${R("docs/limits.html")}">Limits</a></div>
    <div><h4>GitHub</h4><a href="https://github.com/ZEUSXXIV/crux-downloads/releases">Releases</a><a href="https://github.com/ZEUSXXIV/crux-action">crux-action</a><a href="https://github.com/ZEUSXXIV/crux-downloads/issues">Report a problem</a></div>
  </div><div class="footer-base"><span>© 2026 ZEUSXXIV · Crux</span><span>Made for people who own a database's migrations.</span></div></div>`;
  document.body.append(footer);

  // Tabs: <div class="tabs" data-tabs="x"><button class="tab" data-tab="a">…</button></div> + <div class="tab-panel" data-panel="a" data-group="x">
  document.querySelectorAll("[data-tabs]").forEach((bar) => {
    const group = bar.dataset.tabs;
    const tabs = bar.querySelectorAll(".tab");
    bar.setAttribute("role", "tablist");
    function show(id, push) {
      tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === id));
      document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach((p) => p.classList.toggle("active", p.dataset.panel === id));
      if (push && bar.dataset.hash !== undefined) history.replaceState(null, "", "#" + id);
    }
    tabs.forEach((t) => { t.setAttribute("role", "tab"); t.onclick = () => show(t.dataset.tab, true); });
    const fromHash = location.hash.slice(1);
    const start = bar.dataset.hash !== undefined && [...tabs].some((t) => t.dataset.tab === fromHash) ? fromHash : tabs[0].dataset.tab;
    show(start, false);
    if (start === fromHash) setTimeout(() => bar.scrollIntoView({ block: "start" }), 50);
  });

  // Copy buttons on code blocks
  document.querySelectorAll("pre").forEach((pre) => {
    if (pre.dataset.nocopy !== undefined) return;
    const b = document.createElement("button"); b.className = "copy"; b.textContent = "Copy";
    b.onclick = () => {
      const t = [...pre.childNodes].filter((n) => n !== b).map((n) => n.textContent).join("");
      navigator.clipboard.writeText(t.trim()).then(() => { b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy"), 1400); });
    };
    pre.append(b);
  });

  // Lightbox for screenshots
  const lb = document.createElement("div"); lb.className = "lightbox"; lb.innerHTML = '<div class="lb-inner"><img alt=""></div>';
  document.body.append(lb);
  lb.onclick = () => lb.classList.remove("open");
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });
  document.querySelectorAll(".shot img").forEach((img) => {
    img.parentElement.addEventListener("click", () => { lb.querySelector("img").src = img.src; lb.querySelector("img").alt = img.alt; lb.classList.add("open"); });
  });

  // Highlight videos. <figure class="vid" data-video="…/assets/video/impact" data-len="0:22" [data-autoplay]>
  // plays impact.mp4 muted and looping while on screen; a click starts it again from the beginning, with sound,
  // controls and the narration as captions (impact.vtt). A <button data-at="28"> in the figure starts it at that second.
  const vids = [...document.querySelectorAll("figure.vid[data-video]")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  vids.forEach((fig) => {
    const base = fig.dataset.video, auto = fig.hasAttribute("data-autoplay") && !still;
    const frame = document.createElement("div"); frame.className = "vid-frame";
    const v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.poster = base + ".jpg";
    v.setAttribute("aria-label", (fig.dataset.title || "Crux") + " video");
    if (auto) v.src = base + ".mp4";
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "vid-play";
    btn.innerHTML = PLAY + "<span>Play with sound</span>" + (fig.dataset.len ? '<span class="len">' + fig.dataset.len + "</span>" : "");
    frame.append(v, btn); fig.prepend(frame);
    const start = (at) => {
      vids.forEach((o) => { if (o !== fig && o.classList.contains("playing")) o.querySelector("video").pause(); });
      const words = document.createElement("track"); words.kind = "captions"; words.srclang = "en"; words.label = "English"; words.src = base + ".vtt";
      v.append(words);
      if (!v.src) v.src = base + ".mp4";
      v.loop = false; v.muted = false; v.controls = true; v.currentTime = at;
      fig.classList.add("playing"); v.play().catch(() => {});
    };
    // The whole picture starts it, not only the button (whose own clicks arrive here too).
    frame.addEventListener("click", (e) => {
      if (fig.classList.contains("playing")) return;
      e.preventDefault(); start(0);
    });
    const marks = [...fig.querySelectorAll("[data-at]")];
    marks.forEach((b) => b.addEventListener("click", () => {
      if (fig.classList.contains("playing")) { v.currentTime = +b.dataset.at; v.play().catch(() => {}); } else start(+b.dataset.at);
      frame.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
    }));
    if (marks.length) v.addEventListener("timeupdate", () => {
      const now = marks.filter((b) => +b.dataset.at <= v.currentTime + 0.05).pop();
      marks.forEach((b) => { if (b === now) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    });
    if (auto) {
      new IntersectionObserver((es) => es.forEach((e) => {
        if (fig.classList.contains("playing")) return;
        if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
      }), { threshold: 0.4 }).observe(frame);
    }
  });

  // Reveal on scroll
  const pending = new Set(document.querySelectorAll(".reveal"));
  function revealVisible() {
    const h = window.innerHeight;
    pending.forEach((el) => { if (el.getBoundingClientRect().top < h * 0.95) { el.classList.add("in"); pending.delete(el); } });
    if (!pending.size) window.removeEventListener("scroll", revealVisible);
  }
  window.addEventListener("scroll", revealVisible, { passive: true });
  revealVisible();
  setTimeout(() => pending.forEach((el) => el.classList.add("in")), 2500);

  // Latest version badge (public API, no identifiers sent)
  const vEls = document.querySelectorAll("[data-version]");
  if (vEls.length) {
    fetch("https://api.github.com/repos/ZEUSXXIV/crux-downloads/releases/latest").then((r) => r.ok ? r.json() : null).then((j) => {
      if (j && j.tag_name) vEls.forEach((el) => (el.textContent = j.tag_name));
    }).catch(() => {});
  }
})();
