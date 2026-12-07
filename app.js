/* SecureAudit: cybersecurity audit platform (vanilla JS, no build step). */
(function () {
  "use strict";

  // ---------- Content ----------
  var D = window.AUDIT_DATA, I18N = window.I18N;
  var ITEMS = D.items, GLOSS = D.glossary;
  var BY_ID = {}; ITEMS.forEach(function (it) { BY_ID[it.id] = it; });
  var DOMAINS = []; ITEMS.forEach(function (it) { if (DOMAINS.indexOf(it.section) < 0) DOMAINS.push(it.section); });
  var STATUSES = ["notchecked", "compliant", "partial", "noncompliant", "na"];
  var ORIGINAL_STATUS = { "Not checked": "notchecked", "Compliant": "compliant", "Partially compliant": "partial", "Non-compliant": "noncompliant", "Not applicable": "na" };
  var RISKS = ["High", "Medium", "Low"];
  var URGS = ["Immediate", "Within 1–2 weeks", "Within 1–3 months"];
  var REMS = ["notstarted", "inprogress", "done"];
  var TEAM = ["Hala Amr", "Omar Ahmed", "Khadija Mohie", "Youssef Magdy"];
  var COLORS = { compliant: "#1F8A5B", partial: "#D08A12", noncompliant: "#C8372D", na: "#6B7A90", notchecked: "#C9D1DC",
    High: "#C8372D", Medium: "#D08A12", Low: "#1F8A5B" };

  // ---------- Persistence ----------
  var KEY = "secureaudit.bank.v1";
  var storageOK = true;
  function freshItemState(it) {
    return { status: ORIGINAL_STATUS[it.status] || "notchecked", notes: "", evidence: "", owner: "", naReason: "",
      remediation: "notstarted", actions: it.actions.map(function () { return false; }), updated: null };
  }
  function freshState() {
    var s = { lang: "en", client: "", period: "", hideCompleted: false, sideCollapsed: false, items: {} };
    ITEMS.forEach(function (it) { s.items[it.id] = freshItemState(it); });
    return s;
  }
  function loadState() {
    var s = freshState();
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) mergeInto(s, JSON.parse(raw));
    } catch (e) { storageOK = false; }
    return s;
  }
  function mergeInto(s, saved) {
    if (!saved || typeof saved !== "object") return;
    ["lang", "client", "period", "hideCompleted", "sideCollapsed"].forEach(function (k) { if (k in saved) s[k] = saved[k]; });
    if (saved.items) ITEMS.forEach(function (it) {
      var v = saved.items[it.id]; if (!v) return;
      var t = s.items[it.id];
      if (STATUSES.indexOf(v.status) >= 0) t.status = v.status;
      ["notes", "evidence", "owner", "naReason", "updated"].forEach(function (k) { if (typeof v[k] === "string") t[k] = v[k]; });
      if (REMS.indexOf(v.remediation) >= 0) t.remediation = v.remediation;
      if (Array.isArray(v.actions)) t.actions = it.actions.map(function (_, i) { return !!v.actions[i]; });
    });
  }
  var saveTimer = null;
  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; }
    catch (e) { storageOK = false; }
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 250); }

  var S = loadState();
  var UI = { q: "", domain: "", risk: "", urg: "", status: "", sort: "id", expanded: {}, drawer: null,
    liveId: 1, liveSkip: false, fdRisk: "", fdUrg: "", fdQ: "", navOpen: false };

  // ---------- Helpers ----------
  function t(k) { var L = I18N[S.lang] || I18N.en; return (k in L) ? L[k] : (I18N.en[k] || k); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ar() { return S.lang === "ar"; }
  function tx(it, f) { return ar() ? it.ar[f] : it[f]; }
  function dn(d) { return ar() ? D.domainsAr[d] : d; }
  function stL(k) { return t("st_" + k); }
  function rL(r) { return t("r_" + r); }
  function uL(u) { return t("u_" + u); }
  function termName(k) { return ar() ? GLOSS[k].arName : k; }
  function termDef(k) { return ar() ? GLOSS[k].ar : GLOSS[k].en; }
  function isMobile() { return window.matchMedia("(max-width: 900px)").matches; }
  function framed() { try { return window.self !== window.top; } catch (e) { return true; } }
  function num(n) { return String(n); }
  function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
  function st(id) { return S.items[id]; }
  function isAssessed(id) { return st(id).status !== "notchecked"; }
  function isOpen(id) { var s = st(id).status; return s === "partial" || s === "noncompliant"; }
  function isEnh(a) { return /^Enhancement:\s*/.test(a); }
  function stripEnh(a) { return a.replace(/^Enhancement:\s*/, "").replace(/^تحسين:\s*/, ""); }
  function rank(arr, v) { var i = arr.indexOf(v); return i < 0 ? 9 : i; }
  function prioCmp(a, b) {
    return rank(URGS, a.urgency) - rank(URGS, b.urgency) || rank(RISKS, a.risk) - rank(RISKS, b.risk) ||
      (st(a.id).status === "noncompliant" ? 0 : 1) - (st(b.id).status === "noncompliant" ? 0 : 1) || a.id - b.id;
  }
  function findings() { return ITEMS.filter(function (it) { return isOpen(it.id); }).sort(prioCmp); }
  function fmtDate(iso) {
    if (!iso) return "";
    try { return new Date(iso).toLocaleString(ar() ? "ar-EG" : "en-GB", { dateStyle: "medium", timeStyle: "short" }); } catch (e) { return iso; }
  }

  var IC = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    checklist: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.5 1.5L8 4.5M3.5 12l1.5 1.5L8 10.5M3.5 18l1.5 1.5L8 16.5"/>',
    live: '<path d="M3 4h18M4 4v11a1 1 0 001 1h14a1 1 0 001-1V4M12 16v4M8.5 20h7"/><path d="M10 7.5l4.5 2.5-4.5 2.5z"/>',
    findings: '<path d="M12 3.5l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    analytics: '<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
    report: '<path d="M14 3H6.5A1.5 1.5 0 005 4.5v15A1.5 1.5 0 006.5 21h11a1.5 1.5 0 001.5-1.5V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9M12 3C9.5 5.7 8.2 8.7 8.2 12s1.3 6.3 3.8 9"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
    down: '<path d="M6 9l6 6 6-6"/>', left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5.5A1.5 1.5 0 016.5 4H15"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
    print: '<path d="M6 9V3h12v6M6 18H4a1 1 0 01-1-1v-6a1 1 0 011-1h16a1 1 0 011 1v6a1 1 0 01-1 1h-2"/><path d="M6 14h12v7H6z"/>',
    reset: '<path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8"/><path d="M3 3v5h5"/>',
    settings: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 016.5 3H19v15H6.5A1.5 1.5 0 005 19.5z"/><path d="M5 19.5A1.5 1.5 0 006.5 21H19v-3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>', upload: '<path d="M12 15V3M7 8l5-5 5 5M4 20h16"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.8 10.6c.6.5.8 1.2.8 1.9V16h6v-.5c0-.7.3-1.4.8-1.9A6 6 0 0012 3z"/>',
    clip: '<path d="M20.5 11.5l-8 8a5 5 0 01-7-7l8.5-8.5a3.3 3.3 0 014.7 4.7l-8.5 8.5a1.7 1.7 0 01-2.4-2.4l7.7-7.7"/>',
    expand: '<path d="M7 9l5-5 5 5M7 15l5 5 5-5"/>', collapse: '<path d="M7 4l5 5 5-5M7 20l5-5 5 5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14a6.5 6.5 0 013.5 6"/>'
  };
  function ic(n, cls) { return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>"; }

  // ---------- Badges ----------
  function riskBadge(r) { return '<span class="badge risk risk-' + r + '" title="' + esc(t("risk")) + '"><span class="dot"></span>' + esc(rL(r)) + "</span>"; }
  function urgBadge(u) { return '<span class="badge urg urg-' + rank(URGS, u) + '" title="' + esc(t("urgency")) + '">' + ic("clock") + esc(uL(u)) + "</span>"; }
  function statusBadge(s) { return '<span class="badge status st-' + s + '">' + esc(stL(s)) + "</span>"; }
  function stdChips(it) {
    return it.standards.map(function (s) { return '<button class="chip std" data-act="cite" data-id="' + it.id + '" data-std="' + esc(s) + '">' + ic("book") + esc(s) + "</button>"; }).join("");
  }
  function termChips(it) {
    return it.terms.map(function (k) {
      return '<span class="term" tabindex="0">' + ic("info") + esc(termName(k)) + '<span class="tip" role="tooltip"><b>' + esc(termName(k)) + (ar() ? ' <span class="en-term" dir="ltr">' + esc(k) + "</span>" : "") + "</b>" + esc(termDef(k)) + "</span></span>";
    }).join("");
  }

  // ---------- Charts (inline SVG, no libraries) ----------
  function donut(segs, center, sub, size) {
    size = size || 168; var r = 62, c = 2 * Math.PI * r, total = segs.reduce(function (a, s) { return a + s.v; }, 0), off = 0;
    var arcs = segs.map(function (s) {
      if (!s.v || !total) return "";
      var len = c * s.v / total, el = '<circle r="' + r + '" cx="80" cy="80" fill="none" stroke="' + s.c + '" stroke-width="20" stroke-dasharray="' + len + " " + (c - len) + '" stroke-dashoffset="' + (-off) + '"><title>' + esc(s.l + ": " + s.v) + "</title></circle>";
      off += len; return el;
    }).join("");
    return '<svg class="donut" viewBox="0 0 160 160" width="' + size + '" height="' + size + '" role="img"><g transform="rotate(-90 80 80)"><circle r="' + r + '" cx="80" cy="80" fill="none" stroke="var(--track)" stroke-width="20"/>' + arcs + '</g><text x="80" y="78" class="donut-c">' + esc(center) + '</text><text x="80" y="98" class="donut-s">' + esc(sub || "") + "</text></svg>";
  }
  function legend(segs) {
    return '<ul class="legend">' + segs.map(function (s) { return '<li><span class="sw" style="background:' + s.c + '"></span><span>' + esc(s.l) + "</span><b>" + s.v + "</b></li>"; }).join("") + "</ul>";
  }
  function hbars(rows, max) {
    max = max || Math.max.apply(null, rows.map(function (r) { return r.v; }).concat([1]));
    return '<div class="hbars">' + rows.map(function (r) {
      return '<div class="hbar" ' + (r.nav ? 'data-nav="' + esc(r.nav) + '" role="button" tabindex="0"' : "") + '><span class="hl">' + esc(r.l) + '</span><span class="ht"><span class="hf" style="width:' + (r.v ? Math.max(2, r.v * 100 / max) : 0) + "%;background:" + r.c + '"></span></span><b class="hv">' + esc(r.label != null ? r.label : r.v) + "</b></div>";
    }).join("") + "</div>";
  }
  function stacked(rows) {
    return '<div class="stacks">' + rows.map(function (r) {
      var tot = r.segs.reduce(function (a, s) { return a + s.v; }, 0);
      return '<div class="stack" data-nav="' + esc(r.nav) + '" role="button" tabindex="0"><span class="hl">' + esc(r.l) + '</span><span class="st-bar">' + r.segs.map(function (s) {
        return s.v ? '<span style="width:' + (s.v * 100 / tot) + "%;background:" + s.c + '" title="' + esc(s.l + ": " + s.v) + '"></span>' : "";
      }).join("") + '</span><b class="hv">' + esc(r.right) + "</b></div>";
    }).join("") + "</div>";
  }
  function bar(p, color) { return '<span class="pbar"><span style="width:' + p + "%;background:" + (color || "var(--accent)") + '"></span></span>'; }

  // ---------- Stats ----------
  function stats() {
    var c = { total: ITEMS.length, notchecked: 0, compliant: 0, partial: 0, noncompliant: 0, na: 0 };
    ITEMS.forEach(function (it) { c[st(it.id).status]++; });
    c.assessed = c.total - c.notchecked;
    var f = findings();
    c.open = f.length;
    c.byRisk = {}; RISKS.forEach(function (r) { c.byRisk[r] = f.filter(function (it) { return it.risk === r; }).length; });
    c.byUrg = {}; URGS.forEach(function (u) { c.byUrg[u] = f.filter(function (it) { return it.urgency === u; }).length; });
    c.completion = pct(c.assessed, c.total);
    var applicable = c.assessed - c.na;
    c.compliance = pct(c.compliant, applicable); c.applicable = applicable;
    c.findings = f;
    return c;
  }
  function domainStats(d) {
    var its = ITEMS.filter(function (it) { return it.section === d; }), o = { total: its.length, assessed: 0, open: 0 };
    STATUSES.forEach(function (s) { o[s] = 0; });
    its.forEach(function (it) { var s = st(it.id).status; o[s]++; if (s !== "notchecked") o.assessed++; if (isOpen(it.id)) o.open++; });
    return o;
  }
  function statusSegs(c) { return ["compliant", "partial", "noncompliant", "na", "notchecked"].map(function (s) { return { l: stL(s), v: c[s], c: COLORS[s] }; }); }

  // ---------- Shell ----------
  var VIEWS = ["dashboard", "checklist", "live", "findings", "analytics", "report"];
  function route() { var h = (location.hash || "").replace(/^#\/?/, "").split("?")[0]; return VIEWS.indexOf(h) >= 0 ? h : "dashboard"; }
  function renderShell() {
    document.documentElement.lang = S.lang; document.documentElement.dir = ar() ? "rtl" : "ltr";
    document.title = t("appName") + " | " + t("appTag");
    var v = route();
    var nav = VIEWS.map(function (k) {
      var badge = k === "findings" ? findings().length : null;
      return '<a href="#' + k + '" class="nav-i' + (v === k ? " on" : "") + '">' + ic(k) + "<span>" + esc(t("nav_" + k)) + "</span>" + (badge ? '<em class="nbadge">' + badge + "</em>" : "") + "</a>";
    }).join("");
    var c = stats();
    document.getElementById("sidebar").innerHTML =
      '<div class="brand">' + ic("shield", "logo") + '<div><b>' + esc(t("appName")) + "</b><small>" + esc(t("appTag")) + "</small></div>" + '<button class="icon-btn side-x only-m" data-act="nav" aria-label="' + esc(t("close")) + '">' + ic("x") + "</button></div>" +
      '<nav class="nav">' + nav + "</nav>" +
      '<div class="side-prog"><div class="sp-row"><span>' + esc(t("kpi_completion")) + "</span><b>" + c.completion + "%</b></div>" + bar(c.completion, "#5B8DEF") +
      "<small>" + c.assessed + " " + esc(t("of")) + " " + c.total + " " + esc(t("assessedOf")) + "</small></div>" +
      '<div class="side-team"><span class="lbl">' + ic("team") + esc(t("preparedBy")) + "</span>" + TEAM.map(function (n) { return "<span>" + esc(n) + "</span>"; }).join("") + "</div>";
    document.getElementById("topbar").innerHTML =
      '<button class="icon-btn" data-act="nav" aria-label="' + esc(t("toggleMenu")) + '" aria-expanded="' + (isMobile() ? UI.navOpen : !S.sideCollapsed) + '" title="' + esc(t("toggleMenu")) + '">' + ic("menu") + "</button>" +
      '<div class="engagement"><div><span class="lbl">' + esc(t("client")) + '</span><button class="link" data-act="settings">' + esc(S.client || t("notSet")) + "</button></div>" +
      '<div><span class="lbl">' + esc(t("period")) + '</span><button class="link" data-act="settings">' + esc(S.period || t("notSet")) + "</button></div></div>" +
      '<label class="gsearch">' + ic("search") + '<input id="gsearch" type="search" placeholder="' + esc(t("searchPh")) + '" value="' + esc(UI.q) + '"></label>' +
      '<button class="btn ghost lang" data-act="lang">' + ic("globe") + esc(t("lang")) + "</button>" +
      '<div class="profile"><button class="avatar-btn" data-act="profile" aria-haspopup="true">' + '<span class="avatar">' + ic("user") + "</span><span class=\"only-d\">" + esc(t("team")) + "</span>" + ic("down") + "</button>" +
      '<div class="menu" id="pmenu" hidden><div class="menu-h">' + esc(t("preparedBy")) + "</div>" + TEAM.map(function (n) { return '<div class="menu-p">' + esc(n) + "</div>"; }).join("") +
      '<hr><button data-act="settings">' + ic("settings") + esc(t("settings")) + "</button>" +
      '<button data-act="export">' + ic("download") + esc(t("exportData")) + "</button>" +
      '<button data-act="import">' + ic("upload") + esc(t("importData")) + "</button>" +
      '<hr><button class="danger" data-act="reset">' + ic("reset") + esc(t("resetAll")) + "</button>" +
      '<div class="menu-f">' + ic("check") + esc(storageOK ? t("savedLocally") : t("storageOff")) + "</div></div></div>";
    document.body.classList.toggle("nav-open", UI.navOpen);
    document.body.classList.toggle("side-collapsed", !!S.sideCollapsed);
    var warn = document.getElementById("storage-warn");
    warn.hidden = storageOK; warn.textContent = t("storageOff");
  }

  function render() {
    renderShell();
    var v = route(), main = document.getElementById("view");
    var y = window.scrollY;
    var html = { dashboard: vDashboard, checklist: vChecklist, live: vLive, findings: vFindings, analytics: vAnalytics, report: vReport }[v]();
    main.innerHTML = html;
    main.setAttribute("data-view", v);
    renderDrawer();
    window.scrollTo(0, y);
  }

  function pageHead(title, sub, actions) {
    return '<header class="page-h"><div><h1>' + esc(title) + "</h1><p>" + esc(sub) + "</p></div>" + (actions ? '<div class="page-a">' + actions + "</div>" : "") + "</header>";
  }

  // ---------- Dashboard ----------
  function kpi(label, value, nav, tone, sub) {
    return '<button class="kpi ' + (tone || "") + '" data-nav="' + esc(nav) + '"><span class="k-l">' + esc(label) + '</span><span class="k-v">' + esc(value) + "</span>" + (sub ? '<span class="k-s">' + esc(sub) + "</span>" : "") + "</button>";
  }
  function vDashboard() {
    var c = stats();
    var h = pageHead(t("dashTitle"), t("dashSub"), '<a class="btn primary" href="#live">' + ic("live") + esc(t("startLive")) + "</a>");
    if (!c.assessed) h += '<div class="notice">' + ic("info") + "<span>" + esc(t("emptyAudit")) + "</span></div>";
    h += '<section class="kpis">' +
      kpi(t("kpi_total"), c.total, "checklist?clear=1") +
      kpi(t("kpi_assessed"), c.assessed, "checklist?clear=1", "", c.completion + "%") +
      kpi(t("kpi_compliant"), c.compliant, "checklist?status=compliant", "t-ok") +
      kpi(t("kpi_partial"), c.partial, "checklist?status=partial", "t-warn") +
      kpi(t("kpi_noncompliant"), c.noncompliant, "checklist?status=noncompliant", "t-bad") +
      kpi(t("kpi_notchecked"), c.notchecked, "checklist?status=notchecked", "t-muted") +
      kpi(t("kpi_high"), c.byRisk.High, "findings?risk=High", "t-bad") +
      kpi(t("kpi_medium"), c.byRisk.Medium, "findings?risk=Medium", "t-warn") +
      kpi(t("kpi_low"), c.byRisk.Low, "findings?risk=Low", "t-ok") +
      kpi(t("kpi_completion"), c.completion + "%", "checklist?clear=1", "t-accent") + "</section>";
    var segs = statusSegs(c);
    h += '<section class="grid g3">' +
      card(t("ch_progress"), '<div class="center">' + donut([{ l: t("kpi_assessed"), v: c.assessed, c: "#2F6FDE" }, { l: t("kpi_notchecked"), v: c.notchecked, c: "transparent" }], c.completion + "%", c.assessed + " / " + c.total) + "</div>" +
        '<p class="muted center-t">' + c.assessed + " " + esc(t("of")) + " " + c.total + " " + esc(t("controls")) + " " + esc(t("assessedOf")) + "</p>") +
      card(t("ch_status"), '<div class="donut-wrap">' + donut(segs, String(c.assessed), t("kpi_assessed"), 150) + legend(segs) + "</div>") +
      card(t("ch_risk"), hbars(RISKS.map(function (r) { return { l: rL(r), v: c.byRisk[r], c: COLORS[r], nav: "findings?risk=" + r }; })) +
        '<p class="muted small">' + c.open + " " + esc(t("findings")) + "</p>") + "</section>";
    h += '<section class="grid g2">' + card(t("ch_domain"), domainProgress()) + card(t("ch_matrix"), matrix(c)) + "</section>";
    h += card(t("ch_critical"), criticalList(c.findings.slice(0, 6)), '<a class="btn ghost sm" href="#findings">' + esc(t("viewAll")) + ic(ar() ? "left" : "right") + "</a>");
    return h;
  }
  function card(title, body, act) { return '<div class="card"><div class="card-h"><h2>' + esc(title) + "</h2>" + (act || "") + "</div>" + body + "</div>"; }
  function domainProgress() {
    return stacked(DOMAINS.map(function (d) {
      var o = domainStats(d);
      return { l: dn(d), nav: "checklist?domain=" + encodeURIComponent(d), right: o.assessed + "/" + o.total,
        segs: ["compliant", "partial", "noncompliant", "na", "notchecked"].map(function (s) { return { l: stL(s), v: o[s], c: COLORS[s] }; }) };
    })) + legend(["compliant", "partial", "noncompliant", "na", "notchecked"].map(function (s) { return { l: stL(s), v: "", c: COLORS[s] }; })).replace(/<b><\/b>/g, "");
  }
  function matrix(c) {
    var max = 0, cells = {};
    RISKS.forEach(function (r) { URGS.forEach(function (u) { var n = c.findings.filter(function (it) { return it.risk === r && it.urgency === u; }).length; cells[r + u] = n; max = Math.max(max, n); }); });
    var h = '<div class="matrix"><div class="mx-corner">' + esc(t("risk")) + " ↓ / " + esc(t("urgency")) + (ar() ? " ←" : " →") + "</div>" + URGS.map(function (u) { return '<div class="mx-h">' + esc(uL(u)) + "</div>"; }).join("");
    RISKS.forEach(function (r, ri) {
      h += '<div class="mx-r">' + riskBadge(r) + "</div>";
      URGS.forEach(function (u, ui) {
        var n = cells[r + u], sev = 4 - ri - ui; // 4 = most severe corner
        h += '<button class="mx-c sev' + Math.max(0, sev) + (n ? " has" : "") + '" data-nav="findings?risk=' + r + "&urg=" + encodeURIComponent(u) + '"><b>' + n + "</b></button>";
      });
    });
    return h + "</div>";
  }
  function criticalList(list) {
    if (!list.length) return '<div class="empty">' + ic("shield") + "<b>" + esc(t("noFindings")) + "</b><span>" + esc(t("noFindingsSub")) + "</span></div>";
    return '<div class="crit">' + list.map(function (it) {
      return '<div class="crit-i' + (it.risk === "High" && it.urgency === "Immediate" ? " hot" : "") + '"><div class="crit-m"><span class="num">#' + it.id + "</span><div><b>" + esc(tx(it, "tldr")) + '</b><span class="muted">' + esc(dn(it.section)) + "</span></div></div>" +
        '<div class="crit-b">' + riskBadge(it.risk) + urgBadge(it.urgency) + statusBadge(st(it.id).status) + "</div>" +
        '<div class="crit-a"><span class="lbl">' + esc(t("f_actions")) + "</span>" + esc(stripEnh(tx(it, "actions")[0])) + "</div>" +
        '<button class="btn ghost sm" data-act="open" data-id="' + it.id + '">' + esc(t("open")) + "</button></div>";
    }).join("") + "</div>";
  }

  // ---------- Checklist ----------
  function searchText(it) {
    if (!it._s) it._s = [it.id, it.section, D.domainsAr[it.section], it.tldr, it.question, it.simple, it.justification, it.citationRaw, it.standards.join(" "), it.actions.join(" "),
      it.ar.tldr, it.ar.question, it.ar.simple, it.ar.justification, it.ar.actions.join(" "),
      it.terms.map(function (k) { return k + " " + GLOSS[k].en + " " + GLOSS[k].arName + " " + GLOSS[k].ar; }).join(" ")].join(" ").toLowerCase();
    return it._s;
  }
  function filtered() {
    var q = UI.q.trim().toLowerCase();
    var list = ITEMS.filter(function (it) {
      var s = st(it.id).status;
      if (UI.domain && it.section !== UI.domain) return false;
      if (UI.risk && it.risk !== UI.risk) return false;
      if (UI.urg && it.urgency !== UI.urg) return false;
      if (UI.status && s !== UI.status) return false;
      if (S.hideCompleted && s !== "notchecked" && UI.status !== s) return false;
      if (q && q.split(/\s+/).some(function (w) { return searchText(it).indexOf(w) < 0; })) return false;
      return true;
    });
    var sorters = {
      id: function (a, b) { return a.id - b.id; }, priority: prioCmp,
      risk: function (a, b) { return rank(RISKS, a.risk) - rank(RISKS, b.risk) || a.id - b.id; },
      urgency: function (a, b) { return rank(URGS, a.urgency) - rank(URGS, b.urgency) || a.id - b.id; },
      status: function (a, b) { return rank(["noncompliant", "partial", "notchecked", "na", "compliant"], st(a.id).status) - rank(["noncompliant", "partial", "notchecked", "na", "compliant"], st(b.id).status) || a.id - b.id; }
    };
    return list.sort(sorters[UI.sort] || sorters.id);
  }
  function sel(name, all, opts, val) {
    return '<select data-f="' + name + '" aria-label="' + esc(all) + '"><option value="">' + esc(all) + "</option>" + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === val ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
  }
  function vChecklist() {
    var list = filtered();
    var h = pageHead(t("clTitle"), t("clSub"), '<a class="btn primary" href="#live">' + ic("live") + esc(t("startLive")) + "</a>");
    h += '<div class="toolbar"><label class="search">' + ic("search") + '<input id="clsearch" type="search" placeholder="' + esc(t("searchPh")) + '" value="' + esc(UI.q) + '"></label>' +
      sel("domain", t("filterDomain"), DOMAINS.map(function (d) { return [d, dn(d)]; }), UI.domain) +
      sel("risk", t("filterRisk"), RISKS.map(function (r) { return [r, rL(r)]; }), UI.risk) +
      sel("urg", t("filterUrg"), URGS.map(function (u) { return [u, uL(u)]; }), UI.urg) +
      sel("status", t("filterStatus"), STATUSES.map(function (s) { return [s, stL(s)]; }), UI.status) +
      '<label class="sortl">' + esc(t("sortBy")) + '<select data-f="sort">' + ["id", "priority", "risk", "urgency", "status"].map(function (k) { return '<option value="' + k + '"' + (UI.sort === k ? " selected" : "") + ">" + esc(t("sort_" + k)) + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="toolbar2"><label class="switch"><input type="checkbox" data-act="hide"' + (S.hideCompleted ? " checked" : "") + "><span></span>" + esc(t("hideCompleted")) + "</label>" +
      '<span class="muted">' + esc(t("showing")) + " " + list.length + " " + esc(t("of")) + " " + ITEMS.length + "</span>" +
      '<span class="grow"></span><button class="btn ghost sm" data-act="clear">' + esc(t("clearFilters")) + '</button><button class="btn ghost sm" data-act="expandall">' + ic("expand") + esc(t("expandAll")) + '</button><button class="btn ghost sm" data-act="collapseall">' + ic("collapse") + esc(t("collapseAll")) + "</button></div>";
    if (!list.length) return h + '<div class="empty">' + ic("search") + "<b>" + esc(t("noMatch")) + "</b></div>";
    var groups = UI.sort === "id";
    if (groups) {
      DOMAINS.forEach(function (d) {
        var its = list.filter(function (it) { return it.section === d; });
        if (!its.length) return;
        var o = domainStats(d), p = pct(o.assessed, o.total);
        h += '<section class="dgroup"><div class="dgroup-h"><h2>' + esc(dn(d)) + '</h2><span class="muted">' + o.assessed + "/" + o.total + " " + esc(t("assessedOf")) + "</span>" + bar(p) + '<span class="dcounts">' +
          (o.compliant ? statusBadge("compliant") + "<b>" + o.compliant + "</b>" : "") + (o.partial ? statusBadge("partial") + "<b>" + o.partial + "</b>" : "") + (o.noncompliant ? statusBadge("noncompliant") + "<b>" + o.noncompliant + "</b>" : "") +
          "</span></div>" + its.map(itemCard).join("") + "</section>";
      });
    } else h += '<section class="dgroup">' + list.map(itemCard).join("") + "</section>";
    return h;
  }
  function statusSelect(id, cls) {
    var cur = st(id).status;
    return '<select class="stsel st-' + cur + " " + (cls || "") + '" data-act="status" data-id="' + id + '" aria-label="' + esc(t("status")) + '">' + STATUSES.map(function (s) { return '<option value="' + s + '"' + (s === cur ? " selected" : "") + ">" + esc(stL(s)) + "</option>"; }).join("") + "</select>";
  }
  function itemCard(it) {
    var s = st(it.id), ex = !!UI.expanded[it.id];
    return '<article class="icard st-' + s.status + (ex ? " ex" : "") + '" id="item-' + it.id + '">' +
      '<div class="ic-top"><span class="num">#' + it.id + '</span><div class="ic-main"><div class="ic-meta"><span class="dom">' + esc(dn(it.section)) + "</span>" + riskBadge(it.risk) + urgBadge(it.urgency) + "</div>" +
      '<h3><button class="linkish" data-act="open" data-id="' + it.id + '">' + esc(tx(it, "tldr")) + "</button></h3>" +
      '<p class="q">' + esc(tx(it, "question")) + "</p>" +
      '<div class="chips">' + stdChips(it) + "</div>" +
      '<div class="terms"><span class="lbl">' + esc(t("keyTerms")) + "</span>" + termChips(it) + "</div></div>" +
      '<div class="ic-side">' + statusSelect(it.id) + (s.status === "na" && !s.naReason ? '<span class="warn-s">' + esc(t("naRequired")) + "</span>" : "") +
      '<button class="btn ghost sm" data-act="toggle" data-id="' + it.id + '" aria-expanded="' + ex + '">' + ic(ex ? "collapse" : "expand") + esc(ex ? t("collapse") : t("expand")) + "</button>" +
      '<button class="btn ghost sm" data-act="open" data-id="' + it.id + '">' + esc(t("details")) + "</button></div></div>" +
      (ex ? '<div class="ic-body">' + detail(it, "inline") + "</div>" : "") + "</article>";
  }

  // ---------- Item detail (all 13 fields) ----------
  function field(n, label, body, cls) { return '<section class="fld ' + (cls || "") + '"><h4><span class="fn">' + n + "</span>" + esc(label) + "</h4>" + body + "</section>"; }
  function citations(it, ctx) {
    return '<p class="muted small">' + esc(t("citeNote")) + "</p>" + it.citations.map(function (c, i) {
      var src = D.sources.filter(function (s) { return s.short === c.standard; })[0];
      return '<details class="cite" id="cite-' + ctx + "-" + it.id + "-" + i + '"' + (ctx === "drawer" && UI.openCite === c.standard.split(" ")[0] + "|" + c.control ? " open" : "") + '><summary>' + ic("book") + "<b>" + esc(c.standard) + '</b><span class="ctl">' + esc(c.control) + '</span><span class="pg">' + esc(t("page")) + " " + esc(c.page) + "</span>" + ic("down", "chev") + "</summary>" +
        '<div class="cite-b" dir="ltr"><div class="cite-meta"><span>' + esc(src ? src.name : c.standard) + "</span><span>" + esc(src ? src.version : "") + "</span></div>" +
        '<blockquote>“' + esc(c.quote) + "”</blockquote>" +
        '<div class="cite-a"><button class="btn ghost sm" data-act="copy" data-id="' + it.id + '" data-i="' + i + '">' + ic("copy") + esc(t("copyRef")) + "</button>" +
        (src ? '<a class="btn ghost sm" href="' + esc(src.url) + '" target="_blank" rel="noopener">' + ic("ext") + esc(t("openSource")) + "</a>" : "") + "</div></div></details>";
    }).join("");
  }
  function actionsNote() {
    return '<div class="act-note"><b>' + esc(t("actResp")) + "</b><p>" + esc(t("actDesc")) + "</p></div>";
  }
  function actionsList(it) {
    var s = st(it.id), acts = tx(it, "actions"), done = s.actions.filter(Boolean).length;
    return actionsNote() + '<div class="act-h">' + bar(pct(done, acts.length), "#1F8A5B") + "<span>" + done + "/" + acts.length + " " + esc(t("tasksDone")) + "</span></div>" +
      '<ul class="acts">' + acts.map(function (a, i) {
        var enh = isEnh(it.actions[i]);
        return '<li><label><input type="checkbox" data-act="task" data-id="' + it.id + '" data-i="' + i + '"' + (s.actions[i] ? " checked" : "") + '><span class="tag ' + (enh ? "enh" : "ver") + '">' + esc(enh ? t("enhancement") : t("verification")) + "</span><span>" + esc(enh ? stripEnh(a) : a) + "</span></label></li>";
      }).join("") + '</ul><p class="muted small">' + esc(t("trackNote")) + "</p>";
  }
  function statusControl(it) {
    var s = st(it.id);
    return '<div class="seg" role="radiogroup" aria-label="' + esc(t("status")) + '">' + STATUSES.map(function (k) {
      return '<button role="radio" aria-checked="' + (s.status === k) + '" class="seg-b st-' + k + (s.status === k ? " on" : "") + '" data-act="setstatus" data-id="' + it.id + '" data-s="' + k + '">' + (s.status === k ? ic("check") : "") + esc(stL(k)) + "</button>";
    }).join("") + "</div>" +
      (s.status === "na" ? '<div class="na-box' + (s.naReason ? "" : " missing") + '"><label>' + esc(t("naReason")) + '<textarea data-field="naReason" data-id="' + it.id + '" rows="2" placeholder="' + esc(t("naPh")) + '">' + esc(s.naReason) + "</textarea></label>" + (s.naReason ? "" : '<span class="warn-s">' + esc(t("naRequired")) + "</span>") + "</div>" : "") +
      '<div class="fields2"><label>' + esc(t("clientAnswer")) + '<textarea data-field="notes" data-id="' + it.id + '" rows="3" placeholder="' + esc(t("clientAnswerPh")) + '">' + esc(s.notes) + "</textarea></label>" +
      "<label>" + ic("clip") + esc(t("evidence")) + '<textarea data-field="evidence" data-id="' + it.id + '" rows="3" placeholder="' + esc(t("evidencePh")) + '">' + esc(s.evidence) + "</textarea></label></div>" +
      '<label class="owner">' + esc(t("owner")) + '<input type="text" data-field="owner" data-id="' + it.id + '" placeholder="' + esc(t("ownerPh")) + '" value="' + esc(s.owner) + '"></label>' +
      (s.updated ? '<p class="muted small">' + esc(t("lastUpdated")) + ": " + esc(fmtDate(s.updated)) + "</p>" : "");
  }
  function originalEnglish(it) {
    if (!ar()) return "";
    return '<details class="orig"><summary>' + esc(t("originalEn")) + '</summary><div dir="ltr" lang="en"><p><b>TL;DR:</b> ' + esc(it.tldr) + "</p><p><b>Audit question:</b> " + esc(it.question) + "</p><p><b>Simple explanation:</b> " + esc(it.simple) +
      "</p><p><b>Associated Action Items:</b></p><ul>" + it.actions.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul><p><b>Justification:</b> " + esc(it.justification) + "</p></div></details>";
  }
  function detail(it, ctx) {
    var h = '<div class="detail">';
    h += '<div class="lv lv1"><div class="lv-h">' + ic("bulb") + esc(t("level1")) + "</div>";
    h += field(3, t("f_tldr"), '<p class="tldr">' + esc(tx(it, "tldr")) + "</p>");
    h += field(6, t("f_simple"), '<p class="simple">' + esc(tx(it, "simple")) + "</p>", "simple-f");
    h += field(7, t("f_terms"), '<div class="gl">' + it.terms.map(function (k) {
      return "<details><summary>" + ic("info") + "<b>" + esc(termName(k)) + "</b>" + (ar() ? ' <span class="en-term" dir="ltr">' + esc(k) + "</span>" : "") + ic("down", "chev") + "</summary><p>" + esc(termDef(k)) + "</p></details>";
    }).join("") + "</div>");
    h += field(11, t("f_just"), '<p class="just">' + esc(tx(it, "justification")) + "</p>");
    h += "</div>";
    h += '<div class="lv lv2"><div class="lv-h">' + ic("shield") + esc(t("level2")) + "</div>";
    h += '<div class="meta-grid">' + field(1, t("f_num"), '<p class="big">#' + it.id + "</p>") + field(2, t("f_section"), "<p>" + esc(dn(it.section)) + (ar() ? '<br><small class="muted" dir="ltr">' + esc(it.section) + "</small>" : "") + "</p>") +
      field(9, t("f_risk"), riskBadge(it.risk)) + field(10, t("f_urg"), urgBadge(it.urgency)) + "</div>";
    h += field(4, t("f_std"), '<div class="chips">' + stdChips(it) + "</div>");
    h += field(5, t("f_q"), '<p class="qbig">' + esc(tx(it, "question")) + "</p>");
    h += field(8, t("f_actions"), actionsList(it));
    h += field(12, t("f_cit"), citations(it, ctx));
    h += "</div>";
    h += '<div class="lv lv3">' + field(13, t("f_status"), statusControl(it)) + "</div>";
    h += originalEnglish(it);
    return h + "</div>";
  }

  // ---------- Drawer ----------
  function renderDrawer() {
    var el = document.getElementById("drawer");
    if (!UI.drawer) { el.hidden = true; el.innerHTML = ""; document.body.classList.remove("drawer-open"); return; }
    var it = BY_ID[UI.drawer], keep = el.querySelector(".dr-body"), sc = keep ? keep.scrollTop : 0;
    el.hidden = false; document.body.classList.add("drawer-open");
    el.innerHTML = '<div class="dr-back" data-act="closedrawer"></div><aside class="dr" role="dialog" aria-modal="true" aria-label="' + esc(tx(it, "tldr")) + '">' +
      '<div class="dr-h"><span class="num">#' + it.id + '</span><div><span class="dom">' + esc(dn(it.section)) + "</span><h2>" + esc(tx(it, "tldr")) + "</h2></div>" +
      '<div class="dr-nav"><button class="icon-btn" data-act="drprev" aria-label="' + esc(t("prev")) + '">' + ic(ar() ? "right" : "left") + '</button><button class="icon-btn" data-act="drnext" aria-label="' + esc(t("next")) + '">' + ic(ar() ? "left" : "right") + '</button><button class="icon-btn" data-act="closedrawer" aria-label="' + esc(t("close")) + '">' + ic("x") + "</button></div></div>" +
      '<div class="dr-body">' + detail(it, "drawer") + "</div></aside>";
    el.querySelector(".dr-body").scrollTop = sc;
  }
  function openDrawer(id, std) {
    UI.drawer = id; UI.openCite = null;
    if (std) { var p = std.split(" "); UI.openCite = (std.indexOf("PCI") === 0 ? "PCI" : "NIST") + "|" + (std.indexOf("PCI") === 0 ? "Req. " + p[p.length - 1] : p[p.length - 1]); }
    renderDrawer();
    if (UI.openCite) {
      var d = document.querySelector("#drawer details.cite[open]");
      if (d) setTimeout(function () { d.scrollIntoView({ block: "center", behavior: "smooth" }); }, 50);
    }
  }

  // ---------- Live audit ----------
  function vLive() {
    var it = BY_ID[UI.liveId] || ITEMS[0], s = st(it.id), c = stats();
    var idx = ITEMS.indexOf(it);
    var h = pageHead(t("liveTitle"), t("liveSub"));
    h += '<div class="live-top"><div class="live-prog"><div class="sp-row"><b>' + (idx + 1) + " / " + ITEMS.length + "</b><span>" + c.assessed + " " + esc(t("of")) + " " + c.total + " " + esc(t("assessedOf")) + " · " + c.completion + "%</span></div>" + bar(c.completion) +
      '<div class="dots">' + ITEMS.map(function (x) { return '<button class="dotb st-' + st(x.id).status + (x.id === it.id ? " cur" : "") + '" data-act="livejump" data-id="' + x.id + '" title="#' + x.id + " · " + esc(stL(st(x.id).status)) + '"></button>'; }).join("") + "</div></div>" +
      '<div class="live-ctl"><select data-act="livesel" aria-label="' + esc(t("jumpTo")) + '">' + DOMAINS.map(function (d) {
        return '<optgroup label="' + esc(dn(d)) + '">' + ITEMS.filter(function (x) { return x.section === d; }).map(function (x) { return '<option value="' + x.id + '"' + (x.id === it.id ? " selected" : "") + ">#" + x.id + " " + esc(tx(x, "tldr")) + "</option>"; }).join("") + "</optgroup>";
      }).join("") + '</select><label class="switch"><input type="checkbox" data-act="liveskip"' + (UI.liveSkip ? " checked" : "") + "><span></span>" + esc(t("skipAssessed")) + "</label></div></div>";
    if (!c.notchecked) h += '<div class="notice ok">' + ic("check") + "<span>" + esc(t("allDone")) + '</span><a class="btn ghost sm" href="#report">' + esc(t("nav_report")) + "</a></div>";
    h += '<div class="live"><div class="live-l card">' +
      '<div class="ic-meta"><span class="num">#' + it.id + '</span><span class="dom">' + esc(dn(it.section)) + "</span>" + riskBadge(it.risk) + urgBadge(it.urgency) + "</div>" +
      '<p class="tldr">' + esc(tx(it, "tldr")) + "</p>" +
      '<div class="ask"><span class="lbl">' + ic("target") + esc(t("ask")) + '</span><p class="qbig">' + esc(tx(it, "question")) + "</p></div>" +
      '<div class="simple-box"><span class="lbl">' + ic("bulb") + esc(t("f_simple")) + "</span><p>" + esc(tx(it, "simple")) + "</p></div>" +
      '<div class="terms"><span class="lbl">' + esc(t("keyTerms")) + "</span>" + termChips(it) + "</div>" +
      '<div class="chips">' + stdChips(it) + "</div>" +
      '<details class="blk"><summary>' + esc(t("whyMatters")) + ic("down", "chev") + "</summary><p>" + esc(tx(it, "justification")) + "</p></details>" +
      '<details class="blk" open><summary>' + esc(t("f_actions")) + ic("down", "chev") + "</summary>" + actionsList(it) + "</details>" +
      '<details class="blk"><summary>' + esc(t("f_cit")) + ic("down", "chev") + "</summary>" + citations(it, "live") + "</details>" + originalEnglish(it) + "</div>" +
      '<div class="live-r card"><h2>' + esc(t("record")) + "</h2>" + statusControl(it) +
      '<div class="live-nav"><button class="btn" data-act="liveprev">' + ic(ar() ? "right" : "left") + esc(t("prev")) + '</button><button class="btn primary" data-act="livenext">' + esc(t("next")) + ic(ar() ? "left" : "right") + "</button></div></div></div>";
    return h;
  }
  function liveStep(dir) {
    var idx = ITEMS.indexOf(BY_ID[UI.liveId]);
    for (var n = 0; n < ITEMS.length; n++) {
      idx = (idx + dir + ITEMS.length) % ITEMS.length;
      if (!UI.liveSkip || !isAssessed(ITEMS[idx].id)) break;
    }
    UI.liveId = ITEMS[idx].id; render(); window.scrollTo(0, 0);
  }

  // ---------- Findings ----------
  function vFindings() {
    var all = findings(), q = UI.fdQ.trim().toLowerCase();
    var list = all.filter(function (it) {
      if (UI.fdRisk && it.risk !== UI.fdRisk) return false;
      if (UI.fdUrg && it.urgency !== UI.fdUrg) return false;
      if (q && q.split(/\s+/).some(function (w) { return (searchText(it) + " " + st(it.id).owner.toLowerCase() + " " + st(it.id).notes.toLowerCase()).indexOf(w) < 0; })) return false;
      return true;
    });
    var h = pageHead(t("fdTitle"), t("fdSub"));
    h += '<div class="toolbar"><label class="search">' + ic("search") + '<input id="fdsearch" type="search" placeholder="' + esc(t("searchPh")) + '" value="' + esc(UI.fdQ) + '"></label>' +
      sel("fdRisk", t("filterRisk"), RISKS.map(function (r) { return [r, rL(r)]; }), UI.fdRisk) + sel("fdUrg", t("filterUrg"), URGS.map(function (u) { return [u, uL(u)]; }), UI.fdUrg) +
      '<span class="muted">' + list.length + " / " + all.length + " " + esc(t("findings")) + "</span></div>";
    if (!all.length) return h + '<div class="empty">' + ic("shield") + "<b>" + esc(t("noFindings")) + "</b><span>" + esc(t("noFindingsSub")) + "</span></div>";
    if (!list.length) return h + '<div class="empty">' + ic("search") + "<b>" + esc(t("noMatch")) + "</b></div>";
    h += '<div class="fd-list">' + list.map(function (it, i) {
      var s = st(it.id), acts = tx(it, "actions"), done = s.actions.filter(Boolean).length;
      return '<article class="fd' + (it.risk === "High" ? " hi" : "") + (it.urgency === "Immediate" ? " imm" : "") + '">' +
        '<div class="fd-rank">' + (all.indexOf(it) + 1) + "</div>" +
        '<div class="fd-main"><div class="ic-meta"><span class="num">#' + it.id + '</span><span class="dom">' + esc(dn(it.section)) + "</span>" + riskBadge(it.risk) + urgBadge(it.urgency) + statusSelect(it.id, "sm") + "</div>" +
        "<h3>" + esc(tx(it, "tldr")) + "</h3>" +
        '<details class="blk"><summary>' + esc(t("f_actions")) + " · " + done + "/" + acts.length + ic("down", "chev") + "</summary>" + actionsList(it) + "</details>" +
        '<div class="fd-fields"><label>' + esc(t("owner")) + '<input type="text" data-field="owner" data-id="' + it.id + '" value="' + esc(s.owner) + '" placeholder="' + esc(t("ownerPh")) + '"></label>' +
        "<label>" + esc(t("remediation")) + '<select data-act="rem" data-id="' + it.id + '">' + REMS.map(function (r) { return '<option value="' + r + '"' + (s.remediation === r ? " selected" : "") + ">" + esc(t("rem_" + r)) + "</option>"; }).join("") + "</select></label>" +
        '<label class="wide">' + esc(t("notes")) + '<textarea rows="2" data-field="notes" data-id="' + it.id + '" placeholder="' + esc(t("clientAnswerPh")) + '">' + esc(s.notes) + "</textarea></label></div></div>" +
        '<div class="fd-side"><div class="rem-p">' + bar(pct(done, acts.length), "#1F8A5B") + "<small>" + done + "/" + acts.length + " " + esc(t("tasksDone")) + '</small></div><button class="btn sm" data-act="open" data-id="' + it.id + '">' + esc(t("open")) + "</button></div></article>";
    }).join("") + "</div>";
    return h;
  }

  // ---------- Analytics ----------
  function vAnalytics() {
    var c = stats(), f = c.findings;
    var h = pageHead(t("anTitle"), t("anSub"));
    if (!c.assessed) h += '<div class="notice">' + ic("info") + "<span>" + esc(t("emptyAudit")) + "</span></div>";
    h += '<section class="grid g3">' +
      card(t("an_compliance"), '<div class="center">' + donut([{ l: stL("compliant"), v: c.compliant, c: COLORS.compliant }, { l: t("findings"), v: c.applicable - c.compliant, c: COLORS.noncompliant }], c.applicable ? c.compliance + "%" : "—", c.compliant + " / " + c.applicable) + '</div><p class="muted small center-t">' + esc(t("an_complianceSub")) + "</p>") +
      card(t("an_completion"), '<div class="center">' + donut([{ l: t("kpi_assessed"), v: c.assessed, c: "#2F6FDE" }], c.completion + "%", c.assessed + " / " + c.total) + '</div><p class="muted small center-t">' + esc(t("an_completionSub")) + "</p>") +
      card(t("ch_status"), '<div class="donut-wrap">' + donut(statusSegs(c), String(c.total), t("controls"), 140) + legend(statusSegs(c)) + "</div>") + "</section>";
    h += '<section class="grid g2">' +
      card(t("ch_risk"), hbars(RISKS.map(function (r) { return { l: rL(r), v: c.byRisk[r], c: COLORS[r], nav: "findings?risk=" + r }; }))) +
      card(t("an_urgency"), hbars(URGS.map(function (u, i) { return { l: uL(u), v: c.byUrg[u], c: ["#8E1F17", "#D08A12", "#5B6B82"][i], nav: "findings?urg=" + encodeURIComponent(u) }; }))) + "</section>";
    h += '<section class="grid g2">' +
      card(t("an_byDomain"), hbars(DOMAINS.map(function (d) { return { l: dn(d), v: domainStats(d).open, c: "#C8372D", nav: "checklist?domain=" + encodeURIComponent(d) }; }))) +
      card(t("an_statusDomain"), domainProgress()) + "</section>";
    var totalActs = 0, doneActs = 0, rem = { notstarted: 0, inprogress: 0, done: 0 };
    f.forEach(function (it) { var s = st(it.id); totalActs += s.actions.length; doneActs += s.actions.filter(Boolean).length; rem[s.remediation]++; });
    var high = f.filter(function (it) { return it.risk === "High"; });
    h += '<section class="grid g2">' +
      card(t("an_remediation"), hbars(REMS.map(function (r, i) { return { l: t("rem_" + r), v: rem[r], c: ["#C9D1DC", "#D08A12", "#1F8A5B"][i] }; }), Math.max(1, f.length)) +
        '<div class="sp-row mt"><span>' + esc(t("an_tasks")) + "</span><b>" + doneActs + "/" + totalActs + "</b></div>" + bar(pct(doneActs, totalActs), "#1F8A5B")) +
      card(t("an_highOpen"), high.length ? '<ul class="plain">' + high.map(function (it) { return '<li><button class="linkish" data-act="open" data-id="' + it.id + '"><span class="num">#' + it.id + "</span> " + esc(tx(it, "tldr")) + "</button>" + urgBadge(it.urgency) + "</li>"; }).join("") + "</ul>" : '<p class="muted">' + esc(t("none")) + "</p>") + "</section>";
    return h;
  }

  // ---------- Executive report ----------
  function posture(c) {
    if (!c.assessed) return "none";
    if (c.compliance >= 85 && !c.byRisk.High) return "strong";
    if (c.compliance >= 60) return "moderate";
    return "weak";
  }
  function summaryText(c) {
    if (!c.assessed) return [t("emptyAudit")];
    var topD = DOMAINS.map(function (d) { return [d, domainStats(d).open]; }).filter(function (x) { return x[1]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3);
    var imm = c.byUrg.Immediate;
    if (ar()) return [
      "تم تقييم " + c.assessed + " من أصل " + c.total + " ضابطاً (" + c.completion + "%). من بين الضوابط القابلة للتطبيق التي تم تقييمها (" + c.applicable + ")، كان " + c.compliant + " ممتثلاً، و" + c.partial + " ممتثلاً جزئياً، و" + c.noncompliant + " غير ممتثل، أي بنسبة امتثال " + c.compliance + "%.",
      "يوجد " + c.open + " ملاحظة مفتوحة، منها " + c.byRisk.High + " عالية الخطورة و" + imm + " تتطلب معالجة فورية." + (topD.length ? " أكثر المجالات التي تحتاج إلى اهتمام: " + topD.map(function (x) { return dn(x[0]) + " (" + x[1] + ")"; }).join("، ") + "." : ""),
      c.open ? "نوصي بأن تعتمد الإدارة خطة العمل أدناه، وأن تبدأ بالبنود الفورية وعالية الخطورة، وأن تحدد جهة مسؤولة وموعداً نهائياً لكل منها." : "لم يتم تسجيل أي ملاحظات مفتوحة في الضوابط التي تم تقييمها."];
    return [
      c.assessed + " of " + c.total + " controls were assessed (" + c.completion + "%). Of the " + c.applicable + " applicable controls assessed, " + c.compliant + " were compliant, " + c.partial + " partially compliant and " + c.noncompliant + " non-compliant, a compliance rate of " + c.compliance + "%.",
      "There are " + c.open + " unresolved findings: " + c.byRisk.High + " high-risk, and " + imm + " needing immediate remediation." + (topD.length ? " The domains needing the most attention are " + topD.map(function (x) { return x[0] + " (" + x[1] + ")"; }).join(", ") + "." : ""),
      c.open ? "We recommend that management adopt the action plan below, starting with immediate and high-risk items, and assign an owner and deadline to each." : "No unresolved findings were recorded in the controls assessed."];
  }
  function vReport() {
    var c = stats(), f = c.findings, p = posture(c), today = new Date();
    var h = '<div class="no-print">' + pageHead(t("rpTitle"), t("rpSub"), '<button class="btn" data-act="print">' + ic("print") + esc(t("print")) + '</button><button class="btn primary" data-act="pdf">' + ic("download") + esc(t("pdf")) + "</button>") + "</div>";
    h += '<article class="report" id="report">';
    h += '<header class="rp-cover"><div class="rp-brand">' + ic("shield", "logo") + "<b>" + esc(t("appName")) + "</b></div><h1>" + esc(t("rpHeading")) + "</h1>" +
      '<dl class="rp-meta"><div><dt>' + esc(t("client")) + "</dt><dd>" + esc(S.client || t("notSet")) + "</dd></div><div><dt>" + esc(t("period")) + "</dt><dd>" + esc(S.period || t("notSet")) + "</dd></div>" +
      "<div><dt>" + esc(t("generated")) + "</dt><dd>" + esc(today.toLocaleDateString(ar() ? "ar-EG" : "en-GB", { dateStyle: "long" })) + "</dd></div>" +
      "<div><dt>" + esc(t("preparedBy")) + "</dt><dd>" + TEAM.map(esc).join(", ") + "</dd></div></dl></header>";
    h += rsec(1, t("rp1"), summaryText(c).map(function (s) { return "<p>" + esc(s) + "</p>"; }).join(""));
    h += rsec(2, t("rp2"), '<div class="rp-kpis"><div class="rk posture-' + p + '"><span>' + esc(t("postureLabel")) + "</span><b>" + esc(t("posture_" + p)) + "</b></div>" +
      '<div class="rk"><span>' + esc(t("an_compliance")) + "</span><b>" + (c.applicable ? c.compliance + "%" : "—") + "</b></div>" +
      '<div class="rk"><span>' + esc(t("openFindings")) + "</span><b>" + c.open + '</b></div><div class="rk"><span>' + esc(t("kpi_high")) + "</span><b>" + c.byRisk.High + "</b></div></div>");
    h += rsec(3, t("rp3"), '<div class="sp-row"><span>' + c.assessed + " " + esc(t("of")) + " " + c.total + " " + esc(t("controls")) + " " + esc(t("assessedOf")) + "</span><b>" + c.completion + "%</b></div>" + bar(c.completion));
    h += rsec(4, t("rp4"), '<div class="rp-two">' + donut(statusSegs(c), String(c.total), t("controls"), 140) + rtable([t("status"), t("count"), t("share")], ["compliant", "partial", "noncompliant", "na", "notchecked"].map(function (s) { return [statusBadge(s), c[s], pct(c[s], c.total) + "%"]; })) + "</div>");
    h += rsec(5, t("rp5"), rtable([t("risk"), t("count")], RISKS.map(function (r) { return [riskBadge(r), c.byRisk[r]]; })));
    h += rsec(6, t("rp6"), rtable([t("domain"), t("openFindings"), t("kpi_assessed")], DOMAINS.map(function (d) { var o = domainStats(d); return [esc(dn(d)), o.open, o.assessed + "/" + o.total]; })));
    var top = f.slice(0, 10);
    h += rsec(7, t("rp7"), top.length ? rtable(["#", t("control"), t("risk"), t("urgency"), t("status")], top.map(function (it) { return [it.id, "<b>" + esc(tx(it, "tldr")) + '</b><br><small class="muted">' + esc(dn(it.section)) + " · " + esc(it.standards.join(", ")) + "</small>", riskBadge(it.risk), urgBadge(it.urgency), statusBadge(st(it.id).status)]; })) : '<p class="muted">' + esc(t("noFindings")) + "</p>");
    h += rsec(8, t("rp8"), top.length ? '<div class="act-note"><b>' + esc(t("f_actions")) + "</b></div>" + actionsNote() + top.map(function (it) {
      return '<div class="rp-rec"><b>#' + it.id + " " + esc(tx(it, "tldr")) + '</b><p class="muted">' + esc(tx(it, "justification")) + "</p><ul>" + tx(it, "actions").map(function (a, i) { return "<li>" + (isEnh(it.actions[i]) ? "<em>" + esc(t("enhancement")) + ":</em> " : "") + esc(stripEnh(a)) + "</li>"; }).join("") + "</ul></div>";
    }).join("") : '<p class="muted">' + esc(t("noFindings")) + "</p>");
    h += rsec(9, t("rp9"), f.length ? URGS.map(function (u) {
      var g = f.filter(function (it) { return it.urgency === u; });
      if (!g.length) return "";
      return '<h4 class="rp-u">' + urgBadge(u) + " " + g.length + "</h4>" + rtable(["#", t("control"), t("risk"), t("owner"), t("remediation")], g.map(function (it) { var s = st(it.id); return [it.id, esc(tx(it, "tldr")), riskBadge(it.risk), esc(s.owner || t("unassigned")), esc(t("rem_" + s.remediation))]; }));
    }).join("") : '<p class="muted">' + esc(t("noFindings")) + "</p>");
    var cited = {}; ITEMS.forEach(function (it) { it.citations.forEach(function (ci) { (cited[ci.standard] = cited[ci.standard] || []).indexOf(ci.control) < 0 && cited[ci.standard].push(ci.control); }); });
    h += rsec(10, t("rp10"), D.sources.map(function (s) {
      return '<div class="rp-src"><b>' + esc(s.name) + "</b><span>" + esc(s.version) + '</span><a href="' + esc(s.url) + '" target="_blank" rel="noopener" dir="ltr">' + esc(s.url) + "</a><small class=\"muted\">" + esc(t("controlsCited")) + ": " + (cited[s.short] || []).map(esc).join(", ") + "</small></div>";
    }).join(""));
    return h + '<footer class="rp-foot">' + esc(t("appName")) + " · " + esc(t("preparedBy")) + ": " + TEAM.map(esc).join(", ") + "</footer></article>";
  }
  function rsec(n, title, body) { return '<section class="rp-sec"><h2><span>' + n + "</span>" + esc(title) + "</h2>" + body + "</section>"; }
  function rtable(head, rows) { return '<table class="rt"><thead><tr>' + head.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }

  // ---------- Modals & toasts ----------
  function modal(html, onReady) {
    var m = document.getElementById("modal");
    m.innerHTML = '<div class="mod-back" data-act="closemodal"></div><div class="mod" role="dialog" aria-modal="true">' + html + "</div>";
    m.hidden = false;
    var f = m.querySelector("textarea, input"); if (f) f.focus();
    if (onReady) onReady(m);
  }
  function closeModal() { var m = document.getElementById("modal"); m.hidden = true; m.innerHTML = ""; }
  function toast(msg) {
    var el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
    document.getElementById("toasts").appendChild(el);
    setTimeout(function () { el.classList.add("out"); }, 1800); setTimeout(function () { el.remove(); }, 2300);
  }
  function askNA(id) {
    var s = st(id);
    modal("<h2>" + esc(t("naTitle")) + '</h2><p class="muted">#' + id + " · " + esc(tx(BY_ID[id], "tldr")) + '</p><textarea id="na-in" rows="4" placeholder="' + esc(t("naPh")) + '">' + esc(s.naReason) + '</textarea><p class="err" id="na-err" hidden>' + esc(t("naError")) + "</p>" +
      '<div class="mod-a"><button class="btn" data-act="closemodal">' + esc(t("cancel")) + '</button><button class="btn primary" data-act="naok" data-id="' + id + '">' + esc(t("confirm")) + "</button></div>",
      function (m) { m.querySelector("#na-in").addEventListener("input", function () { m.querySelector("#na-err").hidden = true; }); });
  }
  function setStatus(id, val) {
    if (val === "na" && !st(id).naReason) { askNA(id); render(); return; }
    st(id).status = val; st(id).updated = new Date().toISOString(); save(); render(); toast(t("statusSaved"));
  }

  // ---------- Events ----------
  function applyNav(target) {
    var parts = target.split("?"), view = parts[0], qs = new URLSearchParams(parts[1] || "");
    if (view === "checklist") {
      UI.domain = UI.risk = UI.urg = UI.status = ""; UI.q = "";
      if (qs.get("status")) { UI.status = qs.get("status"); }
      if (qs.get("domain")) UI.domain = qs.get("domain");
      if (qs.get("risk")) UI.risk = qs.get("risk");
    }
    if (view === "findings") { UI.fdRisk = qs.get("risk") || ""; UI.fdUrg = qs.get("urg") || ""; UI.fdQ = ""; }
    UI.navOpen = false;
    if (route() === view) render(); else location.hash = "#" + view;
    window.scrollTo(0, 0);
  }
  function copyText(txt) {
    function fallback() { var ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).catch(fallback); else fallback();
    toast(t("copied"));
  }

  document.addEventListener("click", function (e) {
    var navEl = e.target.closest("[data-nav]");
    if (navEl) { e.preventDefault(); applyNav(navEl.getAttribute("data-nav")); return; }
    var a = e.target.closest("[data-act]");
    var menu = document.getElementById("pmenu");
    if (UI.navOpen && !e.target.closest(".sidebar") && !e.target.closest('[data-act="nav"]')) { UI.navOpen = false; document.body.classList.remove("nav-open"); }
    if (menu && !menu.hidden && !e.target.closest(".profile")) menu.hidden = true;
    if (!a) { if (e.target.closest(".nav-i")) { UI.navOpen = false; document.body.classList.remove("nav-open"); } return; }
    var act = a.getAttribute("data-act"), id = +a.getAttribute("data-id");
    if (a.tagName === "SELECT" || (a.tagName === "INPUT" && a.type === "checkbox" && act !== "hide" && act !== "liveskip" && act !== "task")) return;
    switch (act) {
      case "nav":
        if (isMobile()) { UI.navOpen = !UI.navOpen; document.body.classList.toggle("nav-open", UI.navOpen); }
        else { S.sideCollapsed = !S.sideCollapsed; save(); document.body.classList.toggle("side-collapsed", S.sideCollapsed); }
        a.setAttribute("aria-expanded", isMobile() ? UI.navOpen : !S.sideCollapsed);
        break;
      case "lang": S.lang = ar() ? "en" : "ar"; save(); render(); break;
      case "profile": menu.hidden = !menu.hidden; break;
      case "open": openDrawer(id); break;
      case "cite": openDrawer(id, a.getAttribute("data-std")); break;
      case "closedrawer": UI.drawer = null; renderDrawer(); break;
      case "drprev": case "drnext": {
        var i = ITEMS.indexOf(BY_ID[UI.drawer]) + (act === "drnext" ? 1 : -1);
        UI.drawer = ITEMS[(i + ITEMS.length) % ITEMS.length].id; UI.openCite = null; renderDrawer(); document.querySelector("#drawer .dr-body").scrollTop = 0; break;
      }
      case "toggle": UI.expanded[id] = !UI.expanded[id]; render(); break;
      case "expandall": filtered().forEach(function (it) { UI.expanded[it.id] = true; }); render(); break;
      case "collapseall": UI.expanded = {}; render(); break;
      case "clear": UI.q = UI.domain = UI.risk = UI.urg = UI.status = ""; UI.sort = "id"; render(); break;
      case "hide": S.hideCompleted = a.checked; save(); render(); break;
      case "setstatus": setStatus(id, a.getAttribute("data-s")); break;
      case "task": st(id).actions[+a.getAttribute("data-i")] = a.checked; st(id).updated = new Date().toISOString(); save(); render(); break;
      case "copy": { var c = BY_ID[id].citations[+a.getAttribute("data-i")]; copyText(c.raw); break; }
      case "liveprev": liveStep(-1); break;
      case "livenext": liveStep(1); break;
      case "livejump": UI.liveId = id; render(); break;
      case "liveskip": UI.liveSkip = a.checked; render(); break;
      case "print": if (framed()) { toast(t("printFramed")); break; } window.print(); break;
      case "pdf": if (framed()) { toast(t("printFramed")); break; } toast(t("pdfHint")); setTimeout(function () { window.print(); }, 700); break;
      case "settings":
        if (menu) menu.hidden = true;
        modal("<h2>" + esc(t("settings")) + '</h2><label>' + esc(t("client")) + '<input id="set-client" type="text" placeholder="' + esc(t("clientPh")) + '" value="' + esc(S.client) + '"></label><label>' + esc(t("period")) + '<input id="set-period" type="text" placeholder="' + esc(t("periodPh")) + '" value="' + esc(S.period) + '"></label>' +
          '<div class="team-box"><span class="lbl">' + esc(t("preparedBy")) + "</span>" + TEAM.map(esc).join(" · ") + '</div><div class="mod-a"><button class="btn" data-act="closemodal">' + esc(t("cancel")) + '</button><button class="btn primary" data-act="setok">' + esc(t("save")) + "</button></div>");
        break;
      case "setok": S.client = document.getElementById("set-client").value.trim(); S.period = document.getElementById("set-period").value.trim(); save(); closeModal(); render(); break;
      case "reset":
        if (menu) menu.hidden = true;
        modal("<h2>" + esc(t("resetTitle")) + "</h2><p>" + esc(t("resetBody")) + '</p><div class="mod-a"><button class="btn" data-act="closemodal">' + esc(t("cancel")) + '</button><button class="btn danger" data-act="resetok">' + ic("reset") + esc(t("resetDo")) + "</button></div>");
        break;
      case "resetok": {
        var keep = { lang: S.lang, client: S.client, period: S.period, side: S.sideCollapsed };
        S = freshState(); S.lang = keep.lang; S.client = keep.client; S.period = keep.period; S.sideCollapsed = keep.side;
        UI.expanded = {}; UI.drawer = null; UI.liveId = 1; save(); closeModal(); render(); toast(t("resetDone")); break;
      }
      case "export": {
        if (menu) menu.hidden = true;
        var blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }), url = URL.createObjectURL(blob), l = document.createElement("a");
        l.href = url; l.download = "secureaudit-assessment-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        break;
      }
      case "import": if (menu) menu.hidden = true; document.getElementById("importf").click(); break;
      case "naok": {
        var v = document.getElementById("na-in").value.trim();
        if (!v) { document.getElementById("na-err").hidden = false; return; }
        st(id).naReason = v; closeModal(); setStatus(id, "na"); break;
      }
      case "closemodal": closeModal(); render(); break;
    }
  });

  document.addEventListener("change", function (e) {
    var el = e.target, act = el.getAttribute("data-act"), f = el.getAttribute("data-f");
    if (act === "status") setStatus(+el.getAttribute("data-id"), el.value);
    else if (act === "rem") { st(+el.getAttribute("data-id")).remediation = el.value; save(); render(); }
    else if (act === "livesel") { UI.liveId = +el.value; render(); }
    else if (f) { UI[f] = el.value; render(); }
    else if (el.id === "importf" && el.files[0]) {
      var r = new FileReader();
      r.onload = function () { try { var fresh = freshState(); mergeInto(fresh, JSON.parse(r.result)); S = fresh; save(); render(); toast(t("importDone")); } catch (err) { toast(t("importFail")); } el.value = ""; };
      r.readAsText(el.files[0]);
    }
    else if (el.hasAttribute("data-field")) { save(); if (el.getAttribute("data-field") === "naReason") render(); }
  });

  var searchTimer;
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.hasAttribute("data-field")) {
      var s = st(+el.getAttribute("data-id")); s[el.getAttribute("data-field")] = el.value; s.updated = new Date().toISOString();
      // keep copies of the same field in sync (card + drawer)
      document.querySelectorAll('[data-field="' + el.getAttribute("data-field") + '"][data-id="' + el.getAttribute("data-id") + '"]').forEach(function (o) { if (o !== el) o.value = el.value; });
      saveSoon(); return;
    }
    if (el.id === "gsearch" || el.id === "clsearch" || el.id === "fdsearch") {
      var val = el.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        if (el.id === "fdsearch") UI.fdQ = val; else UI.q = val;
        if (el.id === "gsearch" && route() !== "checklist") { UI.domain = UI.risk = UI.urg = UI.status = ""; location.hash = "#checklist"; return; }
        render();
        var again = document.getElementById(el.id === "gsearch" ? "gsearch" : el.id);
        if (again) { again.focus(); again.setSelectionRange(val.length, val.length); }
      }, 220);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!document.getElementById("modal").hidden) { closeModal(); render(); return; }
      if (UI.drawer) { UI.drawer = null; renderDrawer(); return; }
    }
    var typing = /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || "")) || e.target.isContentEditable;
    if (typing || !document.getElementById("modal").hidden) return;
    if (route() === "live" && !UI.drawer && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      var fwd = e.key === "ArrowRight"; if (ar()) fwd = !fwd; liveStep(fwd ? 1 : -1);
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-nav][role=button]")) { e.preventDefault(); applyNav(e.target.getAttribute("data-nav")); }
  });

  window.addEventListener("hashchange", function () { UI.navOpen = false; render(); window.scrollTo(0, 0); });
  window.addEventListener("storage", function (e) { if (e.key === KEY) { S = loadState(); render(); } });

  // Expose for testing only
  window.__secureaudit = { state: function () { return S; }, stats: stats, findings: findings };
  render();
})();
