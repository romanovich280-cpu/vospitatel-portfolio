/**
 * Логика интерактивного Интернет-портфолио воспитателя.
 * Работает без сборщиков, ES-модулей и внешних CDN (совместимо с file://).
 */
(function () {
  "use strict";

  const content = window.PORTFOLIO_CONTENT;
  if (!content) {
    console.error("PORTFOLIO_CONTENT не найден. Проверьте подключение content.js.");
    return;
  }

  // === Встроенные SVG-иконки (0 внешних запросов) ===
  const ICONS = {
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c2-9 7-14 14-15-1 7-6 12-14 15z"/><path d="M5 19c4-4 7-7 11-10"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5V5.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-9-8.8C1.6 8 3.6 4.5 7.2 4.5c2 0 3.7 1.1 4.8 2.8 1.1-1.7 2.8-2.8 4.8-2.8 3.6 0 5.6 3.5 4.2 6.7-2 4.4-9 8.8-9 8.8z"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 3a9 9 0 1 0 0 18 2.5 2.5 0 0 0 1.8-4.2 1.8 1.8 0 0 1 1.3-3H17a4 4 0 0 0 4-4c0-3.9-4-6.8-9-6.8z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1.2a3 3 0 0 0-2.2-2.9"/><path d="M15.5 4.8a3.2 3.2 0 0 1 0 6.2"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.5"/><path d="M8.8 13.8L7.5 21l4.5-2.4L16.5 21l-1.3-7.2"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 14a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a14 14 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C10.5 21 3 13.5 3 6a2 2 0 0 1 2-2z"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M10 14 20 4"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-6 6-2-2-5 5"/></svg>'
  };

  function iconMarkup(name) {
    return ICONS[name] || ICONS.leaf;
  }

  function createIconSpan(name, extraClass) {
    const span = document.createElement("span");
    span.className = extraClass ? "icon " + extraClass : "icon";
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = iconMarkup(name);
    return span;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node && value !== undefined && value !== null) {
      node.textContent = String(value);
    }
  }

  function safeUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^(https?:|mailto:|tel:|assets\/|\.\/)/i.test(trimmed)) return trimmed;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return trimmed;
    return "";
  }

  function initialsFromName(fullName) {
    const parts = String(fullName || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return "ВП";
  }

  function populateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach(function (node) {
      const name = node.getAttribute("data-icon");
      node.innerHTML = iconMarkup(name);
    });
  }

  function renderDiplomaPlaceholder(label, sublabel) {
    const mock = el("div", "diploma-mock");
    const inner = el("div", "diploma-inner");
    const seal = el("div", "diploma-seal");
    seal.appendChild(createIconSpan("award"));
    inner.appendChild(seal);
    inner.appendChild(el("strong", "", label || "Документ"));
    inner.appendChild(el("span", "", sublabel || "Место для скана грамоты"));
    mock.appendChild(inner);
    return mock;
  }

  function renderPhotoPlaceholder(hint) {
    const wrap = el("div", "photo-placeholder");
    wrap.appendChild(createIconSpan("image"));
    wrap.appendChild(el("span", "", hint || "Добавьте фото в assets/photos/"));
    return wrap;
  }

  function renderImageOrFallback(src, alt, fallbackFactory) {
    const url = safeUrl(src);
    if (!url) return fallbackFactory();
    const img = document.createElement("img");
    img.src = url;
    img.alt = alt || "";
    img.loading = "lazy";
    img.addEventListener("error", function () {
      if (img.parentNode) {
        img.replaceWith(fallbackFactory());
      }
    });
    return img;
  }

  // === Метаданные и шапка ===
  function renderMeta() {
    const meta = content.meta || {};
    const edu = content.educator || {};
    if (meta.pageTitle) document.title = meta.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && meta.pageDescription) descMeta.setAttribute("content", meta.pageDescription);

    setText("brand-name", edu.shortName || edu.fullName || "Портфолио воспитателя");
    setText("brand-sub", edu.kindergarten || "Конкурс «Воспитатель года»");
    setText("footer-name", edu.fullName || "Интернет-портфолио воспитателя");
    setText("footer-privacy", meta.privacyNotice || "");
    setText("footer-year", new Date().getFullYear());
  }

  // === 1. Первый экран (Визитка) ===
  function renderHero() {
    const meta = content.meta || {};
    const edu = content.educator || {};

    setText("hero-badge", meta.contestBadge || "Конкурс «Воспитатель года»");
    setText("hero-title", edu.fullName || "Воспитатель детского сада");
    const roleParts = [edu.role, edu.category].filter(Boolean);
    setText("hero-role", roleParts.join(" • "));
    const placeParts = [edu.kindergarten, edu.city, edu.ageGroup].filter(Boolean);
    setText("hero-place", placeParts.join(" • "));
    setText("hero-credo", edu.credo || "");

    const portraitBox = document.getElementById("hero-portrait");
    if (portraitBox) {
      portraitBox.textContent = "";
      const p = edu.portrait || {};
      const makePortraitFallback = function () {
        const box = el("div", "portrait-placeholder");
        box.appendChild(el("div", "portrait-monogram", initialsFromName(edu.fullName)));
        box.appendChild(el("strong", "", edu.shortName || edu.fullName || "Портрет воспитателя"));
        box.appendChild(el("span", "", p.placeholderHint || "Добавьте портрет в assets/photos/portrait.jpg"));
        return box;
      };
      portraitBox.appendChild(renderImageOrFallback(p.src, p.alt || edu.fullName, makePortraitFallback));
    }

    const note = document.getElementById("hero-portrait-note");
    if (note) {
      note.textContent = "";
      const badgeText = (edu.portrait && edu.portrait.badge) || edu.category;
      if (badgeText) {
        note.appendChild(createIconSpan("award"));
        note.appendChild(el("span", "", badgeText));
      } else {
        note.hidden = true;
      }
    }

    const statsEl = document.getElementById("hero-stats");
    if (statsEl) {
      statsEl.textContent = "";
      (edu.stats || []).forEach(function (stat) {
        const item = el("div", "stat-item");
        item.appendChild(el("span", "stat-value", stat.value));
        item.appendChild(el("span", "stat-label", stat.label));
        statsEl.appendChild(item);
      });
    }
  }

  // === Опциональная видеовизитка ===
  function renderVideo() {
    const v = content.videoGreeting;
    const section = document.getElementById("video");
    if (!section || !v || !v.enabled) return;

    const embed = safeUrl(v.embedUrl);
    const local = safeUrl(v.localVideoSrc);
    if (!embed && !local) return;

    section.hidden = false;
    setText("video-title", v.title || "Видеовизитка");
    setText("video-desc", v.description || "");

    const shell = document.getElementById("video-shell");
    if (!shell) return;
    shell.textContent = "";

    const aspect = el("div", "video-aspect");
    if (local) {
      const video = document.createElement("video");
      video.controls = true;
      video.preload = "metadata";
      video.src = local;
      aspect.appendChild(video);
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = embed;
      iframe.title = v.title || "Видеовизитка воспитателя";
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      iframe.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen");
      aspect.appendChild(iframe);
    }
    shell.appendChild(aspect);
    if (v.caption) {
      shell.appendChild(el("p", "video-caption", v.caption));
    }
  }

  // === 2. Обо мне ===
  function renderAbout() {
    const about = content.about || {};
    setText("about-eyebrow", about.eyebrow);
    setText("about-title", about.heading);
    setText("about-lead", about.lead);

    const paragraphs = document.getElementById("about-paragraphs");
    if (paragraphs) {
      paragraphs.textContent = "";
      (about.paragraphs || []).forEach(function (p) {
        paragraphs.appendChild(el("p", "", p));
      });
    }

    const principles = document.getElementById("about-principles");
    if (principles) {
      principles.textContent = "";
      (about.principles || []).forEach(function (item) {
        const card = el("div", "principle-card");
        card.appendChild(el("h3", "", item.title));
        card.appendChild(el("p", "", item.text));
        principles.appendChild(card);
      });
    }

    const dossier = document.getElementById("about-dossier");
    if (dossier && about.dossier) {
      dossier.textContent = "";
      const rows = [
        ["Образование", about.dossier.education],
        ["Квалификационная категория", about.dossier.category],
        ["Педагогический стаж", about.dossier.experience],
        ["Направление работы", about.dossier.specialization]
      ];
      rows.forEach(function (pair) {
        if (!pair[1]) return;
        const wrap = el("div");
        wrap.appendChild(el("dt", "", pair[0]));
        wrap.appendChild(el("dd", "", pair[1]));
        dossier.appendChild(wrap);
      });
    }

    const timeline = document.getElementById("about-timeline");
    if (timeline) {
      timeline.textContent = "";
      (about.coursesTimeline || []).forEach(function (course) {
        const li = el("li");
        li.appendChild(el("span", "timeline-year", course.year));
        li.appendChild(el("span", "timeline-title", course.title));
        const metaText = [course.institution, course.hours].filter(Boolean).join(" • ");
        if (metaText) li.appendChild(el("span", "timeline-meta", metaText));
        timeline.appendChild(li);
      });
    }
  }

  // === 3. Подход и РППС ===
  function renderApproach() {
    const app = content.approach || {};
    setText("approach-eyebrow", app.eyebrow);
    setText("approach-title", app.heading);
    setText("approach-subtitle", app.subtitle);

    const pillars = document.getElementById("approach-pillars");
    if (pillars) {
      pillars.textContent = "";
      (app.pillars || []).forEach(function (item) {
        const card = el("article", "pillar-card");
        const badge = el("div", "icon-badge");
        badge.appendChild(createIconSpan(item.icon || "sparkles"));
        card.appendChild(badge);
        card.appendChild(el("h3", "", item.title));
        card.appendChild(el("p", "", item.description));
        if (item.result) {
          card.appendChild(el("div", "pillar-result", item.result));
        }
        pillars.appendChild(card);
      });
    }

    const rpps = app.rpps || {};
    setText("rpps-eyebrow", rpps.eyebrow);
    setText("rpps-title", rpps.title);
    setText("rpps-desc", rpps.description);

    const zones = document.getElementById("rpps-zones");
    if (zones) {
      zones.textContent = "";
      (rpps.zones || []).forEach(function (z) {
        const card = el("div", "zone-card");
        card.appendChild(createIconSpan(z.icon || "leaf"));
        card.appendChild(el("h4", "", z.title));
        card.appendChild(el("p", "", z.text));
        zones.appendChild(card);
      });
    }
  }

  // === 4. Достижения и грамоты ===
  function renderAchievements() {
    const ach = content.achievements || {};
    setText("achievements-eyebrow", ach.eyebrow);
    setText("achievements-title", ach.heading);
    setText("achievements-subtitle", ach.subtitle);

    const tabsBar = document.getElementById("achievements-tabs");
    const panelsHost = document.getElementById("achievements-panels");
    if (!tabsBar || !panelsHost) return;

    tabsBar.textContent = "";
    panelsHost.textContent = "";

    const tabOrder = [
      { key: "teacher", label: (ach.tabLabels && ach.tabLabels.teacher) || "Награды воспитателя" },
      { key: "children", label: (ach.tabLabels && ach.tabLabels.children) || "Достижения воспитанников" },
      { key: "courses", label: (ach.tabLabels && ach.tabLabels.courses) || "Повышение квалификации" }
    ];

    const buttons = [];
    const panels = [];

    function activateTab(activeKey, moveFocus) {
      buttons.forEach(function (btn) {
        const selected = btn.getAttribute("data-tab-key") === activeKey;
        btn.setAttribute("aria-selected", selected ? "true" : "false");
        btn.setAttribute("tabindex", selected ? "0" : "-1");
        if (selected && moveFocus) btn.focus();
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-tab-panel") !== activeKey;
      });
    }

    tabOrder.forEach(function (tab, tabIndex) {
      const items = (ach.tabs && ach.tabs[tab.key]) || [];
      const btn = el("button", "tab-btn");
      btn.type = "button";
      btn.id = "tab-" + tab.key;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", tabIndex === 0 ? "true" : "false");
      btn.setAttribute("aria-controls", "panel-" + tab.key);
      btn.setAttribute("tabindex", tabIndex === 0 ? "0" : "-1");
      btn.setAttribute("data-tab-key", tab.key);
      btn.appendChild(el("span", "", tab.label));
      btn.appendChild(el("span", "tab-count", String(items.length)));

      btn.addEventListener("click", function () {
        activateTab(tab.key, false);
      });
      btn.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const nextIdx = (tabIndex + dir + tabOrder.length) % tabOrder.length;
        activateTab(tabOrder[nextIdx].key, true);
      });

      tabsBar.appendChild(btn);
      buttons.push(btn);

      const panel = el("div");
      panel.id = "panel-" + tab.key;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", btn.id);
      panel.setAttribute("data-tab-panel", tab.key);
      if (tabIndex !== 0) panel.hidden = true;

      panel.appendChild(el("h3", "tab-panel-print-heading", tab.label));

      const grid = el("div", "achievements-grid");
      const lightboxItems = items.map(function (it) {
        return {
          kind: "award",
          src: it.image,
          title: it.title,
          text: [it.level, it.year, it.issuer, it.note].filter(Boolean).join(" • "),
          label: tab.label
        };
      });

      items.forEach(function (it, idx) {
        const card = el("button", "award-card");
        card.type = "button";
        card.setAttribute("aria-label", "Открыть документ: " + it.title);

        const preview = el("div", "award-preview");
        preview.appendChild(
          renderImageOrFallback(it.image, it.title, function () {
            return renderDiplomaPlaceholder(it.level || tab.label, it.year || "");
          })
        );
        card.appendChild(preview);

        const body = el("div", "award-body");
        const meta = el("div", "award-meta");
        if (it.year) meta.appendChild(el("span", "pill-year", it.year));
        if (it.level) meta.appendChild(el("span", "pill-level", it.level));
        body.appendChild(meta);
        body.appendChild(el("h3", "", it.title));
        if (it.issuer) body.appendChild(el("p", "award-issuer", it.issuer));
        card.appendChild(body);

        card.addEventListener("click", function () {
          openLightbox(lightboxItems, idx, card);
        });

        grid.appendChild(card);
      });

      panel.appendChild(grid);
      panelsHost.appendChild(panel);
      panels.push(panel);
    });
  }

  // === 5. Методическая копилка ===
  function renderMethodology() {
    const meth = content.methodology || {};
    setText("methodology-eyebrow", meth.eyebrow);
    setText("methodology-title", meth.heading);
    setText("methodology-subtitle", meth.subtitle);

    const grid = document.getElementById("methodology-grid");
    if (!grid) return;
    grid.textContent = "";

    (meth.items || []).forEach(function (item) {
      const card = el("article", "method-card");

      const tags = el("div", "method-tags");
      if (item.type) tags.appendChild(el("span", "tag-type", item.type));
      if (item.ageGroup) tags.appendChild(el("span", "tag-age", item.ageGroup));
      card.appendChild(tags);

      card.appendChild(el("h3", "", item.title));
      card.appendChild(el("p", "", item.summary));

      const actions = el("div", "method-actions");
      const previewBtn = el("button", "btn btn-secondary btn-sm");
      previewBtn.type = "button";
      previewBtn.appendChild(createIconSpan("file"));
      previewBtn.appendChild(el("span", "", "Краткий конспект"));
      previewBtn.addEventListener("click", function () {
        openMethodModal(item, previewBtn);
      });
      actions.appendChild(previewBtn);

      const fileUrl = safeUrl(item.fileUrl);
      if (fileUrl) {
        const download = el("a", "btn btn-primary btn-sm");
        download.href = fileUrl;
        download.target = "_blank";
        download.rel = "noopener";
        download.appendChild(createIconSpan("external"));
        download.appendChild(el("span", "", "Открыть PDF"));
        actions.appendChild(download);
      }

      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  // === 6. Работа с родителями и отзывы ===
  function renderParents() {
    const pr = content.parents || {};
    setText("parents-eyebrow", pr.eyebrow);
    setText("parents-title", pr.heading);
    setText("parents-subtitle", pr.subtitle);

    const formats = document.getElementById("parents-formats");
    if (formats) {
      formats.textContent = "";
      (pr.formats || []).forEach(function (f) {
        const card = el("div", "format-card");
        const badge = el("div", "icon-badge icon-badge-sage");
        badge.appendChild(createIconSpan(f.icon || "heart"));
        card.appendChild(badge);
        card.appendChild(el("h3", "", f.title));
        card.appendChild(el("p", "", f.text));
        formats.appendChild(card);
      });
    }

    const reviews = document.getElementById("parents-reviews");
    if (reviews) {
      reviews.textContent = "";
      (pr.reviews || []).forEach(function (r) {
        const fig = el("figure", "review-card");
        fig.appendChild(el("blockquote", "", r.quote));
        const cap = el("figcaption");
        const author = el("div", "review-author");
        author.appendChild(el("strong", "", r.author));
        if (r.role) author.appendChild(el("span", "", r.role));
        cap.appendChild(author);
        if (r.year) cap.appendChild(el("span", "review-year", r.year));
        fig.appendChild(cap);
        reviews.appendChild(fig);
      });
    }
  }

  // === 7. Фотогалерея ===
  function renderGallery() {
    const gal = content.gallery || {};
    setText("gallery-eyebrow", gal.eyebrow);
    setText("gallery-title", gal.heading);
    setText("gallery-subtitle", gal.subtitle);
    setText("gallery-privacy", gal.privacyNote);

    const filtersEl = document.getElementById("gallery-filters");
    const gridEl = document.getElementById("gallery-grid");
    if (!filtersEl || !gridEl) return;

    const categories = gal.categories || ["Все"];
    const allItems = gal.items || [];
    let currentCategory = categories[0] || "Все";

    function paintItems() {
      gridEl.textContent = "";
      const visible =
        currentCategory === "Все"
          ? allItems
          : allItems.filter(function (item) {
              return item.category === currentCategory;
            });

      const lightboxItems = visible.map(function (it) {
        return {
          kind: "photo",
          src: it.src,
          title: it.title,
          text: [it.category, it.caption].filter(Boolean).join(" • "),
          label: it.caption
        };
      });

      visible.forEach(function (item, idx) {
        const btn = el("button", "gallery-item");
        btn.type = "button";
        btn.setAttribute("aria-label", "Увеличить: " + item.title);

        const thumb = el("div", "gallery-thumb");
        thumb.appendChild(
          renderImageOrFallback(item.src, item.title, function () {
            return renderPhotoPlaceholder(item.category || "Фотография");
          })
        );
        btn.appendChild(thumb);

        const meta = el("div", "gallery-meta");
        if (item.category) meta.appendChild(el("span", "gallery-cat", item.category));
        meta.appendChild(el("strong", "", item.title));
        if (item.caption) meta.appendChild(el("p", "", item.caption));
        btn.appendChild(meta);

        btn.addEventListener("click", function () {
          openLightbox(lightboxItems, idx, btn);
        });

        gridEl.appendChild(btn);
      });
    }

    filtersEl.textContent = "";
    categories.forEach(function (cat) {
      const btn = el("button", cat === currentCategory ? "filter-btn is-active" : "filter-btn", cat);
      btn.type = "button";
      btn.setAttribute("aria-pressed", cat === currentCategory ? "true" : "false");
      btn.addEventListener("click", function () {
        currentCategory = cat;
        filtersEl.querySelectorAll(".filter-btn").forEach(function (other) {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        paintItems();
      });
      filtersEl.appendChild(btn);
    });

    paintItems();
  }

  // === 8. Контакты и форма ===
  function renderContacts() {
    const c = content.contacts || {};
    setText("contacts-eyebrow", c.eyebrow);
    setText("contacts-title", c.heading);
    setText("contacts-subtitle", c.subtitle);

    const card = document.getElementById("contact-info");
    if (card) {
      card.textContent = "";
      card.appendChild(el("h3", "", "Как со мной связаться"));

      const list = el("ul", "contact-list");

      function addRow(iconName, label, value, href) {
        if (!value) return;
        const li = el("li");
        const badge = el("div", "icon-badge");
        badge.appendChild(createIconSpan(iconName));
        li.appendChild(badge);
        const body = el("div");
        body.appendChild(el("strong", "", label));
        if (href) {
          const link = el("a", "", value);
          link.href = href;
          if (/^https?:/i.test(href)) {
            link.target = "_blank";
            link.rel = "noopener";
          }
          body.appendChild(link);
        } else {
          body.appendChild(el("span", "", value));
        }
        li.appendChild(body);
        list.appendChild(li);
      }

      if (c.kindergartenName) {
        const placeUrl = safeUrl(c.kindergartenUrl);
        addRow("mapPin", "Учреждение и адрес", [c.kindergartenName, c.address].filter(Boolean).join(", "), placeUrl);
      }
      if (c.email) {
        addRow("mail", "Электронная почта", c.email, "mailto:" + c.email);
      }
      if (c.phone) {
        addRow("phone", "Телефон", c.phone, "tel:" + c.phone.replace(/[^\d+]/g, ""));
      }
      if (c.workingHours) {
        addRow("clock", "Режим работы", c.workingHours, "");
      }
      card.appendChild(list);

      const tg = safeUrl(c.telegram);
      const vk = safeUrl(c.vk);
      if (tg || vk) {
        const socials = el("div", "contact-socials");
        if (tg) {
          const a = el("a", "btn btn-secondary btn-sm", "Telegram");
          a.href = tg;
          a.target = "_blank";
          a.rel = "noopener";
          socials.appendChild(a);
        }
        if (vk) {
          const a = el("a", "btn btn-secondary btn-sm", "ВКонтакте");
          a.href = vk;
          a.target = "_blank";
          a.rel = "noopener";
          socials.appendChild(a);
        }
        card.appendChild(socials);
      }
    }

    const formCfg = c.form || {};
    const submitBtn = document.getElementById("f-submit");
    if (submitBtn && formCfg.submitLabel) submitBtn.textContent = formCfg.submitLabel;
    if (formCfg.fallbackNote && !safeUrl(formCfg.endpoint)) {
      setText("form-intro", formCfg.fallbackNote);
    }

    initContactForm(c);
  }

  function initContactForm(contacts) {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("f-submit");
    if (!form || !statusBox) return;

    function showStatus(message, isError, extraNode) {
      statusBox.hidden = false;
      statusBox.className = isError ? "form-status is-error" : "form-status";
      statusBox.textContent = "";
      statusBox.appendChild(el("div", "", message));
      if (extraNode) statusBox.appendChild(extraNode);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const reply = form.elements.reply.value.trim();
      const message = form.elements.message.value.trim();
      const consent = form.elements.consent.checked;

      if (!name || !reply || !message) {
        showStatus("Пожалуйста, заполните имя, контакт для ответа и текст сообщения.", true);
        return;
      }
      if (!consent) {
        showStatus("Пожалуйста, подтвердите согласие на обработку данных для ответа на обращение.", true);
        return;
      }

      const endpoint = safeUrl(contacts.form && contacts.form.endpoint);
      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        showStatus("Отправляем обращение...", false);
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: name, reply: reply, message: message })
        })
          .then(function (res) {
            if (!res.ok) throw new Error("HTTP " + res.status);
            form.reset();
            showStatus("Спасибо! Ваше сообщение успешно отправлено воспитателю.", false);
          })
          .catch(function () {
            showStatus("Не удалось отправить форму автоматически. Напишите напрямую на " + (contacts.email || "почту воспитателя") + ".", true);
          })
          .finally(function () {
            if (submitBtn) submitBtn.disabled = false;
          });
        return;
      }

      // Автономный режим без сервера: mailto + копирование текста
      const email = contacts.email || "";
      const subject = "Обращение с сайта-портфолио от " + name;
      const bodyText = "Имя: " + name + "\nКонтакт для ответа: " + reply + "\n\nСообщение:\n" + message;
      const mailtoHref =
        "mailto:" +
        encodeURIComponent(email) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyText);

      const actions = el("div", "form-status-actions");
      if (email) {
        const openMail = el("a", "btn btn-primary btn-sm", "Открыть письмо");
        openMail.href = mailtoHref;
        actions.appendChild(openMail);
      }

      const copyBtn = el("button", "btn btn-secondary btn-sm", "Скопировать текст");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(bodyText)
            .then(function () {
              copyBtn.textContent = "Скопировано ✓";
            })
            .catch(function () {
              copyBtn.textContent = "Скопируйте вручную";
            });
        } else {
          const temp = document.createElement("textarea");
          temp.value = bodyText;
          document.body.appendChild(temp);
          temp.select();
          try {
            document.execCommand("copy");
            copyBtn.textContent = "Скопировано ✓";
          } catch (e) {
            copyBtn.textContent = "Скопируйте вручную";
          }
          temp.remove();
        }
      });
      actions.appendChild(copyBtn);

      showStatus(
        email
          ? "Письмо сформировано. Нажмите «Открыть письмо», чтобы отправить его на " + email + ", или скопируйте текст."
          : "Текст обращения сформирован. Скопируйте его и передайте удобным способом.",
        false,
        actions
      );

      if (email) {
        window.location.href = mailtoHref;
      }
    });
  }

  // === Модальные окна ===
  let lastTrigger = null;
  let activeLightboxItems = [];
  let activeLightboxIndex = 0;

  function openModal(modal) {
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  function paintLightboxSlide() {
    const media = document.getElementById("lightbox-media");
    const counter = document.getElementById("lightbox-counter");
    const title = document.getElementById("lightbox-title");
    const text = document.getElementById("lightbox-text");
    const prev = document.getElementById("lightbox-prev");
    const next = document.getElementById("lightbox-next");
    if (!media || !activeLightboxItems.length) return;

    const item = activeLightboxItems[activeLightboxIndex];
    media.textContent = "";
    media.appendChild(
      renderImageOrFallback(item.src, item.title, function () {
        return item.kind === "award"
          ? renderDiplomaPlaceholder(item.label || "Грамота", "Добавьте скан в assets/certificates/")
          : renderPhotoPlaceholder(item.label || "Добавьте фото в assets/photos/");
      })
    );
    if (counter) counter.textContent = activeLightboxIndex + 1 + " из " + activeLightboxItems.length;
    if (title) title.textContent = item.title || "";
    if (text) text.textContent = item.text || "";

    const single = activeLightboxItems.length <= 1;
    if (prev) prev.hidden = single;
    if (next) next.hidden = single;
  }

  function openLightbox(items, index, trigger) {
    if (!items || !items.length) return;
    lastTrigger = trigger || document.activeElement;
    activeLightboxItems = items;
    activeLightboxIndex = index || 0;
    paintLightboxSlide();
    openModal(document.getElementById("lightbox"));
  }

  function shiftLightbox(delta) {
    if (activeLightboxItems.length <= 1) return;
    activeLightboxIndex = (activeLightboxIndex + delta + activeLightboxItems.length) % activeLightboxItems.length;
    paintLightboxSlide();
  }

  function openMethodModal(item, trigger) {
    const modal = document.getElementById("method-modal");
    const body = document.getElementById("method-modal-body");
    if (!modal || !body) return;
    lastTrigger = trigger || document.activeElement;
    body.textContent = "";

    const tags = el("div", "method-tags");
    if (item.type) tags.appendChild(el("span", "tag-type", item.type));
    if (item.ageGroup) tags.appendChild(el("span", "tag-age", item.ageGroup));
    body.appendChild(tags);

    const heading = el("h3", "", item.title);
    heading.id = "method-modal-title";
    heading.style.marginTop = "14px";
    body.appendChild(heading);

    body.appendChild(el("p", "", item.summary));

    if (item.highlights && item.highlights.length) {
      const ul = el("ul", "method-modal-list");
      item.highlights.forEach(function (h) {
        ul.appendChild(el("li", "", h));
      });
      body.appendChild(ul);
    }

    const fileUrl = safeUrl(item.fileUrl);
    if (fileUrl) {
      const btn = el("a", "btn btn-primary");
      btn.href = fileUrl;
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.appendChild(createIconSpan("external"));
      btn.appendChild(el("span", "", "Открыть / скачать PDF"));
      body.appendChild(btn);
    } else {
      body.appendChild(
        el(
          "p",
          "method-modal-note",
          "Полный текст методической разработки доступен по запросу через раздел «Обратная связь»."
        )
      );
    }

    openModal(modal);
  }

  function initModals() {
    document.querySelectorAll("[data-close]").forEach(function (node) {
      node.addEventListener("click", function () {
        const target = document.getElementById(node.getAttribute("data-close"));
        closeModal(target);
      });
    });

    const prev = document.getElementById("lightbox-prev");
    const next = document.getElementById("lightbox-next");
    if (prev) prev.addEventListener("click", function () { shiftLightbox(-1); });
    if (next) next.addEventListener("click", function () { shiftLightbox(1); });

    document.addEventListener("keydown", function (event) {
      const lightbox = document.getElementById("lightbox");
      const methodModal = document.getElementById("method-modal");
      if (event.key === "Escape") {
        if (lightbox && !lightbox.hidden) closeModal(lightbox);
        if (methodModal && !methodModal.hidden) closeModal(methodModal);
      } else if (lightbox && !lightbox.hidden) {
        if (event.key === "ArrowLeft") shiftLightbox(-1);
        if (event.key === "ArrowRight") shiftLightbox(1);
      }
    });
  }

  // === Навигация, скролл-спай, печать и анимации ===
  function initNavigation() {
    const header = document.querySelector(".site-header");
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    window.addEventListener(
      "scroll",
      function () {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Подсветка активного раздела
    const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
    const sections = navLinks
      .map(function (a) {
        return document.querySelector(a.getAttribute("href"));
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach(function (a) {
              a.classList.toggle("is-active", a.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach(function (s) {
        spy.observe(s);
      });
    }
  }

  const PRINT_IMAGE_TIMEOUT_MS = 2500;

  function markImagesEagerForPrint() {
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      img.loading = "eager";
    });
  }

  function decodeImageSafe(img) {
    if (typeof img.decode !== "function") return Promise.resolve();
    try {
      return Promise.resolve(img.decode()).catch(function () {});
    } catch (err) {
      return Promise.resolve();
    }
  }

  function waitForImageReady(img) {
    if (img.complete) {
      return img.naturalWidth > 0 ? decodeImageSafe(img) : Promise.resolve();
    }

    return new Promise(function (resolve) {
      let done = false;
      function onSettle(event) {
        if (done) return;
        done = true;
        img.removeEventListener("load", onSettle);
        img.removeEventListener("error", onSettle);
        if (event && event.type === "load") {
          decodeImageSafe(img).then(resolve);
        } else {
          resolve();
        }
      }
      img.addEventListener("load", onSettle, { once: true });
      img.addEventListener("error", onSettle, { once: true });
    });
  }

  function prepareImagesForPrint() {
    markImagesEagerForPrint();

    const waits = Array.from(document.querySelectorAll("img")).map(waitForImageReady);
    if (!waits.length) {
      return Promise.resolve();
    }

    return new Promise(function (resolve) {
      let settled = false;
      let timer = null;

      function finish() {
        if (settled) return;
        settled = true;
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;
        }
        resolve();
      }

      timer = setTimeout(finish, PRINT_IMAGE_TIMEOUT_MS);
      Promise.all(waits).then(finish);
    });
  }

  function initPrint() {
    let inFlight = false;

    window.addEventListener("beforeprint", markImagesEagerForPrint);

    document.querySelectorAll('[data-action="print"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (inFlight) return;
        inFlight = true;
        prepareImagesForPrint().finally(function () {
          try {
            window.print();
          } finally {
            inFlight = false;
          }
        });
      });
    });
  }

  function initReveal() {
    const targets = document.querySelectorAll(".section .container");
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    targets.forEach(function (node) {
      node.classList.add("reveal");
      obs.observe(node);
    });
  }

  // === Запуск ===
  populateStaticIcons();
  renderMeta();
  renderHero();
  renderVideo();
  renderAbout();
  renderApproach();
  renderAchievements();
  renderMethodology();
  renderParents();
  renderGallery();
  renderContacts();
  initModals();
  initNavigation();
  initPrint();
  initReveal();
})();
