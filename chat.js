/* Standalone Full-Page Chat Bootstrap (zero inline scripts for strict CSP) */
(function () {
  "use strict";

  function loadFreshConfig(cb) {
    var s = document.createElement("script");
    s.src = "./config.js?t=" + String(Date.now());
    s.async = false;
    s.onload = function () { cb(); };
    s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }

  function detectLang() {
    try {
      var saved = window.localStorage.getItem("uai_widget_lang");
      if (saved === "en" || saved === "ar") return saved;
    } catch (_) {}
    return (document.documentElement.lang || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
  }

  function setupOfflineBanner(apiBase) {
    var banner = document.getElementById("server-status-banner");
    if (!banner || !apiBase) return;
    var healthUrl = String(apiBase).replace(/\/+$/, "") + "/api/v1/health";

    function renderOffline(checking) {
      var isEn = detectLang() === "en";
      while (banner.firstChild) banner.removeChild(banner.firstChild);
      var msg = document.createElement("span");
      msg.textContent = isEn
        ? "\u26a0\ufe0f The local server is currently offline — questions cannot be answered until the server is started."
        : "\u26a0\ufe0f الخادم المحلي متوقف حالياً — لا يمكن الإجابة على الأسئلة حتى يتم تشغيل الخادم.";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "server-offline-retry";
      btn.disabled = Boolean(checking);
      btn.textContent = checking
        ? (isEn ? "Checking..." : "جارٍ الفحص...")
        : (isEn ? "Check again" : "إعادة الفحص");
      btn.addEventListener("click", function () { checkHealth(true); });
      banner.appendChild(msg);
      banner.appendChild(btn);
      banner.hidden = false;
    }

    function checkHealth(fromButton) {
      if (fromButton) renderOffline(true);
      var ctrl = typeof AbortController === "function" ? new AbortController() : null;
      var timer = ctrl ? window.setTimeout(function () { ctrl.abort(); }, 6000) : null;
      window.fetch(healthUrl, {
        method: "GET",
        mode: "cors",
        credentials: "omit",
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (resp) {
        if (timer) window.clearTimeout(timer);
        if (resp && resp.ok) {
          banner.hidden = true;
          while (banner.firstChild) banner.removeChild(banner.firstChild);
        } else {
          renderOffline(false);
        }
      }).catch(function () {
        if (timer) window.clearTimeout(timer);
        renderOffline(false);
      });
    }

    checkHealth(false);
  }

  function boot() {
    var mount = document.getElementById("chat-mount");
    if (!mount) return;
    var cfg = window.UAI_WIDGET_CONFIG;
    var portalLink = document.getElementById("portal-link");
    if (portalLink && cfg && typeof cfg.portalUrl === "string") {
      var trimmedUrl = cfg.portalUrl.trim();
      if (/^https?:\/\//i.test(trimmedUrl)) {
        portalLink.href = trimmedUrl;
        portalLink.hidden = false;
        if (portalLink.parentElement) {
          portalLink.parentElement.classList.add("has-portal");
        }
      }
    }
    if (!cfg || !cfg.apiBase || !cfg.apiKey) {
      var box = document.createElement("div");
      box.className = "setup-box";
      var p1 = document.createElement("p");
      p1.textContent = "ملف الإعداد المحلي frontend/widget/config.js غير موجود أو لا يحتوي على مفتاح API عام.";
      var p2 = document.createElement("p");
      p2.textContent = "لإعداده تلقائياً نفّذ الأمر التالي في الطرفية ثم أعد تحميل الصفحة:";
      var cmd = document.createElement("code");
      cmd.textContent = "python scripts/make_demo_key.py --admin-username admin";
      box.appendChild(p1);
      box.appendChild(p2);
      box.appendChild(cmd);
      mount.appendChild(box);
      return;
    }

    setupOfflineBanner(cfg.apiBase);

    var backFile = /chat\.html$/i.test(window.location.pathname || "") ? "chat.html" : "./";
    var topicsUrl = "./topics.html?back=" + encodeURIComponent(backFile);

    var s = document.createElement("script");
    s.src = "./uai-widget.js";
    s.defer = true;
    s.setAttribute("data-api-base", cfg.apiBase);
    s.setAttribute("data-api-key", cfg.apiKey);
    s.setAttribute("data-language", cfg.language || "auto");
    s.setAttribute("data-primary-color", cfg.primaryColor || "#133b6e");
    s.setAttribute("data-mode", "page");
    s.setAttribute("data-title-ar", "جامعة إقليم سبأ — المساعد الجامعي الذكي");
    s.setAttribute("data-title-en", "USR Smart Assistant");
    s.setAttribute("data-topics-url", topicsUrl);
    s.setAttribute("data-container", "#chat-mount");
    s.setAttribute("data-tracking", cfg.tracking ? "true" : "false");
    if (cfg.trackerSrc && typeof cfg.trackerSrc === "string") {
      s.setAttribute("data-tracker-src", cfg.trackerSrc);
    }

    var pendingQ = "";
    try {
      var params = new URLSearchParams(window.location.search || "");
      pendingQ = (params.get("q") || "").trim();
      if (pendingQ && window.history && window.history.replaceState) {
        params.delete("q");
        var nextQs = params.toString();
        var cleanUrl = window.location.pathname + (nextQs ? "?" + nextQs : "") + (window.location.hash || "");
        window.history.replaceState(null, "", cleanUrl);
      }
    } catch (_) {}

    if (pendingQ) {
      s.addEventListener("load", function () {
        window.setTimeout(function () {
          if (window.UAIWidget && typeof window.UAIWidget.ask === "function") {
            window.UAIWidget.ask(pendingQ);
          }
        }, 250);
      });
    }

    document.body.appendChild(s);
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadFreshConfig(boot);
  });
})();
