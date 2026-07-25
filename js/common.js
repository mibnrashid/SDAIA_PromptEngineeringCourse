/* ============================================================
   SDAIA Workshop Hub — shared engine (no dependencies)
   ============================================================ */
(function (global) {
  "use strict";

  var LS = {
    scores: "hub.scores.v1",
    settings: "hub.gemini.v1",
    cache: "hub.cache.v1",
    calls: "hub.calls.v1"
  };

  function read(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var Hub = {};

  /* ---------- activity registry (single source of truth) ---------- */
  Hub.ACTIVITIES = [
    { id: "delegation-sort", num: 1, day: "Day 1", tint: "tint-teal",
      title: "Delegation Card Sort", file: "activities/delegation-sort.html",
      blurb: "Where does each task belong on the delegation ladder — and what should never be handed over?" },
    { id: "risk-radar", num: 2, day: "Day 1", tint: "tint-dark",
      title: "Risk Radar", file: "activities/risk-radar.html",
      blurb: "Plot tasks by impact and reversibility. Find the safe corner — and the one that stays human." },
    { id: "rice-builder", num: 3, day: "Day 2", tint: "tint-mint",
      title: "RICE Prompt Builder", file: "activities/rice-builder.html",
      blurb: "Turn a vague ask into a precise prompt. Watch the strength meter climb as you add each part." },
    { id: "spot-hallucination", num: 4, day: "Day 2", tint: "tint-coral",
      title: "Spot the Hallucination", file: "activities/spot-hallucination.html",
      blurb: "Confident, fluent, and wrong. Click the fabricated claims hiding in real-looking AI answers." },
    { id: "injection-playground", num: 5, day: "Day 4", tint: "tint-dark",
      title: "Prompt Injection Playground", file: "activities/injection-playground.html",
      blurb: "Watch a hidden instruction hijack an agent — then switch on defenses and shut it down." },
    { id: "data-classifier", num: 6, day: "Day 5", tint: "tint-amber",
      title: "Data Classifier", file: "activities/data-classifier.html",
      blurb: "Public, Internal, Confidential, or Never? Sort real data before it goes anywhere near a tool." }
  ];
  Hub.byId = function (id) { return Hub.ACTIVITIES.filter(function (a) { return a.id === id; })[0]; };

  /* ---------- scores ---------- */
  Hub.saveScore = function (id, score, max) {
    var all = read(LS.scores, {});
    var prev = all[id];
    var best = prev ? Math.max(prev.score, score) : score;
    all[id] = { score: score, max: max, best: best, at: Date.now() };
    write(LS.scores, all);
    return all[id];
  };
  Hub.getScores = function () { return read(LS.scores, {}); };
  Hub.resetScores = function () { write(LS.scores, {}); };

  /* ---------- toast ---------- */
  Hub.toast = function (msg, isErr) {
    var t = document.createElement("div");
    t.className = "toast" + (isErr ? " err" : "");
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("show"); });
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 300); }, 2600);
  };

  /* ---------- top bar ---------- */
  Hub.topbar = function (opts) {
    opts = opts || {};
    var base = opts.base || "";       // "" on landing, "../" on activity pages
    var bar = document.createElement("div");
    bar.className = "topbar";
    bar.innerHTML =
      '<div class="inner">' +
        '<img class="logo" src="' + base + 'assets/academy_white.png" alt="SDAIA Academy">' +
        (opts.home === false ? "" :
          '<a class="home" href="' + base + 'index.html">\u2190 All activities</a>') +
        '<div class="spacer"></div>' +
        (opts.scoreId ? '<span class="score-badge" id="hubScore"></span>' : "") +
        '<button class="icon" id="hubSettings" title="Live AI settings">\u2699 Live AI</button>' +
        '<img class="logo" src="' + base + 'assets/sdaia_white.png" alt="SDAIA">' +
      '</div>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.getElementById("hubSettings").onclick = function () { Hub.settingsModal(); };
    if (opts.scoreId) Hub.refreshScoreBadge(opts.scoreId);
  };
  Hub.refreshScoreBadge = function (id) {
    var el = document.getElementById("hubScore"); if (!el) return;
    var s = Hub.getScores()[id];
    el.innerHTML = s ? ("Best: <b>" + s.best + " / " + s.max + "</b>") : "Not scored yet";
  };

  /* ---------- settings / Gemini live mode ---------- */
  Hub.settings = function () {
    return read(LS.settings, { key: "", model: "gemini-2.0-flash" });
  };
  Hub.saveSettings = function (s) { write(LS.settings, s); };
  Hub.hasKey = function () { return !!(Hub.settings().key || "").trim(); };
  Hub.callCount = function () { return read(LS.calls, 0); };

  Hub.settingsModal = function () {
    var s = Hub.settings();
    var bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true">' +
        '<button class="close" aria-label="Close">\u00d7</button>' +
        '<h2>Live AI mode <span class="muted" style="font-size:14px">(optional)</span></h2>' +
        '<p class="muted" style="font-size:14px">Two activities can generate fresh examples from a real model. ' +
        'Everything also works fully <b>without</b> a key using built-in examples.</p>' +
        '<div class="field" style="margin-top:12px"><label>Google AI Studio API key</label>' +
        '<div class="help">Pasted here, it is stored only in <b>this browser</b> (localStorage). ' +
        'Never commit it to the repo. Use a key with a low quota/limit for classroom safety.</div>' +
        '<input type="password" id="gkey" placeholder="AIza\u2026" value="' + escapeAttr(s.key) + '"></div>' +
        '<div class="field" style="margin-top:10px"><label>Model</label>' +
        '<div class="help">Editable in case names change. A "flash" model keeps cost low.</div>' +
        '<input type="text" id="gmodel" value="' + escapeAttr(s.model) + '"></div>' +
        '<p class="muted" style="font-size:12.5px;margin-top:10px">Live calls this session: <b id="gcalls">' + Hub.callCount() + '</b>. ' +
        'Calls are capped in length and cached, but each one uses your quota.</p>' +
        '<div class="btn-row"><button class="btn" id="gsave">Save</button>' +
        '<button class="btn secondary" id="gclear">Clear key</button></div>' +
      '</div>';
    document.body.appendChild(bg);
    function close() { bg.remove(); }
    bg.querySelector(".close").onclick = close;
    bg.onclick = function (e) { if (e.target === bg) close(); };
    bg.querySelector("#gsave").onclick = function () {
      Hub.saveSettings({ key: bg.querySelector("#gkey").value.trim(), model: bg.querySelector("#gmodel").value.trim() || "gemini-2.0-flash" });
      Hub.toast("Live AI settings saved");
      document.dispatchEvent(new CustomEvent("hub:settings"));
      close();
    };
    bg.querySelector("#gclear").onclick = function () {
      Hub.saveSettings({ key: "", model: bg.querySelector("#gmodel").value.trim() || "gemini-2.0-flash" });
      bg.querySelector("#gkey").value = ""; Hub.toast("Key cleared");
      document.dispatchEvent(new CustomEvent("hub:settings"));
    };
  };

  // Cached, length-capped Gemini call. Rejects with a friendly message.
  Hub.gemini = function (prompt, opts) {
    opts = opts || {};
    var s = Hub.settings();
    if (!s.key) return Promise.reject(new Error("No API key. Click \u2699 Live AI to add one."));
    var cacheKey = s.model + "::" + (opts.cacheTag || prompt);
    var cache = read(LS.cache, {});
    if (!opts.noCache && cache[cacheKey]) return Promise.resolve(cache[cacheKey]);

    var url = "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(s.model) + ":generateContent?key=" + encodeURIComponent(s.key);
    var body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        maxOutputTokens: opts.maxTokens || 320,
        temperature: opts.temperature == null ? 0.9 : opts.temperature
      }
    };
    write(LS.calls, Hub.callCount() + 1);
    return fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error("Model error (" + r.status + "). Check key/model. " + t.slice(0, 120)); });
      return r.json();
    }).then(function (j) {
      var text = "";
      try { text = j.candidates[0].content.parts.map(function (p) { return p.text || ""; }).join(""); } catch (e) {}
      if (!text) throw new Error("Empty response from model.");
      cache[cacheKey] = text; write(LS.cache, cache);
      return text;
    });
  };

  /* ---------- sortable engine (delegation / risk / data) ----------
     config = {
       cards:   [{id,text,correct,partial?,explain}],
       columns: [{id,title,hint,tag(color)}],
       columnLayout: "grid-cols" css value (optional),
       mountTray: el, mountCols: el,
       shuffle: true
     }
  ------------------------------------------------------------------ */
  Hub.makeSorter = function (cfg) {
    var placed = {};                 // cardId -> columnId (or "tray")
    var selected = null;             // currently picked card element
    var checked = false;
    var cards = cfg.shuffle === false ? cfg.cards.slice() : shuffle(cfg.cards.slice());
    var tray = cfg.mountTray, colsWrap = cfg.mountCols;

    // build columns
    colsWrap.className = "columns";
    if (cfg.columnLayout) colsWrap.style.gridTemplateColumns = cfg.columnLayout;
    else colsWrap.style.gridTemplateColumns = "repeat(" + cfg.columns.length + ",1fr)";
    var slots = {};
    cfg.columns.forEach(function (c) {
      var col = document.createElement("div");
      col.className = "column"; col.dataset.col = c.id;
      col.innerHTML = (c.tag ? '<span class="tag" style="background:' + c.tag + '"></span>' : "") +
        '<h3>' + esc(c.title) + '</h3><div class="hint">' + esc(c.hint || "") + '</div>' +
        '<div class="slot"></div>';
      slots[c.id] = col.querySelector(".slot");
      wireDrop(col, c.id);
      colsWrap.appendChild(col);
    });

    // build cards into tray
    tray.innerHTML = '<div class="tray-label">Unplaced tasks \u2014 drag into a column, or tap a task then tap a column</div>';
    var elById = {};
    cards.forEach(function (card) {
      var chip = document.createElement("div");
      chip.className = "card-chip"; chip.tabIndex = 0; chip.dataset.id = card.id;
      chip.setAttribute("draggable", "true");
      chip.innerHTML = '<span class="ctext">' + esc(card.text) + '</span>';
      elById[card.id] = chip;
      placed[card.id] = "tray";
      wireCard(chip, card);
      tray.appendChild(chip);
    });

    function wireCard(chip, card) {
      chip.addEventListener("click", function () { if (!checked) select(chip); });
      chip.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!checked) select(chip); }
      });
      chip.addEventListener("dragstart", function (e) {
        if (checked) return; select(chip); chip.classList.add("dragging");
        try { e.dataTransfer.setData("text/plain", card.id); e.dataTransfer.effectAllowed = "move"; } catch (x) {}
      });
      chip.addEventListener("dragend", function () { chip.classList.remove("dragging"); });
    }
    function wireDrop(col, colId) {
      col.addEventListener("click", function (e) {
        if (checked) return;
        // clicking empty column area places the selected card
        if (selected && !e.target.closest(".card-chip")) moveTo(selected.dataset.id, colId);
      });
      col.addEventListener("dragover", function (e) { if (checked) return; e.preventDefault(); col.classList.add("dropready"); });
      col.addEventListener("dragleave", function () { col.classList.remove("dropready"); });
      col.addEventListener("drop", function (e) {
        if (checked) return; e.preventDefault(); col.classList.remove("dropready");
        var id = ""; try { id = e.dataTransfer.getData("text/plain"); } catch (x) {}
        if (id) moveTo(id, colId);
      });
    }
    // clicking the tray places selected back
    tray.addEventListener("click", function (e) {
      if (checked || !selected) return;
      if (!e.target.closest(".card-chip")) moveTo(selected.dataset.id, "tray");
    });
    tray.addEventListener("dragover", function (e) { if (!checked) { e.preventDefault(); } });
    tray.addEventListener("drop", function (e) {
      if (checked) return; e.preventDefault();
      var id = ""; try { id = e.dataTransfer.getData("text/plain"); } catch (x) {}
      if (id) moveTo(id, "tray");
    });

    function select(chip) {
      if (selected === chip) { chip.classList.remove("selected"); selected = null; return; }
      if (selected) selected.classList.remove("selected");
      selected = chip; chip.classList.add("selected");
    }
    function moveTo(cardId, colId) {
      var chip = elById[cardId];
      placed[cardId] = colId;
      (colId === "tray" ? tray : slots[colId]).appendChild(chip);
      chip.classList.remove("selected"); if (selected === chip) selected = null;
    }

    function allPlaced() {
      return cards.every(function (c) { return placed[c.id] && placed[c.id] !== "tray"; });
    }
    function check() {
      if (checked) return null;
      if (!allPlaced()) { Hub.toast("Place every task in a column first", true); return null; }
      checked = true;
      var score = 0, max = cards.length;
      cards.forEach(function (card) {
        var chip = elById[card.id]; var where = placed[card.id];
        chip.setAttribute("draggable", "false"); chip.tabIndex = -1;
        var cls = "wrong", pts = 0;
        if (where === card.correct) { cls = "correct"; pts = 1; }
        else if (card.partial && card.partial.indexOf(where) > -1) { cls = "partial"; pts = 0.5; }
        score += pts;
        chip.classList.add(cls);
        var fb = document.createElement("span"); fb.className = "fb";
        fb.textContent = (pts === 1 ? "\u2713 " : pts === 0.5 ? "\u2248 " : "\u2717 ") + (card.explain || "");
        chip.appendChild(fb);
      });
      score = Math.round(score * 10) / 10;
      Hub.saveScore(cfg.id, score, max);
      return { score: score, max: max };
    }
    function reset() {
      checked = false; selected = null;
      cards.forEach(function (card) {
        var chip = elById[card.id];
        chip.className = "card-chip"; chip.setAttribute("draggable", "true"); chip.tabIndex = 0;
        var fb = chip.querySelector(".fb"); if (fb) fb.remove();
        placed[card.id] = "tray"; tray.appendChild(chip);
      });
    }
    return { check: check, reset: reset };
  };

  /* ---------- helpers ---------- */
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function escapeAttr(s) { return esc(s).replace(/'/g, "&#39;"); }
  Hub.esc = esc;

  global.Hub = Hub;
})(window);
