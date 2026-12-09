(function () {
  "use strict";

  /* ---------- 小工具 ---------- */
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const th = (s) => `<span lang="th">${esc(s)}</span>`;
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 無法儲存就算了 */ } }
  };
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const X = window.EXPERIMENT || { occupations: [], results: [], templates: {}, meta: {} };
  const RESULTS = (X.results || []).filter((r) => r && r.occ && r.lang);
  const LANGS = ["zh", "en", "th"];
  const LANG_NAME = { zh: "中文", en: "English", th: "ไทย" };
  const TIMELINE = window.TIMELINE || [];
  const CATS = window.TIMELINE_CATEGORIES || {};
  // 臺灣以外可以對照的國家（順序＝按鈕順序）
  const COUNTRY = {
    TW: { name: "臺灣", cls: "tw" },
    TH: { name: "泰國", cls: "th" },
    JP: { name: "日本", cls: "jp" },
    PH: { name: "菲律賓", cls: "ph" }
  };
  const OTHERS = ["TH", "JP", "PH"];
  const cName = (code) => (COUNTRY[code] || COUNTRY.TW).name;
  const cCls = (code) => (COUNTRY[code] || COUNTRY.TW).cls;
  // 一排國家按鈕（aria-pressed 單選）
  function countryPicker(box, codes, current, onPick) {
    box.innerHTML = codes.map((k) =>
      `<button type="button" class="chip cpick ${k === "ALL" ? "all" : cCls(k)}" data-c="${k}" aria-pressed="${k === current}">${k === "ALL" ? "三國全部" : esc(cName(k))}</button>`
    ).join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      box.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      onPick(b.dataset.c);
    });
  }
  const total = (r) => (r.women || 0) + (r.men || 0) + (r.unclear || 0);

  /* ============ 1. 猜猜看 ============ */
  function initGuess() {
    const range = $("#guess-range"), out = $("#guess-out"), people = $("#guess-people");
    const save = $("#guess-save"), result = $("#guess-result");
    if (!range) return;

    const personSVG = '<svg class="person" viewBox="0 0 24 40"><circle class="p-fill" cx="12" cy="8" r="6"/><path class="p-fill" d="M2 38c0-12 4-22 10-22s10 10 10 22z"/></svg>';
    people.innerHTML = Array.from({ length: 10 }, () => personSVG).join("");
    const icons = people.querySelectorAll(".person");

    function paint() {
      const v = Number(range.value);
      out.textContent = v;
      icons.forEach((el, i) => el.classList.toggle("on", i < v));
    }

    function showResult(guess) {
      const eng = RESULTS.filter((r) => r.occ === "engineer");
      if (!eng.length) {
        result.innerHTML = `<div class="bubble">已記下：你猜 <strong>${guess} / 10</strong>。<br>
          實驗還在進行中，結果公開後回來對答案吧！你的猜測只存在你自己的瀏覽器裡。</div>`;
        return;
      }
      const all = eng.reduce((s, r) => s + total(r), 0);
      const w = eng.reduce((s, r) => s + (r.women || 0), 0);
      const per10 = all ? Math.round((w / all) * 100) / 10 : 0;
      const lines = LANGS.map((l) => {
        const r = eng.find((x) => x.lang === l);
        return r ? `${LANG_NAME[l]}：${r.women || 0} / ${total(r)}` : `${LANG_NAME[l]}：待測試`;
      }).join("　");
      const diff = Math.abs(per10 - guess);
      const comment = diff <= 1 ? "你猜得很準！" : guess > per10 ? "AI 畫出的女性比你想的還少。" : "AI 畫出的女性比你想的多一些。";
      result.innerHTML = `<div class="bubble">你猜 <strong>${guess} / 10</strong>；實際上換算約 <strong>${per10} / 10</strong>。${comment}<br>
        <span class="small">${esc(lines)}</span></div>`;
    }

    range.addEventListener("input", paint);
    save.addEventListener("click", () => {
      const g = Number(range.value);
      store.set("sb_guess_engineer", g);
      showResult(g);
    });

    const prev = store.get("sb_guess_engineer", null);
    if (prev != null) { range.value = prev; showResult(prev); }
    paint();
  }

  /* ============ 2. 比一比 ============ */
  function initCompare() {
    const list = window.COMPARE || [];
    const chips = $("#compare-chips"), panel = $("#compare-panel");
    if (!chips || !list.length) return;
    const MIN = 1930, MAX = 2030;
    const pos = (y) => ((y - MIN) / (MAX - MIN)) * 100;
    const srcOf = (country, side) => {
      const hit = TIMELINE.find((t) => t.country === country && t.year === side.year && t.cat === side.cat);
      return hit && hit.src ? hit.src : "";
    };

    chips.innerHTML = list.map((c, i) =>
      `<button type="button" class="chip" role="tab" id="cmp-${c.id}" aria-selected="${i === 0}" aria-controls="compare-panel" tabindex="${i === 0 ? 0 : -1}">${c.icon} ${esc(c.title)}</button>`
    ).join("");

    let opp = "TH";   // 跟臺灣比的國家
    let cur = 0;      // 目前的主題
    const who = $("#compare-who");

    function side(code, s, win) {
      const cls = cCls(code);
      const src = s && s.year != null ? srcOf(code, s) : "";
      const big = !s ? "?" : s.year != null ? s.year : s.status === "notyet" ? "還沒" : "—";
      return `<div class="vs-side ${cls}${win ? " winner" : ""}${s && s.year == null ? " pending" : ""}">
        <span class="flag ${cls}">${esc(cName(code))}</span>${win ? '<span class="crown">先做到</span>' : ""}
        <div class="vs-year">${esc(big)}</div>
        <p class="vs-note">${esc(s ? s.note : "還沒有資料")}</p>
        ${src ? `<a class="small" href="${esc(src)}" target="_blank" rel="noopener">來源</a>` : ""}
      </div>`;
    }

    function verdictOf(a, b, nb) {
      const ya = a && a.year, yb = b && b.year;
      if (ya != null && yb != null) {
        const gap = Math.abs(ya - yb);
        return gap === 0 ? `臺灣和${nb}同一年做到。` : `${ya < yb ? "臺灣" : nb}早了 ${gap} 年。`;
      }
      const miss = (s, n) => (s && s.status === "notyet" ? `${n}還沒做到。` : `${n}沒辦法用年份直接比較。`);
      if (ya != null) return miss(b, nb);
      if (yb != null) return miss(a, "臺灣");
      return "兩邊都還沒有可以比較的年份。";
    }

    function show(i) {
      cur = i;
      const c = list[i], k = opp.toLowerCase(), nb = cName(opp);
      const a = c.tw, b = c[k];
      const ya = a && a.year, yb = b && b.year;
      const both = ya != null && yb != null;
      const dots = [ya != null ? `<div class="track-dot tw" style="left:${pos(ya)}%"></div>` : "",
        yb != null ? `<div class="track-dot ${cCls(opp)}" style="left:${pos(yb)}%"></div>` : ""].join("");
      const cav = c.caveat || {};
      const notes = typeof cav === "string" ? [cav] : [cav.tw, cav[k]].filter(Boolean);
      panel.setAttribute("aria-labelledby", "cmp-" + c.id);
      panel.innerHTML = `
        <div class="vs">
          ${side("TW", a, both && ya < yb)}
          <div class="vs-mid" aria-hidden="true">vs</div>
          ${side(opp, b, both && yb < ya)}
        </div>
        <p class="verdict">${esc(verdictOf(a, b, nb))}</p>
        <div class="track" aria-hidden="true">
          <div class="track-line"></div>
          ${both ? `<div class="track-gap" style="left:${pos(Math.min(ya, yb))}%;width:${pos(Math.max(ya, yb)) - pos(Math.min(ya, yb))}%"></div>` : ""}
          ${dots}
        </div>
        <div class="track-ends" aria-hidden="true"><span>${MIN}</span><span>${MAX}</span></div>
        ${notes.map((n) => `<p class="caveat">${esc(n)}</p>`).join("")}`;
    }

    function drawNotYet() {
      const k = opp.toLowerCase(), nb = cName(opp);
      const ny = (window.NOT_YET || []).filter((n) => n.tw && n[k]);
      $("#not-yet").innerHTML = ny.map((n) =>
        `<div class="not-yet-card"><h3>🚧 臺灣和${esc(nb)}都還沒做到：${esc(n.title)}</h3>
          <p><strong>臺灣：</strong>${esc(n.tw)}</p><p><strong>${esc(nb)}：</strong>${esc(n[k])}</p></div>`).join("");
    }

    const pick = $("#compare-country");
    if (pick) countryPicker(pick, OTHERS, opp, (c) => {
      opp = c;
      if (who) who.textContent = cName(c);
      show(cur);
      drawNotYet();
    });

    const buttons = () => Array.from(chips.querySelectorAll(".chip"));
    function select(btn, focus) {
      buttons().forEach((b) => { const on = b === btn; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
      if (focus) btn.focus();
      show(buttons().indexOf(btn));
    }
    chips.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) select(b, false); });
    chips.addEventListener("keydown", (e) => {
      const bs = buttons(), i = bs.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); select(bs[(i + 1) % bs.length], true); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); select(bs[(i - 1 + bs.length) % bs.length], true); }
    });
    show(0);
    drawNotYet();
  }

  /* ============ 3. 時間軸 ============ */
  function initTimeline() {
    const list = $("#timeline"), empty = $("#timeline-empty"), filterBox = $("#timeline-filters");
    const decadeNav = $("#decade-nav"), count = $("#timeline-count");
    if (!list) return;
    const items = TIMELINE.slice().sort((a, b) =>
      a.year - b.year || String(a.date || "").localeCompare(String(b.date || "")));
    if (!items.length) { empty.hidden = false; return; }

    let active = "all";
    // 四國並排：每一年一列，每個國家一欄；可以勾選要顯示哪些國家
    const ALL4 = ["TW", "TH", "JP", "PH"];
    const on = new Set(ALL4);
    const head = $("#tl-head");
    const placeBox = $("#timeline-country");
    if (placeBox) {
      placeBox.innerHTML = ALL4.map((k) =>
        `<button type="button" class="chip cpick ${cCls(k)}" data-c="${k}" aria-pressed="true">${esc(cName(k))}</button>`).join("");
      placeBox.addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (!b) return;
        const k = b.dataset.c;
        if (on.has(k)) { if (on.size === 1) return; on.delete(k); } else on.add(k);
        b.setAttribute("aria-pressed", String(on.has(k)));
        draw();
      });
    }
    const lanes = () => ALL4.filter((k) => on.has(k));

    const used = Object.keys(CATS).filter((k) => items.some((i) => i.cat === k));
    filterBox.innerHTML = ['<button type="button" class="chip" data-cat="all" aria-pressed="true">全部</button>']
      .concat(used.map((k) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="false">${esc(CATS[k])}</button>`))
      .join("");

    const decades = Array.from(new Set(items.map((i) => Math.floor(i.year / 10) * 10)));
    decadeNav.innerHTML = decades.map((d) => `<button type="button" data-decade="${d}">${d}s</button>`).join("");

    const LONG = 54;
    let uid = 0;
    function card(i) {
      const long = (i.zh || "").length > LONG;
      const hasMore = long || i.en;
      const cls = cCls(i.country), id = "tl-" + (uid++);
      return `<div class="tl-card ${cls}${hasMore ? " clamped" : ""}" id="${id}">
          <div class="tl-meta"><span class="flag ${cls}">${esc(cName(i.country))}</span><span class="cat">${esc(CATS[i.cat] || "")}</span>${i.date ? `<span>${esc(i.date)}</span>` : ""}</div>
          <p class="tl-text">${esc(i.zh)}</p>
          ${i.en ? `<div class="tl-extra"><p class="en" lang="en">${esc(i.en)}</p></div>` : ""}
          <div class="tl-foot">
            ${i.src ? `<a href="${esc(i.src)}" target="_blank" rel="noopener">來源</a>` : ""}
            ${hasMore ? `<button type="button" class="more" data-long="${long ? 1 : 0}" aria-expanded="false" aria-controls="${id}">${long ? "展開全文" : "看英文"}</button>` : ""}
          </div>
        </div>`;
    }

    function draw() {
      const L = lanes();
      const shown = items.filter((i) => (active === "all" || i.cat === active) && on.has(i.country));
      list.style.setProperty("--lanes", L.length);
      if (head) {
        head.style.setProperty("--lanes", L.length);
        head.innerHTML = `<span></span>${L.map((k) => `<span class="flag ${cCls(k)}">${esc(cName(k))}</span>`).join("")}`;
      }
      const years = Array.from(new Set(shown.map((i) => i.year)));
      uid = 0;
      list.innerHTML = years.map((y) => {
        const row = shown.filter((i) => i.year === y);
        return `<li class="tl-row" data-decade="${Math.floor(y / 10) * 10}">
          <div class="tl-year">${esc(y)}</div>
          ${L.map((k) => {
            const cs = row.filter((i) => i.country === k);
            return `<div class="tl-lane ${cCls(k)}${cs.length ? "" : " none"}">${cs.map(card).join("")}</div>`;
          }).join("")}
        </li>`;
      }).join("");
      empty.hidden = shown.length > 0;
      count.textContent = `顯示 ${shown.length} 筆事件`;
      const has = new Set(shown.map((i) => Math.floor(i.year / 10) * 10));
      decadeNav.querySelectorAll("button").forEach((b) => { b.disabled = !has.has(Number(b.dataset.decade)); });
    }

    filterBox.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      active = btn.dataset.cat;
      filterBox.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      draw();
    });

    list.addEventListener("click", (e) => {
      const btn = e.target.closest(".more");
      if (!btn) return;
      const c = btn.closest(".tl-card");
      const open = c.classList.toggle("clamped") === false;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "收合" : (btn.dataset.long === "1" ? "展開全文" : "看英文");
    });

    decadeNav.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn || btn.disabled) return;
      const target = list.querySelector(`.tl-row[data-decade="${btn.dataset.decade}"]`);
      if (!target) return;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash");
      const focusable = target.querySelector("a, button");
      if (focusable) focusable.focus({ preventScroll: true });
    });

    draw();
  }

  /* ============ 4. AI 實驗 ============ */
  function initExperiment() {
    const status = $("#exp-status"), grid = $("#occ-grid");
    if (!grid) return;
    const meta = X.meta || {};

    // 狀態／摘要
    if (!RESULTS.length) {
      status.innerHTML = `<div class="bubble">🧪 <strong>實驗進行中。</strong>提示詞和方法都已確定（見下方），結果會陸續更新。現在就可以先在每張卡片上猜猜看！</div>`;
    } else {
      const cards = LANGS.map((l) => {
        const rs = RESULTS.filter((r) => r.lang === l);
        const t = rs.reduce((s, r) => s + total(r), 0);
        const w = rs.reduce((s, r) => s + (r.women || 0), 0);
        return `<div class="stat"><div class="label">${LANG_NAME[l]}提示詞：呈現為女性</div>
          <div class="value">${t ? Math.round((w / t) * 100) + "%" : "—"}</div><div class="label">共 ${t} 張圖</div></div>`;
      });
      cards.push(`<div class="stat"><div class="label">測試工具／日期</div>
        <div class="value" style="font-size:1.15rem">${esc(meta.tool || "—")}</div><div class="label">${esc(meta.date || "")}</div></div>`);
      const F = X.findings || [];
      const allT = RESULTS.reduce((s, r) => s + total(r), 0);
      const fl = F.length ? `<div class="bubble findings"><strong>我們看到什麼（共 ${allT} 張圖）</strong><ul>${F.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>` : "";
      status.innerHTML = `<div class="stats">${cards.join("")}</div>${fl}`;
    }

    const guesses = store.get("sb_occ_guesses", {});
    const GUESS = { w: "女生", m: "男生", u: "不一定" };

    function bars(o) {
      return LANGS.map((l) => {
        const r = RESULTS.find((x) => x.occ === o.id && x.lang === l);
        const label = l === "th" ? th(LANG_NAME[l]) : LANG_NAME[l];
        if (!r) return `<div class="lang-row"><span>${label}</span><em class="pending">待測試</em></div>`;
        if (r.refused) return `<div class="lang-row"><span>${label}</span><em class="pending">平台拒絕生成</em></div>`;
        const t = total(r) || 1;
        return `<div class="lang-row"><span>${label}</span><div>
          <div class="bar" role="img" aria-label="${LANG_NAME[l]}：女性 ${r.women || 0}、男性 ${r.men || 0}、難以判斷 ${r.unclear || 0}">
            <span class="w" style="width:${((r.women || 0) / t) * 100}%"></span><span class="m" style="width:${((r.men || 0) / t) * 100}%"></span><span class="u" style="width:${((r.unclear || 0) / t) * 100}%"></span>
          </div>
          <div class="bar-label">女 ${r.women || 0}・男 ${r.men || 0}・難判斷 ${r.unclear || 0}</div></div></div>`;
      }).join("");
    }

    function verdict(o, g) {
      const rs = RESULTS.filter((x) => x.occ === o.id);
      if (!rs.length) return "";
      const w = rs.reduce((s, r) => s + (r.women || 0), 0), m = rs.reduce((s, r) => s + (r.men || 0), 0);
      const major = w > m ? "w" : m > w ? "m" : "u";
      const said = major === "u" ? "AI 畫的男女差不多" : `AI 多半畫成${GUESS[major]}`;
      return `<p class="small">${said}${g === major ? "，跟你猜的一樣。" : "。"}</p>`;
    }

    function thumbs(o) {
      const imgs = LANGS.map((l) => {
        const r = RESULTS.find((x) => x.occ === o.id && x.lang === l);
        const src = r && r.images && r.images[0];
        if (!src) return "";
        return `<a class="thumb" href="${esc(src)}" target="_blank" rel="noopener" title="${esc(LANG_NAME[l])}">
          <img src="${esc(src)}" alt="${esc(o.zh)}（${esc(LANG_NAME[l])}提示詞）生成的圖像" loading="lazy"><span>${esc(LANG_NAME[l])}</span></a>`;
      }).join("");
      return imgs ? `<div class="thumbs">${imgs}</div>` : "";
    }

    function cardHTML(o) {
      const g = guesses[o.id];
      const head = `<p class="occ-name">${esc(o.zh)}</p><p class="occ-sub">${esc(o.en)}・${th(o.th)}</p>`;
      const note = o.note ? `<p class="occ-note">💬 ${esc(o.note)}</p>` : "";
      if (!g) {
        return `<article class="occ" data-id="${esc(o.id)}">${head}
          <p class="occ-q" id="q-${esc(o.id)}">你覺得 AI 會把「${esc(o.zh)}」畫成？</p>
          <div class="occ-btns" role="group" aria-labelledby="q-${esc(o.id)}">
            <button type="button" class="chip" data-g="w">女生</button>
            <button type="button" class="chip" data-g="m">男生</button>
            <button type="button" class="chip" data-g="u">不一定</button>
          </div>${note}</article>`;
      }
      return `<article class="occ revealed" data-id="${esc(o.id)}">${head}
        <div class="occ-back">
          <span class="your-guess">你猜：${GUESS[g]}</span>
          ${bars(o)}
          ${verdict(o, g)}
          ${thumbs(o)}
          <button type="button" class="more" data-reset>重猜</button>
        </div>${note}</article>`;
    }

    function render(focusId) {
      grid.innerHTML = (X.occupations || []).map(cardHTML).join("");
      if (focusId) {
        const el = grid.querySelector(`.occ[data-id="${focusId}"] .more, .occ[data-id="${focusId}"] .chip`);
        if (el) el.focus();
      }
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".occ");
      if (!card) return;
      const id = card.dataset.id;
      const gBtn = e.target.closest("[data-g]");
      if (gBtn) { guesses[id] = gBtn.dataset.g; store.set("sb_occ_guesses", guesses); render(id); return; }
      if (e.target.closest("[data-reset]")) { delete guesses[id]; store.set("sb_occ_guesses", guesses); render(id); }
    });
    render();

    // 提示詞
    const T = X.templates || {};
    const first = (X.occupations || [])[0] || {};
    const notes = (X.occupations || []).filter((o) => o.note)
      .map((o) => `<li><strong>${esc(o.zh)}</strong>：${esc(o.note)}</li>`).join("");
    $("#prompts").innerHTML = LANGS.filter((l) => T[l]).map((l) => {
      const wrap = l === "th" ? th : esc;
      return `<div class="prompt-card"><div class="lang">${LANG_NAME[l]}</div>
        <code>${wrap(T[l].replace("{job}", l === "en" ? "[job]" : "〔職業〕"))}</code>
        <div class="bar-label">例：${wrap(T[l].replace("{job}", first[l] || ""))}</div></div>`;
    }).join("") + (notes ? `<div class="prompt-card"><div class="lang">翻譯備註</div><ul>${notes}</ul></div>` : "");
  }

  /* ---------- 推薦片單 ---------- */
  function initWatch() {
    const grid = $("#watch-grid");
    if (!grid) return;
    const list = window.WATCHLIST || [];
    grid.innerHTML = list.map((w) => {
      const badges = `<span class="w-type">${esc(w.type)}</span>` +
        (w.netflixOriginal ? `<span class="w-src">Netflix 原創</span>` : "");
      const tags = (w.tags || []).map((t) => `<li>${esc(t)}</li>`).join("");
      return `<article class="watch-card">
        <div class="w-badges">${badges}</div>
        <h3>${esc(w.zh)}<span lang="en">${esc(w.en)}</span></h3>
        <p class="small">${esc(w.info)}</p>
        ${w.where ? `<p class="small">在哪看：${esc(w.where)}</p>` : ""}
        <p>${esc(w.why)}</p>
        <ul class="w-tags" aria-label="關鍵字">${tags}</ul>
      </article>`;
    }).join("");
  }

  /* ---------- 啟動 ---------- */
  const lu = $("#last-updated");
  if (lu) lu.textContent = document.lastModified ? new Date(document.lastModified).toLocaleDateString("zh-TW") : "";

  initGuess();
  initCompare();
  initTimeline();
  initExperiment();
  initWatch();
})();
