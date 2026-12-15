// Outerloop Game Catalog — Tab-Free Hash Router & Single-Line Pebble Renderer
// Zero dependencies; works cleanly over file:// or HTTP.

(function () {
  const sections = (window.OUTERLOOP_SECTIONS || []).filter(function (s) {
    return s.id !== "all" && s.id !== "draft";
  });
  const games = window.OUTERLOOP_GAMES || [];

  const mainEl = document.getElementById("main-content");
  const countEl = document.getElementById("game-count");
  const themeToggleEl = document.getElementById("theme-toggle");
  const brandLinkEl = document.getElementById("brand-link");

  const GH_SVG =
    '<svg class="gh-icon" viewBox="0 0 16 16" aria-label="GitHub repository" role="img">' +
    '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 ' +
    '0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 ' +
    '1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 ' +
    '0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 ' +
    '1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 ' +
    '3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 ' +
    '8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      themeToggleEl.textContent = "Dark";
      themeToggleEl.setAttribute("aria-label", "Switch to black background");
    } else {
      document.documentElement.removeAttribute("data-theme");
      themeToggleEl.textContent = "Light";
      themeToggleEl.setAttribute("aria-label", "Switch to white background");
    }
    try {
      localStorage.setItem("outerloop-theme", theme);
    } catch (_) {
      // Ignore storage restrictions on file://
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = localStorage.getItem("outerloop-theme") || "dark";
    } catch (_) {
      saved = "dark";
    }
    applyTheme(saved);
  }

  themeToggleEl.addEventListener("click", function () {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    applyTheme(isLight ? "dark" : "light");
  });

  function formatInlineSource(game) {
    const parts = [];
    if (game.source) parts.push(esc(game.source));
    if (game.year) parts.push(esc(game.year));
    let out = parts.join(" &middot; ");
    if (game.githubUrl) {
      out += GH_SVG;
    }
    return out;
  }

  function renderList() {
    mainEl.classList.add("is-index");
    countEl.textContent = games.length + " games";
    document.title = "Outerloop — Games";

    let html =
      '<div class="index-legend">' +
      '<span class="legend-item">' + GH_SVG + '<span>Open-source GitHub repo</span></span>' +
      '<span>Click any game for setup, metrics &amp; citations</span>' +
      "</div>";

    let runningNum = 0;
    sections.forEach(function (group) {
      const groupGames = games.filter(function (g) {
        return g.section === group.id;
      });
      if (!groupGames.length) return;

      html += '<section class="catalog-group" aria-label="' + esc(group.heading) + '">';
      html += '<h2 class="group-heading">' + esc(group.heading) + "</h2>";
      html += '<ul class="items">';
      groupGames.forEach(function (game) {
        runningNum += 1;
        const numStr = String(runningNum).padStart(2, "0");
        html +=
          '<li><a href="#' +
          esc(game.id) +
          '"><span class="row-left"><span class="num">' +
          numStr +
          '</span><span class="t">' +
          esc(game.title) +
          '</span></span><span class="s">' +
          formatInlineSource(game) +
          "</span></a></li>";
      });
      html += "</ul></section>";
    });

    mainEl.innerHTML = html;
  }

  function renderDetail(game) {
    mainEl.classList.remove("is-index");
    const idx = games.findIndex(function (g) {
      return g.id === game.id;
    });
    const prevGame = idx > 0 ? games[idx - 1] : null;
    const nextGame = idx >= 0 && idx < games.length - 1 ? games[idx + 1] : null;

    const numStr = String(idx + 1).padStart(2, "0");
    countEl.textContent = numStr + " / " + games.length;
    document.title = game.title + " — Outerloop";

    const failuresLine = (game.failureModes || []).map(esc).join(" &middot; ");

    let citationsHtml = "";
    (game.citations || []).forEach(function (cit) {
      if (cit && typeof cit === "object") {
        if (cit.url) {
          citationsHtml +=
            '<li><a href="' +
            esc(cit.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(cit.text) +
            "</a></li>";
        } else {
          citationsHtml += "<li>" + esc(cit.text) + "</li>";
        }
      } else {
        citationsHtml += "<li>" + esc(cit) + "</li>";
      }
    });

    let metaParts = [esc(game.source || ""), esc(game.year || ""), esc(game.gameId), esc(game.metaNote)];
    let metaLine = metaParts.filter(Boolean).join(" &middot; ");
    if (game.githubUrl) {
      metaLine +=
        ' &middot; <a href="' +
        esc(game.githubUrl) +
        '" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>';
    }

    let pagerHtml = "";
    if (prevGame) {
      pagerHtml += '<a href="#' + esc(prevGame.id) + '">Previous</a>';
    }
    if (nextGame) {
      pagerHtml += '<a href="#' + esc(nextGame.id) + '">Next</a>';
    }

    const html =
      '<article class="detail-article">' +
      "<h1>" + numStr + " &nbsp;" + esc(game.title) + "</h1>" +
      '<p class="detail-meta">' + metaLine + "</p>" +
      '<p class="detail-summary">' + esc(game.summary) + "</p>" +
      '<dl class="terms">' +
      "<dt>Setup &amp; loop</dt><dd>" + esc(game.setup) + "</dd>" +
      "<dt>Metrics</dt><dd>" + esc(game.metrics) + "</dd>" +
      "<dt>Failure modes</dt><dd>" + failuresLine + "</dd>" +
      "<dt>Origin</dt><dd>" + esc(game.origin) + "</dd>" +
      '<dt>Citations</dt><dd><ul class="citations-list">' + citationsHtml + "</ul></dd>" +
      "</dl>" +
      '<nav class="detail-foot" aria-label="Game navigation">' +
      '<a href="#" id="back-to-list">Back to games</a>' +
      (pagerHtml ? '<span class="detail-pager">' + pagerHtml + "</span>" : "") +
      "</nav>" +
      "</article>";

    mainEl.innerHTML = html;

    const backEl = document.getElementById("back-to-list");
    if (backEl) {
      backEl.addEventListener("click", function (e) {
        e.preventDefault();
        history.pushState(null, "", window.location.pathname + window.location.search);
        render();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }
  }

  function getGameFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw) return null;
    return (
      games.find(function (g) {
        return g.id === raw;
      }) || null
    );
  }

  function render() {
    const currentGame = getGameFromHash();
    if (currentGame) {
      renderDetail(currentGame);
    } else {
      renderList();
    }
  }

  brandLinkEl.addEventListener("click", function (e) {
    e.preventDefault();
    if (window.location.hash) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  window.addEventListener("hashchange", function () {
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  window.addEventListener("popstate", function () {
    render();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && getGameFromHash()) {
      history.pushState(null, "", window.location.pathname + window.location.search);
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  });

  initTheme();
  render();
})();
