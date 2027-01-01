/* Standalone Full-Page Chat Bootstrap (zero inline scripts for strict CSP) */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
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
  });
})();
