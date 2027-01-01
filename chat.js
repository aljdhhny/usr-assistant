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
    s.setAttribute("data-container", "#chat-mount");
    s.setAttribute("data-tracking", cfg.tracking ? "true" : "false");
    if (cfg.trackerSrc && typeof cfg.trackerSrc === "string") {
      s.setAttribute("data-tracker-src", cfg.trackerSrc);
    }
    document.body.appendChild(s);
  });
})();
