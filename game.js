(() => {
  "use strict";

  const STORAGE_KEY = "jeopardy-navidad-2026";
  const LETTERS = ["A", "B", "C", "D"];
  const D = GAME_DATA;
  const $ = (sel) => document.querySelector(sel);

  // ---------------------------------------------------------------- state
  let state = load() || { teams: [], used: {}, finalDone: false };
  let current = null; // the question currently open

  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function load() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
  }

  // ---------------------------------------------------------------- helpers
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const c of children) node.append(c);
    return node;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const money = (n) => (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("es-MX");
  const typing = () => ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName);

  // ---------------------------------------------------------------- snow
  function makeSnow() {
    const snow = $("#snow");
    for (let i = 0; i < 45; i++) {
      const f = el("span", { class: "flake" }, Math.random() < .5 ? "❄" : "•");
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = 6 + Math.random() * 14 + "px";
      f.style.animationDuration = 8 + Math.random() * 14 + "s";
      f.style.animationDelay = -Math.random() * 20 + "s";
      f.style.opacity = .3 + Math.random() * .6;
      f.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
      snow.append(f);
    }
  }

  // ---------------------------------------------------------------- setup
  function renderSetup(names) {
    const box = $("#team-inputs");
    box.innerHTML = "";
    names.forEach((name) => addTeamInput(name));
  }

  function addTeamInput(name = "") {
    const box = $("#team-inputs");
    if (box.children.length >= 6) return;
    const n = box.children.length + 1;
    const input = el("input", { type: "text", placeholder: `Equipo ${n}` });
    input.value = name;
    const row = el("div", { class: "team-input" }, input,
      el("button", {
        class: "btn ghost small",
        title: "Quitar",
        onclick: () => { if (box.children.length > 1) row.remove(); },
      }, "✕"));
    box.append(row);
  }

  function startGame() {
    const inputs = [...document.querySelectorAll("#team-inputs input")];
    state.teams = inputs.map((inp, i) => ({
      name: inp.value.trim() || `Equipo ${i + 1}`,
      score: 0,
    }));
    state.used = {};
    state.finalDone = false;
    save();
    showGame();
  }

  function showGame() {
    $("#setup").classList.add("hidden");
    $("#game").classList.remove("hidden");
    renderBoard();
    renderScores();
  }

  function resetGame() {
    if (!confirm("¿Reiniciar el juego? Se borran los puntos y el tablero.")) return;
    const names = state.teams.map((t) => t.name);
    state = { teams: [], used: {}, finalDone: false };
    localStorage.removeItem(STORAGE_KEY);
    $("#game").classList.add("hidden");
    $("#setup").classList.remove("hidden");
    renderSetup(names.length ? names : ["Equipo 1", "Equipo 2"]);
  }

  // ---------------------------------------------------------------- board
  function renderBoard() {
    const board = $("#board");
    board.innerHTML = "";
    board.style.setProperty("--cols", D.categories.length);
    board.style.setProperty("--rows", D.values.length);

    D.categories.forEach((c) => board.append(el("div", { class: "cat" }, c.name)));

    D.values.forEach((value, qi) => {
      D.categories.forEach((cat, ci) => {
        const key = `${ci}-${qi}`;
        const used = !!state.used[key];
        board.append(el("div", {
          class: "tile" + (used ? " used" : ""),
          onclick: () => {
            if (used && !confirm("Esta pregunta ya salió. ¿Abrirla otra vez?")) return;
            openQuestion(ci, qi);
          },
        }, money(value)));
      });
    });
  }

  function renderScores() {
    const sb = $("#scoreboard");
    sb.innerHTML = "";
    state.teams.forEach((t, i) => {
      sb.append(el("div", { class: "team-card" },
        el("div", { class: "name" }, t.name),
        el("div", { class: "score" + (t.score < 0 ? " neg" : "") }, money(t.score)),
        el("div", { class: "adjust" },
          el("button", { class: "btn ghost small", onclick: () => addScore(i, -100) }, "−100"),
          el("button", { class: "btn ghost small", onclick: () => addScore(i, 100) }, "+100"),
        ),
      ));
    });
  }

  function addScore(i, delta) {
    state.teams[i].score += delta;
    save();
    renderScores();
  }

  // ---------------------------------------------------------------- question
  function openQuestion(ci, qi) {
    const cat = D.categories[ci];
    const q = cat.questions[qi];
    if (!q) return;

    current = {
      key: `${ci}-${qi}`,
      q,
      value: D.values[qi],
      order: shuffle(q.options.map((text, idx) => ({ text, correct: idx === 0 }))),
      revealed: false,
      awards: {},      // teamIndex -> +1 | -1
      ddTeam: null,
    };

    state.used[current.key] = true;
    save();
    renderBoard();

    $("#q-category").textContent = cat.name;
    $("#q-value").textContent = money(current.value);
    $("#video-wrap").classList.add("hidden");
    $("#video-wrap").innerHTML = "";
    $("#btn-video").classList.add("hidden");
    $("#btn-reveal").classList.remove("hidden");

    if (q.dailyDouble) {
      showDailyDouble();
    } else {
      $("#dd-panel").classList.add("hidden");
      showQuestionBody();
    }
    $("#modal").classList.remove("hidden");
  }

  function showDailyDouble() {
    $("#q-body").classList.add("hidden");
    $("#dd-panel").classList.remove("hidden");
    const sel = $("#dd-team");
    sel.innerHTML = "";
    state.teams.forEach((t, i) => sel.append(el("option", { value: i }, t.name)));
    const updateMax = () => {
      const t = state.teams[sel.value];
      const max = Math.max(t.score, Math.max(...D.values));
      $("#dd-wager").max = max;
      $("#dd-max").textContent = `Puede apostar hasta ${money(max)}`;
    };
    sel.onchange = updateMax;
    updateMax();
    $("#dd-wager").value = current.value;
  }

  function confirmDailyDouble() {
    const ti = Number($("#dd-team").value);
    const max = Number($("#dd-wager").max);
    let wager = Math.round(Number($("#dd-wager").value) || 0);
    wager = Math.min(Math.max(wager, 0), max);
    current.ddTeam = ti;
    current.value = wager;
    $("#q-value").textContent = `${state.teams[ti].name} apuesta ${money(wager)}`;
    $("#dd-panel").classList.add("hidden");
    showQuestionBody();
  }

  function showQuestionBody() {
    $("#q-body").classList.remove("hidden");
    $("#q-text").textContent = current.q.question;
    renderOptions($("#options"), current.order, false);
    renderAward();
  }

  function renderOptions(container, order, revealed) {
    container.innerHTML = "";
    order.forEach((o, i) => {
      const cls = "option" + (revealed ? (o.correct ? " correct" : " wrong") : "");
      container.append(el("div", { class: cls },
        el("span", { class: "letter" }, LETTERS[i]),
        el("span", {}, o.text)));
    });
  }

  function reveal() {
    if (!current || current.revealed || $("#q-body").classList.contains("hidden")) return;
    current.revealed = true;
    renderOptions($("#options"), current.order, true);
    $("#btn-reveal").classList.add("hidden");
    $("#btn-video").classList.remove("hidden");
  }

  function playVideo(wrap, video) {
    wrap.classList.remove("hidden");
    wrap.innerHTML = "";
    if (!video || (!video.youtube && !video.file && !video.image)) {
      wrap.append(el("div", { class: "no-video" }, "Esta pregunta no tiene video (todavía)."));
      return;
    }
    if (video.image) {
      wrap.append(el("img", { src: video.image, alt: "" }));
    } else if (video.youtube) {
      const params = new URLSearchParams({ autoplay: 1, rel: 0 });
      if (video.start) params.set("start", video.start);
      if (video.end) params.set("end", video.end);
      wrap.append(el("iframe", {
        src: `https://www.youtube.com/embed/${encodeURIComponent(video.youtube)}?${params}`,
        allow: "autoplay; encrypted-media; fullscreen",
        allowfullscreen: "",
        referrerpolicy: "strict-origin-when-cross-origin",
      }));
    } else {
      let src = video.file;
      if (video.start || video.end) src += `#t=${video.start || 0}${video.end ? "," + video.end : ""}`;
      const v = el("video", { src, controls: "", autoplay: "" });
      if (video.loop) v.loop = true; // for GIF-style clips
      wrap.append(v);
    }
    wrap.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function renderAward() {
    const box = $("#award");
    box.innerHTML = "";
    const teams = current.ddTeam !== null ? [current.ddTeam] : state.teams.map((_, i) => i);
    teams.forEach((i) => {
      const a = current.awards[i] || 0;
      box.append(el("div", { class: "award-team" },
        el("span", { class: "name" }, state.teams[i].name),
        el("button", { class: "btn gold small" + (a === 1 ? " done" : ""), onclick: () => award(i, 1) }, `✔ +${current.value}`),
        el("button", { class: "btn red small" + (a === -1 ? " done" : ""), onclick: () => award(i, -1) }, `✘ −${current.value}`),
      ));
    });
  }

  // Clicking the same button again undoes it; clicking the other switches.
  function award(i, dir) {
    const prev = current.awards[i] || 0;
    const next = prev === dir ? 0 : dir;
    state.teams[i].score += (next - prev) * current.value;
    current.awards[i] = next;
    save();
    renderAward();
    renderScores();
  }

  function closeQuestion() {
    $("#video-wrap").innerHTML = "";
    $("#modal").classList.add("hidden");
    current = null;
  }

  // ---------------------------------------------------------------- final
  let final = null;

  function openFinal() {
    const remaining = D.categories.length * D.values.length - Object.keys(state.used).length;
    if (remaining > 0 && !confirm(`Todavía quedan ${remaining} preguntas. ¿Ir al Jeopardy Final de todos modos?`)) return;

    const f = D.final;
    final = {
      order: shuffle(f.options.map((text, idx) => ({ text, correct: idx === 0 }))),
      wagers: [],
      results: [],
    };

    $("#final-category").textContent = f.category;
    $("#final-wagers").classList.remove("hidden");
    $("#final-body").classList.add("hidden");
    $("#final-results").classList.add("hidden");
    $("#final-judging").classList.add("hidden");
    $("#final-video-wrap").classList.add("hidden");
    $("#final-video-wrap").innerHTML = "";
    $("#final-reveal").classList.remove("hidden");
    $("#final-video").classList.add("hidden");

    const box = $("#final-wager-inputs");
    box.innerHTML = "";
    state.teams.forEach((t) => {
      const max = Math.max(t.score, 0);
      box.append(el("div", { class: "wager-row" },
        el("span", { class: "name" }, `${t.name} (${money(t.score)})`),
        el("input", { type: "number", min: 0, max, step: 100, value: 0 })));
    });

    $("#final").classList.remove("hidden");
  }

  function showFinalQuestion() {
    const inputs = [...document.querySelectorAll("#final-wager-inputs input")];
    final.wagers = inputs.map((inp) => {
      const v = Math.round(Number(inp.value) || 0);
      return Math.min(Math.max(v, 0), Number(inp.max));
    });
    $("#final-wagers").classList.add("hidden");
    $("#final-body").classList.remove("hidden");
    $("#final-text").textContent = D.final.question;
    renderOptions($("#final-options"), final.order, false);
  }

  function revealFinal() {
    renderOptions($("#final-options"), final.order, true);
    $("#final-reveal").classList.add("hidden");
    $("#final-video").classList.remove("hidden");

    final.results = state.teams.map(() => false);
    const box = $("#final-judge-rows");
    box.innerHTML = "";
    state.teams.forEach((t, i) => {
      const yes = el("button", { class: "btn ghost small" }, "✔ Acertó");
      const no = el("button", { class: "btn red small done" }, "✘ Falló");
      const set = (val) => {
        final.results[i] = val;
        yes.className = "btn small " + (val ? "gold" : "ghost");
        no.className = "btn small " + (val ? "ghost" : "red");
      };
      yes.onclick = () => set(true);
      no.onclick = () => set(false);
      box.append(el("div", { class: "judge-row" },
        el("span", { class: "name" }, `${t.name} · ${money(final.wagers[i])}`), yes, no));
    });
    $("#final-judging").classList.remove("hidden");
  }

  function applyFinal() {
    state.teams.forEach((t, i) => {
      t.score += (final.results[i] ? 1 : -1) * final.wagers[i];
    });
    state.finalDone = true;
    save();
    renderScores();

    $("#final-body").classList.add("hidden");
    const res = $("#final-results");
    res.innerHTML = "";
    const ranked = state.teams.slice().sort((a, b) => b.score - a.score);
    const top = ranked[0].score;
    const winners = ranked.filter((t) => t.score === top).map((t) => t.name);
    res.append(el("div", { class: "winner" }, `🎄 ¡${winners.join(" y ")}! 🎄`));
    ranked.forEach((t, i) =>
      res.append(el("div", { class: "result-line" }, `${i + 1}. ${t.name} — ${money(t.score)}`)));
    res.classList.remove("hidden");
  }

  function closeFinal() {
    $("#final-video-wrap").innerHTML = "";
    $("#final").classList.add("hidden");
    final = null;
  }

  // ---------------------------------------------------------------- wiring
  function init() {
    document.title = D.title;
    document.querySelectorAll("[data-title]").forEach((n) => (n.textContent = D.title));
    makeSnow();

    $("#add-team").onclick = () => addTeamInput();
    $("#start-game").onclick = startGame;
    $("#reset-game").onclick = resetGame;
    $("#go-final").onclick = openFinal;

    $("#dd-go").onclick = confirmDailyDouble;
    $("#btn-reveal").onclick = reveal;
    $("#btn-video").onclick = () => playVideo($("#video-wrap"), current.q.video);
    $("#btn-close").onclick = closeQuestion;

    $("#final-show").onclick = showFinalQuestion;
    $("#final-reveal").onclick = revealFinal;
    $("#final-video").onclick = () => playVideo($("#final-video-wrap"), D.final.video);
    $("#final-apply").onclick = applyFinal;
    $("#final-close").onclick = closeFinal;

    document.addEventListener("keydown", (e) => {
      if (typing()) return;
      if (current) {
        if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); reveal(); }
        else if (e.key === "v" || e.key === "V") {
          if (current.revealed) playVideo($("#video-wrap"), current.q.video);
        }
        else if (e.key === "Escape") closeQuestion();
      } else if (final && e.key === "Escape") {
        closeFinal();
      }
    });

    if (state.teams.length) showGame();
    else renderSetup(["Equipo 1", "Equipo 2"]);
  }

  init();
})();
