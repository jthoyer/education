// Phone app bar on the dashboard: Home, Continue, Refresh. Also wires the game header
// Refresh button and remembers the games played.
// A home-screen web app has no browser reload and no address bar, so the page supplies both.
(function () {
  var KEY = "education-recent";
  var page = location.pathname.split("/").pop() || "index.html";
  var isGame = document.body.classList.contains("game-page");

  function read() {
    try {
      var list = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(list) ? list.filter(function (g) { return g && g.href && g.title; }) : [];
    } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 5))); } catch (e) {}
  }

  var title = document.title.replace(/\s+[—-]\s+Education$/, "");
  if (isGame) {
    write([{ href: page, title: title }].concat(read().filter(function (g) { return g.href !== page; })));
  }

  document.querySelectorAll("[data-refresh]").forEach(function (button) {
    button.addEventListener("click", function () { location.reload(); });
  });

  // Game pages fill the screen: their header is the only way back, so no bar.
  if (isGame) return;

  var last = read().filter(function (g) { return g.href !== page; })[0];
  var nav = document.createElement("nav");
  nav.className = "mobile-nav";
  nav.setAttribute("aria-label", "App bar");

  var ICON = {"home": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 11l8-7 8 7\"/><path d=\"M6 10v10h12V10\"/></svg>", "play": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5l11 7-11 7z\"/></svg>", "games": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4\"/></svg>", "refresh": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 12a8 8 0 1 1-2.5-5.8\"/><path d=\"M20 4v5h-5\"/></svg>"};

  function item(tag, label, glyph, attrs) {
    var el = document.createElement(tag);
    el.className = "mobile-nav__item";
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    el.innerHTML = '<span aria-hidden="true">' + glyph + "</span><span>" + label + "</span>";
    return el;
  }

  var home = item("a", "Home", ICON.home, { href: "index.html#top" });
  home.classList.add("mobile-nav__item--active");

  var cont = last
    ? item("a", "Continue", ICON.play, { href: last.href, "aria-label": "Continue: " + last.title })
    : item("a", "Games", ICON.games, { href: "index.html#explore" });

  var refresh = item("button", "Refresh", ICON.refresh, { type: "button", "aria-label": "Refresh this page" });
  refresh.addEventListener("click", function () { location.reload(); });

  nav.appendChild(home);
  nav.appendChild(cont);
  nav.appendChild(refresh);
  document.body.appendChild(nav);
})();
