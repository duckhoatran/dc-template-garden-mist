/**
 * Digital Concierge — template engine (shared by all templates)
 * Reads window.SITE_CONFIG (from config.js) and renders the page.
 * No build step, no dependencies — works from any static host or file://.
 *
 * Optional features (enable in config.js):
 *   - countdown : true/false          -> days-to-go in the hero (#countdown)
 *   - calendar  : true/false          -> Add-to-Calendar buttons (#calendar / #calendar-actions)
 *   - wishes    : { title, note, formUrl } -> wishes/guestbook section (#wishes)
 * Empty sections are hidden automatically.
 */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var strings = cfg.strings || { vi: {}, en: {} };
  var currentLang = cfg.lang === "en" ? "en" : "vi";

  /* ---------- theme: apply config colors as CSS variables ---------- */
  function applyTheme() {
    var t = cfg.theme || {};
    var root = document.documentElement.style;
    var map = {
      primary: "primary",
      primaryContainer: "primary-container",
      onPrimary: "on-primary",
      secondary: "secondary",
      secondaryContainer: "secondary-container",
      onSecondaryContainer: "on-secondary-container",
      background: "background",
      surface: "surface",
      outline: "outline",
      onSurface: "on-surface",
      onSurfaceVariant: "on-surface-variant",
    };
    Object.keys(map).forEach(function (key) {
      if (t[key]) root.setProperty("--" + map[key], t[key]);
    });
  }

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function formatDate(dateStr) {
    if (!dateStr) return "";
    var d = new Date(dateStr + "T00:00:00");
    if (isNaN(d.getTime())) return dateStr;
    try {
      return d.toLocaleDateString(currentLang === "vi" ? "vi-VN" : "en-US", {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
      });
    } catch {
      return dateStr;
    }
  }

  /* ---------- main text content ---------- */
  function renderTexts() {
    var t = strings[currentLang] || {};
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key] != null) el.textContent = t[key];
    });

    var titleEl = $("hero-title");
    var title = cfg.event.title || cfg.event.couple || "";
    if (titleEl) titleEl.textContent = title;
    document.title = title + " — " + (t.heroTag || "Event");
    var brand = document.querySelector(".brand");
    if (brand) brand.textContent = title;

    var dateEl = $("hero-date");
    if (dateEl) {
      var when = [];
      if (cfg.event.date) when.push(formatDate(cfg.event.date));
      if (cfg.event.time) when.push(cfg.event.time);
      dateEl.textContent = when.join(" · ");
    }

    var story = $("story-body");
    if (story && t.storyBody) story.textContent = t.storyBody;

    var venueName = $("venue-name");
    if (venueName && cfg.event.venueName) venueName.textContent = cfg.event.venueName;
    var venueAddr = $("venue-address");
    if (venueAddr && cfg.event.venueAddress) venueAddr.textContent = cfg.event.venueAddress;
    var venueSub = $("venue-subtitle");
    if (venueSub && t.venueSubtitle) {
      venueSub.textContent = t.venueSubtitle + " " + (cfg.event.venueName || "");
    }
    var mapLink = $("venue-map");
    if (mapLink) {
      mapLink.href = cfg.event.venueMapUrl || "#";
      if (!cfg.event.venueMapUrl) mapLink.style.display = "none";
    }

    var foot = $("footer-made");
    if (foot && t.footerMade) foot.textContent = t.footerMade;

    var toggle = $("lang-toggle");
    if (toggle) toggle.textContent = currentLang === "vi" ? "EN" : "VI";
  }

  /* ---------- countdown ---------- */
  function renderCountdown() {
    var el = $("countdown");
    if (!el) return;
    var t = strings[currentLang] || {};
    var d = cfg.event.date ? new Date(cfg.event.date + "T00:00:00") : null;
    if (!cfg.countdown || !d || isNaN(d.getTime())) {
      el.style.display = "none";
      return;
    }
    var diff = d.getTime() - Date.now();
    if (diff < 0) {
      el.textContent = t.countdownDone || "It's today!";
      return;
    }
    var days = Math.floor(diff / 86400000);
    var label = days <= 1 ? (t.daysLeft || "day to go") : (t.daysLeftPlural || "days to go");
    el.textContent = days + " " + label;
  }

  /* ---------- add to calendar ---------- */
  function renderCalendar() {
    var sec = $("calendar");
    if (!sec) return;
    var t = strings[currentLang] || {};
    if (!cfg.calendar || !cfg.event.date) { sec.style.display = "none"; return; }

    var start = new Date((cfg.event.date || "") + "T" + (cfg.event.time || "17:00") + ":00");
    if (isNaN(start.getTime())) { sec.style.display = "none"; return; }
    var end = new Date(start.getTime() + 3 * 3600 * 1000);

    var gStart = pad(start.getFullYear()) + pad(start.getMonth() + 1) + pad(start.getDate()) + "T" + pad(start.getHours()) + pad(start.getMinutes()) + "00";
    var gEnd = pad(end.getFullYear()) + pad(end.getMonth() + 1) + pad(end.getDate()) + "T" + pad(end.getHours()) + pad(end.getMinutes()) + "00";
    var iso = function (d) {
      return pad(d.getFullYear()) + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":00";
    };
    var title = encodeURIComponent(cfg.event.title || cfg.event.couple || "Event");
    var loc = encodeURIComponent(cfg.event.venueName || "");

    var links = {
      google: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + title +
        "&dates=" + gStart + "/" + gEnd + "&location=" + loc + "&ctz=local",
      outlook: "https://outlook.live.com/calendar/0/action/compose?subject=" + title +
        "&startdt=" + iso(start) + "&enddt=" + iso(end) + "&location=" + loc,
    };

    function downloadIcs() {
      var ics = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DigitalConcierge//EN",
        "BEGIN:VEVENT",
        "UID:" + Date.now() + "@digitalconcierge",
        "DTSTART:" + gStart, "DTEND:" + gEnd,
        "SUMMARY:" + (cfg.event.title || cfg.event.couple || "Event"),
        "LOCATION:" + (cfg.event.venueName || ""),
        "END:VEVENT", "END:VCALENDAR",
      ].join("\r\n");
      var blob = new Blob([ics], { type: "text/calendar" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "event.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    var actions = $("calendar-actions");
    if (!actions) return;
    actions.innerHTML = "";
    var items = [
      { url: links.google, label: t.addGoogle || "Google Calendar", ics: false },
      { url: links.outlook, label: t.addOutlook || "Outlook", ics: false },
      { url: "#", label: t.addIcs || "Apple / .ics", ics: true },
    ];
    items.forEach(function (item) {
      var a = document.createElement("a");
      a.className = "btn btn-outline";
      a.href = item.url;
      if (item.ics) {
        a.addEventListener("click", function (ev) { ev.preventDefault(); downloadIcs(); });
      } else {
        a.target = "_blank";
        a.rel = "noopener";
      }
      a.textContent = item.label;
      actions.appendChild(a);
    });
  }

  /* ---------- schedule ---------- */
  function renderSchedule() {
    var t = strings[currentLang] || {};
    var items = t.schedule || [];
    var ol = $("timeline");
    if (!ol) return;
    ol.innerHTML = "";
    items.forEach(function (item) {
      var li = document.createElement("li");
      var time = document.createElement("span");
      time.className = "t-time";
      time.textContent = item.time || "";
      var title = document.createElement("span");
      title.className = "t-title";
      title.textContent = item.title || "";
      li.appendChild(time);
      li.appendChild(title);
      ol.appendChild(li);
    });
  }

  /* ---------- hero image ---------- */
  function renderHero() {
    var media = $("hero-media");
    if (!media) return;
    if (cfg.event.heroImage) {
      media.style.backgroundImage = "url('" + cfg.event.heroImage + "')";
    } else {
      media.style.backgroundImage =
        "linear-gradient(160deg, var(--primary-container), var(--primary))";
    }
  }

  /* ---------- RSVP ---------- */
  function renderRsvp() {
    var t = strings[currentLang] || {};
    var body = $("rsvp-body");
    if (body && t.rsvpBody) {
      body.textContent = t.rsvpBody.replace("{deadline}", formatDate(cfg.rsvp.deadline) || cfg.rsvp.deadline || "");
    }

    var actions = $("rsvp-actions");
    if (!actions) return;
    actions.innerHTML = "";
    var r = cfg.rsvp || {};

    if (r.formUrl) {
      var btn = document.createElement("a");
      btn.className = "btn btn-primary";
      btn.href = r.formUrl;
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.textContent = t.rsvpFormButton || "RSVP";
      actions.appendChild(btn);

      var frame = $("rsvp-frame");
      if (frame) {
        var iframe = document.createElement("iframe");
        iframe.src = r.formUrl;
        iframe.title = "RSVP form";
        iframe.loading = "lazy";
        frame.appendChild(iframe);
      }
    }

    var contacts = [
      { url: r.zalo, label: t.rsvpZalo, cls: "btn-outline" },
      { url: r.whatsapp, label: t.rsvpWhatsapp, cls: "btn-outline" },
      { url: r.email ? "mailto:" + r.email : "", label: t.rsvpEmail, cls: "btn-outline" },
    ];
    contacts.forEach(function (c) {
      if (!c.url) return;
      var a = document.createElement("a");
      a.className = "btn " + c.cls;
      a.href = c.url;
      if (c.url.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener"; }
      a.textContent = c.label;
      actions.appendChild(a);
    });
  }

  /* ---------- gallery ---------- */
  function renderGallery() {
    var grid = $("gallery-grid");
    if (grid) {
      grid.innerHTML = "";
      var images = cfg.event.galleryImages || [];
      images.forEach(function (src) {
        var img = document.createElement("img");
        img.src = src;
        img.alt = "Gallery photo";
        img.loading = "lazy";
        grid.appendChild(img);
      });
    }

    var actions = $("gallery-actions");
    if (actions) {
      actions.innerHTML = "";
      if (cfg.event.galleryLink) {
        var a = document.createElement("a");
        a.className = "btn btn-primary";
        a.href = cfg.event.galleryLink;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = (strings[currentLang] || {}).galleryButton || "View full album";
        actions.appendChild(a);
      }
    }
  }

  /* ---------- wishes / guestbook ---------- */
  function renderWishes() {
    var sec = $("wishes");
    if (!sec) return;
    if (!cfg.wishes || !cfg.wishes.formUrl) { sec.style.display = "none"; return; }
    var t = strings[currentLang] || {};
    var title = $("wishes-title");
    if (title && cfg.wishes.title) title.textContent = cfg.wishes.title;
    var note = $("wishes-note");
    if (note && cfg.wishes.note) note.textContent = cfg.wishes.note;
    var actions = $("wishes-actions");
    if (actions) {
      actions.innerHTML = "";
      var a = document.createElement("a");
      a.className = "btn btn-primary";
      a.href = cfg.wishes.formUrl;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t.wishesButton || "Leave a wish";
      actions.appendChild(a);
    }
  }

  /* ---------- hide empty sections ---------- */
  function hideEmpty() {
    var t = strings[currentLang] || {};
    var checks = [
      ["story", !t.storyBody],
      ["schedule", !((t.schedule || []).length)],
      ["venue", !(cfg.event.venueName || cfg.event.venueAddress)],
      ["rsvp", !(cfg.rsvp.formUrl || cfg.rsvp.zalo || cfg.rsvp.whatsapp || cfg.rsvp.email || cfg.rsvp.deadline)],
      ["gallery", !((cfg.event.galleryImages || []).length) && !cfg.event.galleryLink],
      ["wishes", !cfg.wishes || !cfg.wishes.formUrl],
      ["calendar", !cfg.calendar],
    ];
    checks.forEach(function (pair) {
      var el = $(pair[0]);
      if (el && pair[1]) el.style.display = "none";
    });
  }

  /* ---------- render / language toggle ---------- */
  function renderAll() {
    renderTexts();
    renderSchedule();
    renderRsvp();
    renderGallery();
    renderCountdown();
    renderCalendar();
    renderWishes();
    hideEmpty();
  }

  function setLang(lang) {
    currentLang = lang === "en" ? "en" : "vi";
    renderAll();
  }

  /* ---------- init ---------- */
  function init() {
    applyTheme();
    renderHero();
    renderAll();

    var toggle = $("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        setLang(currentLang === "vi" ? "en" : "vi");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
