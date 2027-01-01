/* University of Saba Region Anonymous Tracker (NFR-12..15, D20, D21) */
(function () {
  "use strict";
  try {
    var W = window, D = document, N = navigator, sc = D.currentScript;
    if (!sc) {
      var all = D.getElementsByTagName("script");
      for (var i = all.length - 1; i >= 0; i--) {
        if ((all[i].src || "").indexOf("tracker.js") >= 0) { sc = all[i]; break; }
      }
    }
    var ga = function (k) { return (sc && sc.getAttribute(k)) || ""; };
    var apiKey = ga("data-api-key");
    var ep = ga("data-api-base").replace(/\/+$/, "") + "/api/v1/analytics/collect";
    var pageName = ga("data-page-name");
    var consentReq = ga("data-consent") === "required";
    var showNotice = ga("data-show-notice") === "true";
    var noticeTxt = ga("data-notice-text");
    var ignoreDnt = !!(sc && sc.hasAttribute("data-ignore-dnt"));
    var SLUG = /^[a-z0-9_-]{1,100}$/, SK = "uai_trk_s", NK = "uai_trk_n";

    var off = (!ignoreDnt && (N.doNotTrack === "1" || W.doNotTrack === "1")) || !apiKey;
    var ok = !consentReq, started = false, q = [], timer = null;
    var sid = "", sAt = "", vid = "", curP = "", prevP = null, vAt = 0, visMs = 0, visAt = 0, leftId = "";

    var iso = function () { return new Date().toISOString(); };
    var uid = function () {
      if (W.crypto && W.crypto.randomUUID) return W.crypto.randomUUID();
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        var r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 3) | 8).toString(16);
      });
    };
    var cPath = function (p) {
      try { return String(p || W.location.pathname || "/").split("?")[0].split("#")[0] || "/"; } catch (_) { return "/"; }
    };
    var cRef = function () {
      try { if (!D.referrer) return null; var u = new URL(D.referrer); return u.origin + u.pathname; } catch (_) { return null; }
    };
    var pName = function () {
      if (pageName) return pageName.slice(0, 200);
      var h = D.querySelector && D.querySelector("h1");
      if (h && h.textContent && h.textContent.trim()) return h.textContent.trim().slice(0, 200);
      return (D.title && D.title.trim().slice(0, 200)) || cPath();
    };

    function sess() {
      var now = Date.now();
      try {
        var raw = W.sessionStorage.getItem(SK);
        if (raw) {
          var s = JSON.parse(raw);
          if (s && s.i && s.l && now - s.l < 18e5) {
            sid = s.i; sAt = s.a || iso(); s.l = now;
            W.sessionStorage.setItem(SK, JSON.stringify(s));
            return false;
          }
        }
      } catch (_) {}
      sid = uid(); sAt = iso();
      try { W.sessionStorage.setItem(SK, JSON.stringify({ i: sid, a: sAt, l: now })); } catch (_) {}
      return true;
    }

    function send(evs, beacon) {
      if (!evs.length || !apiKey) return;
      var body = JSON.stringify({
        api_key: apiKey,
        sent_at: iso(),
        session: {
          session_id: sid, started_at: sAt,
          language: (N.language || D.documentElement.lang || "ar").slice(0, 20),
          viewport: { w: W.innerWidth || 0, h: W.innerHeight || 0 },
          referrer: cRef(), entry_page: cPath()
        },
        events: evs
      });
      try {
        if (beacon && N.sendBeacon && N.sendBeacon(ep, new Blob([body], { type: "text/plain;charset=UTF-8" }))) return;
        if (W.fetch) {
          W.fetch(ep, {
            method: "POST", keepalive: true, credentials: "omit", body: body,
            headers: { "Content-Type": beacon ? "text/plain;charset=UTF-8" : "application/json", "X-API-Key": apiKey }
          }).catch(function () {});
        }
      } catch (_) {}
    }

    function flush(beacon) {
      if (!q.length || off || !ok) return;
      send(q.splice(0, 20), !!beacon);
      if (beacon) while (q.length) send(q.splice(0, 20), true);
    }

    function push(type, data) {
      if (off || !ok) return;
      if (sess()) q.push({ type: "session_start", client_event_id: uid(), ts: iso(), page: { name: pName(), path: cPath(), referrer_path: null }, data: {} });
      if (q.length >= 100) q.shift();
      q.push({ type: type, client_event_id: uid(), ts: iso(), page: { name: pName(), path: curP || cPath(), referrer_path: prevP }, data: data || {} });
      if (q.length >= 20) flush(false);
    }

    function clkVis(v) {
      var n = Date.now();
      if (v) { if (!visAt) visAt = n; } else if (visAt) { visMs += Math.max(0, n - visAt); visAt = 0; }
    }

    function leave(reason, beacon) {
      if (!vid || leftId === vid) return;
      var n = Date.now(), vm = visMs + (visAt ? Math.max(0, n - visAt) : 0);
      leftId = vid;
      push("page_leave", {
        client_view_id: vid,
        duration_seconds: Math.max(0, Math.round((n - vAt) / 10) / 100),
        visible_seconds: Math.max(0, Math.round(vm / 10) / 100),
        leave_reason: reason
      });
      if (beacon) flush(true);
    }

    function view(init) {
      var np = cPath();
      if (!init && np === curP) return;
      if (!init && vid) { leave("NAVIGATE", false); prevP = curP; }
      curP = np; vid = uid(); leftId = ""; vAt = Date.now(); visMs = 0;
      visAt = D.visibilityState === "hidden" ? 0 : vAt;
      push("page_view", { client_view_id: vid });
    }

    function notice() {
      try {
        if (!D.body || W.sessionStorage.getItem(NK) === "1") return;
        var ar = (D.documentElement.lang || N.language || "ar").toLowerCase().indexOf("ar") === 0;
        var b = D.createElement("div"), t = D.createElement("span"), btn = D.createElement("button");
        b.setAttribute("role", "status"); b.setAttribute("dir", ar ? "rtl" : "ltr");
        Object.assign(b.style, {
          position: "fixed", bottom: "12px", insetInlineStart: "12px", maxWidth: "340px",
          zIndex: "2147483000", background: "#0f294a", color: "#fff", padding: "9px 12px",
          borderRadius: "8px", font: "13px/1.4 system-ui,sans-serif",
          boxShadow: "0 4px 14px rgba(0,0,0,.2)", display: "flex", alignItems: "center", gap: "8px"
        });
        t.textContent = noticeTxt || (ar ? "نستخدم إحصاءات أداء مجهولة لتحسين الخدمة دون بيانات شخصية." : "We collect anonymous performance statistics without personal data.");
        btn.type = "button"; btn.textContent = ar ? "حسناً" : "OK";
        Object.assign(btn.style, {
          background: "#fff", color: "#0f294a", border: "0", borderRadius: "4px",
          padding: "3px 9px", cursor: "pointer", fontWeight: "600"
        });
        btn.onclick = function () { try { W.sessionStorage.setItem(NK, "1"); } catch (_) {} if (b.parentNode) b.parentNode.removeChild(b); };
        b.appendChild(t); b.appendChild(btn); D.body.appendChild(b);
      } catch (_) {}
    }

    function boot() {
      if (started || off || !ok) return;
      started = true;
      if (sess()) q.push({ type: "session_start", client_event_id: uid(), ts: iso(), page: { name: pName(), path: cPath(), referrer_path: null }, data: {} });
      view(true);
      if (W.history) {
        ["pushState", "replaceState"].forEach(function (m) {
          var o = W.history[m];
          if (typeof o === "function") W.history[m] = function () { var r = o.apply(this, arguments); try { view(false); } catch (_) {} return r; };
        });
        W.addEventListener("popstate", function () { try { view(false); } catch (_) {} });
      }
      D.addEventListener("click", function (e) {
        try {
          var el = e.target && e.target.closest ? e.target.closest("[data-track]") : null;
          if (!el || el.tagName === "FORM") return;
          var s = (el.getAttribute("data-track") || "").trim();
          if (!SLUG.test(s)) return;
          var tg = el.tagName.toUpperCase();
          push("click", { element_name: s, element_type: tg === "A" ? "LINK" : tg === "BUTTON" ? "BUTTON" : "OTHER", client_view_id: vid });
        } catch (_) {}
      }, true);
      D.addEventListener("submit", function (e) {
        try {
          var f = e.target, s = f && f.getAttribute ? (f.getAttribute("data-track") || "").trim() : "";
          if (!SLUG.test(s)) return;
          push("form_submit", { element_name: s, element_type: "FORM", form_name: s, success: f.checkValidity ? !!f.checkValidity() : true, client_view_id: vid });
        } catch (_) {}
      }, true);
      D.addEventListener("visibilitychange", function () {
        try {
          if (D.visibilityState === "hidden") { clkVis(false); leave("HIDDEN", true); }
          else { leftId = ""; clkVis(true); }
        } catch (_) {}
      });
      W.addEventListener("pagehide", function () {
        try { clkVis(false); leave("CLOSE", false); push("session_end", { reason: "PAGEHIDE" }); flush(true); } catch (_) {}
      });
      W.addEventListener("error", function (e) {
        try {
          var er = e && e.error;
          push("error", { error_type: ((er && er.name) || "Error").slice(0, 100), message: String((e && e.message) || (er && er.message) || "Script error").slice(0, 500), stack: String((er && er.stack) || "").slice(0, 2000), severity: "ERROR" });
        } catch (_) {}
      });
      W.addEventListener("unhandledrejection", function (e) {
        try {
          var r = e && e.reason;
          push("error", { error_type: ((r && r.name) || "UnhandledRejection").slice(0, 100), message: String((r && r.message) || r || "Unhandled rejection").slice(0, 500), stack: String((r && r.stack) || "").slice(0, 2000), severity: "ERROR" });
        } catch (_) {}
      });
      timer = W.setInterval(function () { try { flush(false); } catch (_) {} }, 10000);
      if (showNotice) {
        (W.requestIdleCallback || function (fn) { W.setTimeout(fn, 150); })(notice);
      }
    }

    W.UAITracker = {
      track: function (t, d) { try { push(String(t || ""), d || {}); } catch (_) {} },
      click: function (n) { try { var s = String(n || "").trim(); if (SLUG.test(s)) push("click", { element_name: s, element_type: "BUTTON", client_view_id: vid }); } catch (_) {} },
      formSubmit: function (n, s) { try { var k = String(n || "").trim(); if (SLUG.test(k)) push("form_submit", { element_name: k, element_type: "FORM", form_name: k, success: !!s, client_view_id: vid }); } catch (_) {} },
      setPageName: function (n) { try { pageName = String(n || "").trim().slice(0, 200); } catch (_) {} },
      consent: function (a) { try { ok = !!a; if (ok && !off) boot(); } catch (_) {} },
      disable: function () { try { off = true; q = []; if (timer) { W.clearInterval(timer); timer = null; } } catch (_) {} }
    };

    if (!off && ok) {
      if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", function () { try { boot(); } catch (_) {} });
      else boot();
    }
  } catch (_) {}
})();
