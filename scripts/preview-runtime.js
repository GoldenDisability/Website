/* Preview-only runtime: hash router, mega menu, drawer, ribbon pause, form stubs. */
(function () {
  var main = document.getElementById("main");
  var doc = document.documentElement;

  function enhance(root) {
    // Real React components for forms, the support finder and the scroll story.
    if (window.__gdMountIslands) window.__gdMountIslands(root);
    root.querySelectorAll(".gd-ribbon").forEach(function (r) {
      var b = r.querySelector("button[aria-pressed]");
      if (!b) return;
      b.addEventListener("click", function () {
        var p = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(p));
        b.setAttribute("aria-label", p ? "Play animation" : "Pause animation");
        r.setAttribute("data-paused", String(p));
      });
    });
  }

  var current = null;
  function route() {
    var raw = decodeURIComponent(location.hash.slice(1)) || "home";
    var parts = raw.split("--");
    var id = parts[0], anchor = parts[1];
    if (!document.getElementById("tpl-" + id)) {
      // A plain in-page anchor (e.g. #enquire): stay on the current page.
      if (current && main.querySelector("#" + CSS.escape(raw))) { id = current; anchor = raw; }
      else { id = "home"; anchor = null; }
    }
    if (id !== current) {
      var tpl = document.getElementById("tpl-" + id);
      main.innerHTML = "";
      main.appendChild(tpl.content.cloneNode(true));
      document.title = tpl.getAttribute("data-title");
      current = id;
      enhance(main);
      document.querySelectorAll(".gd-nav__link, .gd-drawer__link").forEach(function (a) {
        var h = a.getAttribute("href") || "";
        var isServices = h === "#services" && /^(services|personal|household|community|innovative|daily|travel|group)/.test(id);
        if (h === "#" + id || isServices) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
      closeMega();
      closeDrawer();
    }
    var target = anchor && main.querySelector("#" + CSS.escape(anchor));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  // Mega menu
  var megaBtn = document.querySelector(".l-nav-toggle");
  var mega = megaBtn && document.getElementById(megaBtn.getAttribute("aria-controls"));
  function closeMega() { if (mega) { mega.hidden = true; megaBtn.setAttribute("aria-expanded", "false"); } }
  if (megaBtn && mega) {
    megaBtn.addEventListener("click", function () {
      var open = mega.hidden;
      mega.hidden = !open;
      megaBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) {
      if (!mega.hidden && !mega.contains(e.target) && !megaBtn.contains(e.target)) closeMega();
    });
    mega.addEventListener("click", function (e) { if (e.target.closest("a")) closeMega(); });
    var hoverT;
    function openSoon() { clearTimeout(hoverT); hoverT = setTimeout(function () { mega.hidden = false; megaBtn.setAttribute("aria-expanded", "true"); }, 120); }
    function closeSoon() { clearTimeout(hoverT); hoverT = setTimeout(closeMega, 220); }
    [document.querySelector(".l-nav-services"), mega].forEach(function (el) {
      if (!el) return;
      el.addEventListener("mouseenter", openSoon);
      el.addEventListener("mouseleave", closeSoon);
    });
  }

  // Drawer
  var src = document.getElementById("drawer-src");
  var overlay = src.firstElementChild;
  var menuBtn = document.querySelector(".gd-header__menu-btn");
  var page = document.getElementById("page");
  function openDrawer() {
    document.body.appendChild(overlay);
    page.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    menuBtn.setAttribute("aria-expanded", "true");
    var c = overlay.querySelector("button[aria-label='Close menu']");
    if (c) c.focus();
  }
  function closeDrawer() {
    if (!overlay || !overlay.isConnected || overlay.parentNode === src) return;
    src.appendChild(overlay);
    page.removeAttribute("inert");
    document.body.style.overflow = "";
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.focus();
  }
  if (overlay && menuBtn) {
    menuBtn.addEventListener("click", openDrawer);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay || e.target.closest("button[aria-label='Close menu']") || e.target.closest("a, [data-a11y-open]")) closeDrawer();
      var t = e.target.closest("button[aria-controls]");
      if (t) {
        var sub = document.getElementById(t.getAttribute("aria-controls"));
        var open = sub.hidden;
        sub.hidden = !open;
        t.setAttribute("aria-expanded", String(open));
        var ic = t.querySelector("svg");
        if (ic) ic.style.transform = open ? "rotate(180deg)" : "";
      }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (mega && !mega.hidden) { closeMega(); megaBtn.focus(); }
      closeDrawer();
    }
  });



  window.addEventListener("hashchange", route);
  route();
})();
