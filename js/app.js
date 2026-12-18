(function () {
  "use strict";
  const D = window.BOOGIE;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- dates & times ---------- */
  const parse = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmtLong = (iso) => parse(iso).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const fmtShort = (iso) => parse(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const fmtMD = (iso) => parse(iso).toLocaleDateString("en-US", { month: "numeric", day: "numeric" });
  const t12 = (hm) => { let [h, m] = hm.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, "0")}${ap}` : `${h}${ap}`; };
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const weeks = D.weeks.slice().sort((a, b) => a.date.localeCompare(b.date));
  const monthOf = (id) => D.months.find((m) => m.id === id);
  // Next upcoming Tuesday on file (today counts until the night is over)
  const nextWeek = weeks.find((w) => parse(w.date) >= today) || weeks[weeks.length - 1];

  const LEVEL = {
    L1: { tag: "Level 1", cls: "lv1" },
    L2: { tag: "Level 2", cls: "lv2" },
    L2P: { tag: "L-2 Practice", cls: "lv2p" },
    L3: { tag: "Level 3/4", cls: "lv3" },
  };
  const ROOMS = ["Main Ballroom", "Solarium Room"];

  /* ---------- simple data binding for static info ---------- */
  const info = Object.assign({ mailto: "mailto:" + D.info.email }, D.info);
  document.querySelectorAll("[data-bind]").forEach((el) => { el.textContent = info[el.dataset.bind] ?? ""; });
  document.querySelectorAll("[data-bind-href]").forEach((el) => { el.href = info[el.dataset.bindHref]; });
  document.querySelectorAll("[data-bind-src]").forEach((el) => { el.src = info[el.dataset.bindSrc]; });

  /* ---------- announcement ---------- */
  const A = D.announcement;
  if (A && today < parse("2027-02-01") && !sessionStorage.getItem("boogie-ann")) {
    const box = $("#announce");
    box.innerHTML = `<div class="wrap announce-inner"><b>${esc(A.title)}:</b> <span>${esc(A.short)}</span>
      <a href="#prices">Details</a><button aria-label="Dismiss announcement">✕</button></div>`;
    box.hidden = false;
    $("button", box).onclick = () => { box.hidden = true; sessionStorage.setItem("boogie-ann", "1"); };
  }

  /* ---------- helpers that render a week ---------- */
  const people = (arr) => arr.map((p) => `<span class="name">${esc(p)}</span>`).join(" &amp; ");
  const djLine = (s) => s.djs.map((d) => `<span class="dj"><small>${esc(d.slot)}</small> ${esc(d.dj)}</span>`).join("");
  const weekLabel = (w) => `Week ${w.week}`;
  const href = (w) => `#/week/${w.date}`;

  function summaryRows(w) {
    if (w.tba) return `<p class="tba">Lineup coming soon — watch the Boogie email or Facebook.</p>`;
    const byLevel = (lv) => w.sessions.find((s) => s.level === lv);
    return `<dl class="mini">
      ${["L1", "L2", "L3"].map((lv) => { const s = byLevel(lv); return s ? `<div><dt class="${LEVEL[lv].cls}">${LEVEL[lv].tag}</dt><dd>${s.teachers.map(esc).join(" &amp; ")}</dd></div>` : ""; }).join("")}
      <div><dt class="dj-dt">DJs</dt><dd>${w.social.djs.map((d) => esc(d.dj)).join(" · ")}</dd></div>
    </dl>`;
  }

  /* ---------- hero "this Tuesday" ticket ---------- */
  function renderTicket() {
    const w = nextWeek, m = monthOf(w.month);
    const isToday = parse(w.date).getTime() === today.getTime();
    $("#this-week").innerHTML = `
      <div class="ticket-top" style="--mc:${m.color}">
        <p class="ticket-kicker">${isToday ? "Tonight!" : "This Tuesday"}</p>
        <p class="ticket-date">${esc(parse(w.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }))}</p>
        <p class="ticket-meta">${esc(m.label)} · ${weekLabel(w)}</p>
      </div>
      <div class="ticket-body">
        ${w.theme ? `<p class="theme">${esc(w.theme)}</p>` : ""}
        ${w.highlight ? `<p class="highlight">${esc(w.highlight)}</p>` : ""}
        ${w.tba && w.note ? `<p class="highlight">${esc(w.note)}</p>` : ""}
        ${summaryRows(w)}
        <p class="ticket-times">Lessons 7:30 &amp; 8:15 · Social 9–11:30</p>
        <a class="btn btn-hot block" href="${href(w)}">Full night details →</a>
      </div>`;
  }

  /* ---------- typical night timeline ---------- */
  $("#timeline").innerHTML = D.typicalNight
    .map((t) => `<li><span class="tl-time">${esc(t.time)}</span><span class="tl-label">${esc(t.label)}</span><span class="tl-detail">${esc(t.detail)}</span></li>`)
    .join("");

  /* ---------- schedule: month tabs + week cards ---------- */
  let activeMonth = nextWeek.month;
  function renderTabs() {
    $("#month-tabs").innerHTML = D.months
      .map((m) => `<button role="tab" class="tab" style="--mc:${m.color}" aria-selected="${m.id === activeMonth}" data-month="${m.id}">${esc(m.label.replace(/ \d{4}$/, ""))}<small>${m.id.slice(0, 4)}</small></button>`)
      .join("");
    $("#month-tabs").onclick = (e) => {
      const b = e.target.closest("[data-month]");
      if (!b) return;
      activeMonth = b.dataset.month;
      renderTabs(); renderMonth();
    };
  }
  function renderMonth() {
    const m = monthOf(activeMonth);
    const list = weeks.filter((w) => w.month === activeMonth);
    $("#month-panel").innerHTML = `
      <div class="month-head" style="--mc:${m.color}">
        <div>
          <h3>${esc(m.label)}</h3>
          <p>Level 1 beginner series: <b>${fmtMD(m.series.start)} – ${fmtMD(m.series.end)}</b></p>
        </div>
        ${registerButtons(m, true)}
      </div>
      <div class="week-grid">
        ${list.map((w) => {
          const past = parse(w.date) < today, next = w === nextWeek;
          return `<a class="week-card${past ? " past" : ""}${next ? " is-next" : ""}${w.tba ? " is-tba" : ""}" href="${href(w)}" style="--mc:${m.color}">
            <div class="wc-date"><span class="wc-day">${parse(w.date).getDate()}</span><span class="wc-mon">${parse(w.date).toLocaleDateString("en-US", { month: "short" })}</span></div>
            <div class="wc-body">
              <p class="wc-week">${weekLabel(w)}${next ? ` <span class="pill">Up next</span>` : ""}${past ? ` <span class="pill dim">Past</span>` : ""}</p>
              ${w.theme ? `<p class="wc-theme">${esc(w.theme)}</p>` : ""}
              ${w.tba && w.note ? `<p class="wc-note">${esc(w.note)}</p>` : ""}
              ${summaryRows(w)}
              <span class="wc-more">${w.tba ? "Details" : "Full lineup"} →</span>
            </div>
          </a>`;
        }).join("")}
      </div>`;
  }

  function registerButtons(m, compact) {
    if (!m.register) return `<p class="reg-soon">${compact ? "Registration" : "Free-class registration"} links coming soon</p>`;
    return `<div class="reg">
      <a class="btn btn-small btn-lead" href="${esc(m.register.leaders)}" target="_blank" rel="noopener">Leaders: register</a>
      <a class="btn btn-small btn-follow" href="${esc(m.register.followers)}" target="_blank" rel="noopener">Followers: register</a>
    </div>`;
  }

  /* ---------- new dancers: the current / next series ---------- */
  function renderSeries() {
    // The series a newcomer can still join: first month whose week 2 hasn't passed
    const joinable = D.months.find((m) => { const s = parse(m.series.start); s.setDate(s.getDate() + 7); return s >= today; }) || D.months[D.months.length - 1];
    $("#series-box").innerHTML = `
      <p class="series-title">${esc(joinable.label.replace(/ \d{4}$/, ""))} Beginner Basics series</p>
      <p class="series-dates">${fmtLong(joinable.series.start).replace(/, \d{4}$/, "")} → ${fmtShort(joinable.series.end)}</p>
      ${registerButtons(joinable, false)}`;
  }

  /* ---------- levels accordion ---------- */
  $("#levels").innerHTML = D.levels
    .map((l, i) => `<details class="level ${LEVEL[l.id].cls}"${i === 0 ? " open" : ""}>
      <summary><span class="lv-tag">${LEVEL[l.id].tag}</span><span class="lv-name">${esc(l.name)}</span><span class="lv-kind">${esc(l.kind)}</span></summary>
      <div class="lv-body"><p>${esc(l.body)}</p><p><b>Before you take it:</b> ${esc(l.prereq)}</p>${l.note ? `<p class="fine">${esc(l.note)}</p>` : ""}</div>
    </details>`)
    .join("");
  $("#levels-disclaimer").innerHTML = `${esc(D.levelsDisclaimer)} <a href="${D.info.wsdc}" target="_blank" rel="noopener">worldsdc.com</a>`;

  /* ---------- prices ---------- */
  $("#price-now").innerHTML = D.pricing.current.map((p) => `<li><span>${esc(p.label)}<small>${esc(p.note)}</small></span><b>${esc(p.price)}</b></li>`).join("");
  $("#price-2027").innerHTML = D.pricing.from2027.items.map((p) => `<li><span>${esc(p.label)}</span><b>${esc(p.price)}</b></li>`).join("");
  $("#price-letter").innerHTML = `${esc(A.body)}<br /><br /><i>${esc(A.signoff)}</i>`;
  $("#pay").innerHTML = D.pricing.payment.map((p) => `<li>${esc(p)}</li>`).join("");

  /* ---------- volunteer ---------- */
  $("#vol-perks").innerHTML = D.volunteer.perks.map((p) => `<li>${esc(p)}</li>`).join("");
  $("#vol-roles").innerHTML = D.volunteer.roles.map((r) => `<li><span class="role-time">${esc(r.time)}</span><b>${esc(r.role)}</b><span>${esc(r.detail)}</span></li>`).join("");

  /* ---------- gallery ---------- */
  const pics = [
    ...D.months.filter((m) => m.banner).map((m) => ({ src: m.banner, alt: `${m.label} instructors and DJs` })),
    ...weeks.filter((w) => w.banner).map((w) => ({ src: w.banner, alt: `${fmtShort(w.date)} lineup` })),
  ];
  $("#gallery").innerHTML = pics.map((p, i) => `<figure class="photo ${i % 2 ? "tilt-r" : "tilt-l"}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" /><figcaption>${esc(p.alt)}</figcaption></figure>`).join("");

  /* ---------- week detail view ---------- */
  function icsFor(w) {
    const d = w.date.replace(/-/g, "");
    const next = parse(w.date); next.setDate(next.getDate() + 1);
    const lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Boogie in Bethesda//EN", "BEGIN:VEVENT",
      `UID:${w.date}@boogieinbethesda`, `DTSTART;TZID=America/New_York:${d}T193000`, `DTEND;TZID=America/New_York:${d}T233000`,
      `SUMMARY:Boogie in Bethesda WCS${w.theme ? " — " + w.theme : ""}`,
      `LOCATION:${D.info.venue}\\, ${D.info.address.replace(/,/g, "\\,")}`,
      `DESCRIPTION:Lessons 7:30 & 8:15pm\\, dance social 9–11:30pm. ${location.href.split("#")[0]}${href(w)}`,
      "END:VEVENT", "END:VCALENDAR",
    ];
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
  }

  function renderWeek(date) {
    const i = weeks.findIndex((w) => w.date === date);
    if (i < 0) return false;
    const w = weeks[i], m = monthOf(w.month), prev = weeks[i - 1], next = weeks[i + 1];
    const slots = w.tba ? [] : [...new Set(w.sessions.map((s) => s.start))].sort();
    const view = $("#week-view");
    view.innerHTML = `
      <div class="week-hero" style="--mc:${m.color}">
        <div class="sunburst" aria-hidden="true"></div>
        <div class="wrap">
          <a class="back" href="#schedule">← All Tuesdays</a>
          <p class="kicker">Boogie in Bethesda · ${esc(m.label)} · ${weekLabel(w)}</p>
          <h1 class="wk-date">${esc(fmtLong(w.date))}</h1>
          ${w.theme ? `<p class="wk-theme">${esc(w.theme)}</p>` : ""}
          ${w.highlight ? `<p class="wk-highlight">${esc(w.highlight)}</p>` : ""}
          ${w.link ? `<p><a class="wk-link" href="${esc(w.link.url)}" target="_blank" rel="noopener">${esc(w.link.label)} ↗</a></p>` : ""}
          <div class="wk-actions">
            <a class="btn btn-hot" href="${icsFor(w)}" download="boogie-${w.date}.ics">+ Add to calendar</a>
            <a class="btn btn-ghost" href="${D.info.mapsUrl}" target="_blank" rel="noopener">Directions</a>
          </div>
        </div>
      </div>

      <div class="wrap wk-main">
        ${w.tba ? `
          <div class="tba-box">
            <p class="script big">Lineup coming soon!</p>
            ${w.note ? `<p>${esc(w.note)}</p>` : ""}
            <p>The usual night: lessons at 7:30 &amp; 8:15pm, then the dance social 9–11:30pm. Watch the Boogie email or <a href="${D.info.facebook}" target="_blank" rel="noopener">Facebook</a> for teachers and DJs.</p>
          </div>` : `
          <h2 class="sec-title left"><span>The lineup</span></h2>
          <div class="grid-sched" role="table" aria-label="Lessons by time and room">
            <div class="gs-row gs-head" role="row"><div role="columnheader"></div>${ROOMS.map((r) => `<div role="columnheader">${r}</div>`).join("")}</div>
            ${slots.map((t) => `
              <div class="gs-row" role="row">
                <div class="gs-time" role="rowheader">${t12(t)}</div>
                ${ROOMS.map((room) => {
                  const s = w.sessions.find((x) => x.start === t && x.room === room);
                  if (!s) {
                    const spanning = w.sessions.find((x) => x.room === room && x.start < t && x.end > t);
                    return spanning ? `<div class="gs-cell cont ${LEVEL[spanning.level].cls}" role="cell"><span>↓ ${LEVEL[spanning.level].tag} continues</span></div>` : `<div class="gs-cell empty" role="cell"></div>`;
                  }
                  return `<div class="gs-cell ${LEVEL[s.level].cls}" role="cell">
                    <span class="lv-tag">${LEVEL[s.level].tag}</span>
                    <span class="gs-when">${t12(s.start)} – ${t12(s.end)}</span>
                    <span class="gs-room">${esc(s.room)}</span>
                    <p class="gs-title">${esc(s.title)}</p>
                    <p class="gs-who">with ${people(s.teachers)}</p>
                    ${s.creds ? `<p class="gs-creds">${esc(s.creds)}</p>` : ""}
                    ${s.note ? `<p class="gs-note">${esc(s.note)}</p>` : ""}
                  </div>`;
                }).join("")}
              </div>`).join("")}
            <div class="gs-row" role="row">
              <div class="gs-time" role="rowheader">9pm</div>
              <div class="gs-cell social" role="cell">
                <span class="lv-tag">Dance social · 9 – 11:30pm</span>
                <p class="gs-title">${esc(w.social.title)}</p>
                <div class="djs">${w.social.djs.map((d) => `<div class="dj-card"><small>${esc(d.slot)}</small><b>${esc(d.dj)}</b><span>${esc(d.name)}</span></div>`).join("")}</div>
              </div>
            </div>
          </div>
          <p class="fine">Which class is right for me? <a href="#classes">See the levels guide</a>. New dancers: Level 1 is in the Solarium Room${w.week <= 2 ? " — and you can still join this month's series!" : "."}</p>
          ${w.banner ? `<figure class="photo wk-banner"><img src="${w.banner}" alt="${esc(fmtShort(w.date))} instructors and DJs" /></figure>` : ""}
        `}

        <div class="wk-info">
          <div><h3>Admission</h3><p>${parse(w.date) >= parse(D.pricing.from2027.starts) ? "$20 workshops &amp; dance · $15 dance only" : "$15 lessons + dance · $10 students w/ ID"}</p><a href="#prices">All prices →</a></div>
          <div><h3>Where</h3><p>${esc(D.info.venue)}<br />${esc(D.info.address)}</p><a href="#visit">Directions →</a></div>
          <div><h3>First time?</h3><p>Level 1 series ${fmtMD(m.series.start)}–${fmtMD(m.series.end)}.</p><a href="#new">Free first class →</a></div>
        </div>

        <nav class="wk-nav" aria-label="Other Tuesdays">
          ${prev ? `<a href="${href(prev)}">← ${esc(fmtShort(prev.date))}${prev.theme ? `<small>${esc(prev.theme)}</small>` : ""}</a>` : "<span></span>"}
          ${next ? `<a class="r" href="${href(next)}">${esc(fmtShort(next.date))} →${next.theme ? `<small>${esc(next.theme)}</small>` : ""}</a>` : "<span></span>"}
        </nav>
      </div>`;
    document.title = `${fmtShort(w.date)}${w.theme ? " · " + w.theme : ""} · Boogie in Bethesda`;
    return true;
  }

  /* ---------- router ---------- */
  const baseTitle = document.title;
  function route() {
    const h = location.hash;
    const m = h.match(/^#\/week\/(\d{4}-\d{2}-\d{2})$/);
    const home = $("#home-view"), wk = $("#week-view");
    if (m && renderWeek(m[1])) {
      home.hidden = true; wk.hidden = false; window.scrollTo(0, 0);
      return;
    }
    const wasWeek = !wk.hidden;
    home.hidden = false; wk.hidden = true; document.title = baseTitle;
    if (wasWeek && h) { const t = document.getElementById(h.slice(1)); if (t) t.scrollIntoView(); }
  }
  window.addEventListener("hashchange", route);

  /* ---------- mobile nav ---------- */
  const tog = $(".nav-toggle"), nav = $("#nav");
  tog.onclick = () => { const o = nav.classList.toggle("open"); tog.setAttribute("aria-expanded", o); };
  nav.onclick = (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); tog.setAttribute("aria-expanded", "false"); } };

  renderTicket(); renderTabs(); renderMonth(); renderSeries(); route();
})();
