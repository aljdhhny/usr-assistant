/* University of Saba Region Smart Assistant Chat Widget (Shadow DOM, zero deps) */
(function () {
  "use strict";
  try {
    var W = window, D = document, N = navigator, sc = D.currentScript;
    if (!sc) {
      var ss = D.getElementsByTagName("script");
      for (var i = ss.length - 1; i >= 0; i--) if ((ss[i].src || "").indexOf("uai-widget.js") >= 0) { sc = ss[i]; break; }
    }
    var ga = function (k, d) { var v = sc && sc.getAttribute(k); return v && String(v).trim() ? String(v).trim() : (d || ""); };
    var rb = ga("data-api-base").replace(/\/+$/, "");
    if (rb.slice(-7) === "/api/v1") rb = rb.slice(0, -7);
    var col = ga("data-primary-color", "#133b6e");
    if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(col) && !/^(rgb|hsl)a?\([\d\s.,%]+\)$/.test(col)) col = "#133b6e";
    var cfg = {
      apiBase: rb, apiKey: ga("data-api-key"),
      language: ga("data-language", "auto").toLowerCase(),
      position: ga("data-position", "end").toLowerCase() === "start" ? "start" : "end",
      primaryColor: col,
      titleAr: ga("data-title-ar", "المساعد الجامعي الذكي"),
      titleEn: ga("data-title-en", "University Smart Assistant"),
      mode: ga("data-mode", "floating").toLowerCase() === "page" ? "page" : "floating",
      tracking: ga("data-tracking", "false").toLowerCase() === "true",
      trackerSrc: ga("data-tracker-src"),
      topicsUrl: ga("data-topics-url"),
      debug: ga("data-debug", "false").toLowerCase() === "true",
      container: ga("data-container"),
      nonce: ga("data-csp-nonce") || (sc && sc.nonce) || ""
    };

    var LNG_K = "uai_widget_lang", TMO = 310000, AR = /[\u0600-\u06FF\u0750-\u077F]/;
    var TXT = {
      ar: {
        openLbl: "فتح نافذة المساعد الجامعي", closeLbl: "إغلاق المحادثة", newChat: "محادثة جديدة",
        langBtn: "EN", langLbl: "التبديل إلى الإنجليزية",
        ph: "اكتب سؤالك هنا... (Enter للإرسال، Shift+Enter لسطر جديد)", phMob: "اكتب سؤالك هنا...", send: "إرسال",
        disc: "الإجابات مستندة إلى المصادر الرسمية للجامعة وقد تتطلب التأكيد الرسمي.",
        welcome: "مرحباً بك في المساعد الجامعي الذكي لجامعة إقليم سبأ. اسألني عن الكليات والأقسام والمقررات والجداول أو اللوائح الأكاديمية.",
        topicsBtn: "ما الذي يجيب عليه المساعد",
        suggTtl: "أسئلة مقترحة:", suggRefresh: "تحديث الأسئلة", suggRefreshLbl: "عرض أسئلة مقترحة أخرى من بنك الأسئلة",
        suggShow: "إظهار", suggHide: "إخفاء",
        typingFast: "جارٍ التحقق من بنك الأسئلة...", typing: "جاري البحث في المصادر...",
        unapproved: "هذا ما يطابق سؤالك ولكن لم يتم اعتماد الجواب",
        approvedBadge: "✓ إجابة معتمدة",
        srcs: "المصادر", doc: "الوثيقة", ver: "الإصدار", art: "المادة", pg: "صفحة", sec: "القسم", sh: "الورقة",
        refTtl: "جهة الاختصاص للمراجعة", visit: "زيارة الصفحة الرسمية",
        helpful: "هل كانت الإجابة مفيدة؟", up: "إجابة مفيدة", dn: "إجابة غير مفيدة",
        copy: "نسخ", copied: "✓ تم النسخ",
        saveImg: "حفظ صورة", savedImg: "✓ تم الحفظ",
        tblRows: "صفاً — اسحب أفقياً لعرض كامل الجدول", tblItem: "البند", tblCourse: "المقرر",
        imgHdr: "جامعة إقليم سبأ — المساعد الجامعي الذكي", imgQ: "السؤال:", imgSrc: "المصدر:", imgMore: "... (باقي التفاصيل في صفحة المساعد)",
        fbOk: "شكراً لتقييمك!", fbAsk: "ما سبب عدم ملاءمة الإجابة؟",
        fbPh: "تعليق إضافي (اختياري، بدون بيانات شخصية)...", fbSend: "إرسال التقييم", fbNo: "إلغاء",
        reasons: [["WRONG", "غير دقيقة"], ["OUTDATED", "قديمة"], ["INCOMPLETE", "ناقصة"], ["UNCLEAR", "غير واضحة"], ["OTHER", "أخرى"]],
        retry: "إعادة المحاولة",
        eAuth: "الخدمة غير مهيأة حالياً. يرجى مراجعة مسؤول البوابة.",
        eSrv: "الخدمة غير متاحة مؤقتاً. يرجى المحاولة لاحقاً.",
        eNet: "⚠️ الخادم المحلي متوقف حالياً أو تعذر الاتصال به — يرجى المحاولة بعد تشغيل الخادم.",
        eTmo: "استغرق الرد وقتاً أطول من المعتاد. يمكنك إعادة المحاولة.",
        eRl: "تم تجاوز الحد المسموح للطلبات. يرجى الانتظار {s} ثانية ثم المحاولة مجدداً.",
        eShort: "يرجى كتابة سؤال من حرفين على الأقل.", eLong: "تجاوز السؤال الحد الأقصى ({max} حرف).", eFb: "تعذر إرسال التقييم حالياً."
      },
      en: {
        openLbl: "Open University Smart Assistant", closeLbl: "Close chat", newChat: "New conversation",
        langBtn: "عربي", langLbl: "Switch to Arabic",
        ph: "Ask your question... (Enter to send, Shift+Enter for new line)", phMob: "Ask your question...", send: "Send",
        disc: "Answers come from official university sources and may require confirmation.",
        welcome: "Welcome to the University of Saba Region Smart Assistant. Ask about faculties, departments, courses, schedules, or academic regulations.",
        topicsBtn: "What can the assistant answer?",
        suggTtl: "Suggested questions:", suggRefresh: "More questions", suggRefreshLbl: "Load different suggested questions from the Q&A bank",
        suggShow: "Show", suggHide: "Hide",
        typingFast: "Checking Q&A bank...", typing: "Searching indexed sources...",
        unapproved: "This matches your question, but the answer has not been approved yet.",
        approvedBadge: "✓ Approved answer",
        srcs: "Sources", doc: "Document", ver: "Version", art: "Article", pg: "Page", sec: "Section", sh: "Sheet",
        refTtl: "Contact Office", visit: "Visit official page",
        helpful: "Was this answer helpful?", up: "Helpful", dn: "Not helpful",
        copy: "Copy", copied: "✓ Copied",
        saveImg: "Save Image", savedImg: "✓ Saved",
        tblRows: "rows — swipe horizontally to view full table", tblItem: "Item", tblCourse: "Course",
        imgHdr: "University of Saba Region — Smart Assistant", imgQ: "Question:", imgSrc: "Source:", imgMore: "... (full details in assistant chat)",
        fbOk: "Thank you for your feedback!", fbAsk: "Why wasn't this answer helpful?",
        fbPh: "Optional comment (avoid personal data)...", fbSend: "Submit feedback", fbNo: "Cancel",
        reasons: [["WRONG", "Inaccurate"], ["OUTDATED", "Outdated"], ["INCOMPLETE", "Incomplete"], ["UNCLEAR", "Unclear"], ["OTHER", "Other"]],
        retry: "Retry",
        eAuth: "Service is not configured. Please contact the portal administrator.",
        eSrv: "Service temporarily unavailable. Please try again later.",
        eNet: "⚠️ The local server is currently offline or unreachable — please try again once the server is running.",
        eTmo: "The request timed out. You can try again.",
        eRl: "Too many requests. Please wait {s} seconds and try again.",
        eShort: "Please enter at least 2 characters.", eLong: "Question exceeds maximum length ({max} chars).", eFb: "Unable to submit feedback right now."
      }
    };

    var pickLang = function () {
      try { var s = W.localStorage.getItem(LNG_K); if (s === "ar" || s === "en") return s; } catch (_) {}
      if (cfg.language === "ar" || cfg.language === "en") return cfg.language;
      return String((D.documentElement && D.documentElement.lang) || N.language || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
    };

    var st = {
      lang: pickLang(), open: cfg.mode === "page", busy: false, booted: false, destroyed: false,
      loaded: false, hasMsg: false, maxLen: 1000, wAr: "", wEn: "", sugg: [], shownIds: [], suggBusy: false, suggCollapsed: false, cid: "", pendAsk: null, srcTimer: null,
      lastRef: null, lastReplyAt: 0, dwellSentFor: "", capSentFor: "", askStartedAt: 0,
      pid: (W.crypto && W.crypto.randomUUID) ? W.crypto.randomUUID() : ("p-" + Math.random().toString(36).slice(2) + Date.now().toString(36)),
      qCount: 0, pTimer: null
    };

    var tr = function (k) { return (TXT[st.lang] && TXT[st.lang][k]) || TXT.ar[k] || k; };
    var dbg = function (m) { if (cfg.debug && W.console && W.console.warn) W.console.warn("[UAIWidget] " + m); };
    var trk = function (s) { if (cfg.tracking) try { if (W.UAITracker && W.UAITracker.click) W.UAITracker.click(s); } catch (_) {} };
    var clr = function (n) { while (n && n.firstChild) n.removeChild(n.firstChild); };

    var sendSig = function (sigType, ref, dwellMs) {
      if (!cfg.apiBase || !cfg.apiKey || !sigType) return;
      try {
        var cid = (ref && ref.conversation_id) || st.cid || null;
        var seq = (ref && ref.seq_no) || null;
        if (sigType !== "ABANDONED_WAIT" && (!cid || !seq)) return;
        var body = { signal_type: sigType };
        if (cid) body.conversation_id = cid;
        if (seq) body.seq_no = seq;
        if (typeof dwellMs === "number" && !isNaN(dwellMs) && dwellMs >= 0) {
          body.dwell_ms = Math.min(3600000, Math.round(dwellMs));
        }
        W.fetch(cfg.apiBase + "/api/v1/chat/signals", {
          method: "POST",
          keepalive: true,
          credentials: "omit",
          mode: "cors",
          headers: { "Content-Type": "application/json", "X-API-Key": cfg.apiKey },
          body: JSON.stringify(body)
        }).catch(function () {});
      } catch (_) {}
    };

    var flushDwell = function () {
      if (!st.lastRef || !st.lastReplyAt) return;
      var k = st.lastRef.conversation_id + ":" + st.lastRef.seq_no;
      if (st.dwellSentFor === k) return;
      st.dwellSentFor = k;
      sendSig("READ_DWELL", st.lastRef, Math.max(0, Date.now() - st.lastReplyAt));
    };

    var markScreenshot = function () {
      if (!st.lastRef) return;
      var k = st.lastRef.conversation_id + ":" + st.lastRef.seq_no;
      if (st.capSentFor === k) return;
      st.capSentFor = k;
      trk("widget-screenshot");
      sendSig("SCREENSHOT_OR_PRINT", st.lastRef, null);
    };

    var sendPresence = function (statusStr) {
      if (!cfg.apiBase || !cfg.apiKey || !st.pid) return;
      try {
        var vp = String(W.innerWidth || 0) + "x" + String(W.innerHeight || 0);
        W.fetch(cfg.apiBase + "/api/v1/chat/presence", {
          method: "POST",
          keepalive: true,
          credentials: "omit",
          mode: "cors",
          headers: { "Content-Type": "application/json", "X-API-Key": cfg.apiKey },
          body: JSON.stringify({
            presence_id: st.pid,
            status: statusStr || (st.busy ? "WAITING_ANSWER" : "ACTIVE"),
            page: "CHAT",
            language: st.lang === "en" ? "en" : "ar",
            viewport: vp,
            questions_count: st.qCount || 0
          })
        }).catch(function () {});
      } catch (_) {}
    };

    var startPresence = function () {
      if (st.pTimer || !cfg.apiBase || !cfg.apiKey) return;
      sendPresence(D.visibilityState === "hidden" ? "IDLE" : "ACTIVE");
      st.pTimer = W.setInterval(function () {
        if (st.destroyed) return;
        if (D.visibilityState !== "hidden") {
          sendPresence(st.busy ? "WAITING_ANSWER" : "ACTIVE");
        }
      }, 25000);
    };

    var stopPresence = function () {
      if (st.pTimer) { W.clearInterval(st.pTimer); st.pTimer = null; }
    };

    var wrapCanvasLines = function (ctx, text, maxW) {
      var out = [], paras = String(text || "").replace(/\r\n?/g, "\n").split("\n");
      for (var p = 0; p < paras.length; p++) {
        var raw = paras[p].trim();
        if (!raw) { out.push(""); continue; }
        var words = raw.split(/\s+/), line = "";
        for (var i = 0; i < words.length; i++) {
          var test = line ? (line + " " + words[i]) : words[i];
          if (ctx.measureText(test).width > maxW && line) {
            out.push(line);
            line = words[i];
          } else {
            line = test;
          }
        }
        if (line) out.push(line);
      }
      return out;
    };

    var saveAnswerAsImage = function (qText, aText, cites, lang) {
      return new Promise(function (resolve) {
        try {
          var isEn = lang === "en";
          var T = TXT[isEn ? "en" : "ar"] || TXT.ar;
          var Wpx = 960, pad = 38, innerW = Wpx - pad * 2, hdrH = 78;
          var c = D.createElement("canvas");
          c.width = Wpx; c.height = 400;
          var ctx = c.getContext("2d");
          if (!ctx) { resolve(false); return; }

          ctx.direction = isEn ? "ltr" : "rtl";
          ctx.textAlign = isEn ? "left" : "right";
          var textX = isEn ? pad : (Wpx - pad);

          ctx.font = "700 22px 'Segoe UI', Tahoma, Arial, sans-serif";
          var qLines = qText ? wrapCanvasLines(ctx, T.imgQ + " " + qText, innerW - 28).slice(0, 4) : [];

          ctx.font = "400 20px 'Segoe UI', Tahoma, Arial, sans-serif";
          var cleanAns = String(aText || "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\s*\|\s*/g, "  •  ");
          var rawALines = wrapCanvasLines(ctx, cleanAns, innerW);
          var maxBodyLines = 72;
          var truncated = rawALines.length > maxBodyLines;
          var aLines = truncated ? rawALines.slice(0, maxBodyLines).concat([T.imgMore]) : rawALines;

          var srcLine = cites && cites.length && cites[0] && cites[0].label ? (T.imgSrc + " " + String(cites[0].label)) : "";
          ctx.font = "600 17px 'Segoe UI', Tahoma, Arial, sans-serif";
          var sLines = srcLine ? wrapCanvasLines(ctx, srcLine, innerW).slice(0, 2) : [];

          var qBoxH = qLines.length ? (qLines.length * 32 + 26) : 0;
          var bodyH = Math.max(60, aLines.length * 30 + 18);
          var footH = sLines.length ? (sLines.length * 26 + 34) : 34;
          var totalH = Math.min(3400, hdrH + 24 + qBoxH + (qBoxH ? 18 : 0) + bodyH + footH + 20);

          c.width = Wpx; c.height = totalH;
          ctx = c.getContext("2d");
          ctx.direction = isEn ? "ltr" : "rtl";
          ctx.textAlign = isEn ? "left" : "right";

          // Background & header
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, Wpx, totalH);
          ctx.fillStyle = cfg.primaryColor || "#133b6e";
          ctx.fillRect(0, 0, Wpx, hdrH);

          ctx.fillStyle = "#ffffff";
          ctx.font = "700 24px 'Segoe UI', Tahoma, Arial, sans-serif";
          ctx.fillText(T.imgHdr, textX, 48);

          var y = hdrH + 24;
          if (qLines.length) {
            ctx.fillStyle = "#eef4fb";
            ctx.fillRect(pad, y, innerW, qBoxH);
            ctx.strokeStyle = "#bfd0e6";
            ctx.lineWidth = 1.5;
            ctx.strokeRect(pad, y, innerW, qBoxH);
            ctx.fillStyle = "#0f294a";
            ctx.font = "700 21px 'Segoe UI', Tahoma, Arial, sans-serif";
            var qX = isEn ? (pad + 14) : (Wpx - pad - 14);
            for (var qi = 0; qi < qLines.length; qi++) {
              ctx.fillText(qLines[qi], qX, y + 32 + qi * 32);
            }
            y += qBoxH + 22;
          }

          ctx.fillStyle = "#111827";
          ctx.font = "400 20px 'Segoe UI', Tahoma, Arial, sans-serif";
          for (var ai = 0; ai < aLines.length; ai++) {
            if (y + 24 > totalH - footH) break;
            if (aLines[ai]) ctx.fillText(aLines[ai], textX, y + 22);
            y += 30;
          }

          // Footer
          var fy = totalH - footH;
          ctx.fillStyle = "#f4f7fb";
          ctx.fillRect(0, fy, Wpx, footH);
          ctx.fillStyle = "#d7e0ec";
          ctx.fillRect(0, fy, Wpx, 1);
          ctx.fillStyle = "#475569";
          ctx.font = "600 16px 'Segoe UI', Tahoma, Arial, sans-serif";
          for (var si = 0; si < sLines.length; si++) {
            ctx.fillText(sLines[si], textX, fy + 26 + si * 24);
          }

          c.toBlob(function (blob) {
            if (!blob) { resolve(false); return; }
            var fname = "usr-assistant-answer.png";
            try {
              if (N.share && N.canShare && typeof File === "function") {
                var file = new File([blob], fname, { type: "image/png" });
                if (N.canShare({ files: [file] })) {
                  N.share({ files: [file], title: T.imgHdr }).then(function () { resolve(true); }).catch(function () {
                    // User dismissed share sheet or fallback to direct download
                    var u = URL.createObjectURL(blob), a = D.createElement("a");
                    a.href = u; a.download = fname; D.body.appendChild(a); a.click(); a.remove();
                    W.setTimeout(function () { URL.revokeObjectURL(u); }, 1500);
                    resolve(true);
                  });
                  return;
                }
              }
            } catch (_) {}
            var url = URL.createObjectURL(blob), link = D.createElement("a");
            link.href = url; link.download = fname; D.body.appendChild(link); link.click(); link.remove();
            W.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
            resolve(true);
          }, "image/png");
        } catch (_) { resolve(false); }
      });
    };

    var copyPlain = function (txt) {
      var val = String(txt || "");
      if (!val) return Promise.resolve(false);
      if (N.clipboard && N.clipboard.writeText) {
        return N.clipboard.writeText(val).then(function () { return true; }).catch(function () { return false; });
      }
      try {
        var tmp = D.createElement("textarea");
        tmp.value = val;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        D.body.appendChild(tmp);
        tmp.select();
        var ok = D.execCommand && D.execCommand("copy");
        D.body.removeChild(tmp);
        return Promise.resolve(!!ok);
      } catch (_) { return Promise.resolve(false); }
    };

    var ensureTracker = function () {
      if (!cfg.tracking || !cfg.apiBase || !cfg.apiKey) return;
      try {
        if (W.UAITracker) return;
        var all = D.getElementsByTagName("script");
        for (var i = 0; i < all.length; i++) if ((all[i].src || "").indexOf("tracker.js") >= 0) return;
        var ts = D.createElement("script");
        ts.src = cfg.trackerSrc || (cfg.apiBase + "/static/tracker/tracker.js"); ts.defer = true;
        ts.setAttribute("data-api-base", cfg.apiBase); ts.setAttribute("data-api-key", cfg.apiKey);
        if (cfg.nonce) ts.setAttribute("nonce", cfg.nonce);
        (D.head || D.documentElement).appendChild(ts);
      } catch (_) {}
    };

    var el = function (tag, a) {
      var n = D.createElement(tag);
      if (a) for (var k in a) if (Object.prototype.hasOwnProperty.call(a, k) && a[k] !== null && a[k] !== undefined && a[k] !== false) {
        if (k === "text") n.textContent = String(a[k]);
        else if (k === "cls") n.className = String(a[k]);
        else if (k.indexOf("on") === 0 && typeof a[k] === "function") n.addEventListener(k.slice(2).toLowerCase(), a[k]);
        else n.setAttribute(k, a[k] === true ? "" : String(a[k]));
      }
      for (var i = 2; i < arguments.length; i++) {
        var c = arguments[i]; if (!c) continue;
        if (Array.isArray(c)) {
          for (var j = 0; j < c.length; j++) if (c[j]) n.appendChild(typeof c[j] === "string" ? D.createTextNode(c[j]) : c[j]);
        } else {
          n.appendChild(typeof c === "string" ? D.createTextNode(c) : c);
        }
      }
      return n;
    };

    var ico = function (ds, sz) {
      var ns = "http://www.w3.org/2000/svg", s = D.createElementNS(ns, "svg");
      s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", String(sz || 20)); s.setAttribute("height", String(sz || 20));
      s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "2");
      s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round"); s.setAttribute("aria-hidden", "true");
      (Array.isArray(ds) ? ds : [ds]).forEach(function (d) { var p = D.createElementNS(ns, "path"); p.setAttribute("d", d); s.appendChild(p); });
      return s;
    };

    var safeUrl = function (u, mail) {
      try {
        var s = String(u || "").trim(); if (!s) return null;
        if (mail && /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(s)) return s;
        var p = new URL(s); return p.protocol === "https:" ? p.href : null;
      } catch (_) { return null; }
    };
    var dirOf = function (t, fb) { return t && AR.test(t) ? "rtl" : (t && /[A-Za-z]/.test(t) ? "ltr" : (fb === "en" ? "ltr" : "rtl")); };

    /* Safe DOM-only minimal Markdown: bold, lists, breaks, https links, [N] citation pills */
    var rInline = function (txt, box, onCite) {
      var re = /(\*\*[^*\n]+\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|https:\/\/[^\s<>()]+|\[(\d{1,2})\])/g, last = 0, m;
      while ((m = re.exec(txt)) !== null) {
        if (m.index > last) box.appendChild(D.createTextNode(txt.slice(last, m.index)));
        var tok = m[0];
        if (tok.slice(0, 2) === "**" && tok.slice(-2) === "**") box.appendChild(el("strong", { text: tok.slice(2, -2) }));
        else if (m[2] && m[3]) {
          var h1 = safeUrl(m[3], false);
          box.appendChild(h1 ? el("a", { href: h1, target: "_blank", rel: "noopener noreferrer", cls: "u-a", text: m[2] }) : D.createTextNode(m[2]));
        } else if (tok.indexOf("https://") === 0) {
          var cu = tok.replace(/[.,;:!?)]+$/, ""), tl = tok.slice(cu.length), h2 = safeUrl(cu, false);
          box.appendChild(h2 ? el("a", { href: h2, target: "_blank", rel: "noopener noreferrer", cls: "u-a", text: cu }) : D.createTextNode(cu));
          if (tl) box.appendChild(D.createTextNode(tl));
        } else if (m[4]) {
          (function (idx) {
            box.appendChild(el("button", { type: "button", cls: "u-cref", "aria-label": "[" + idx + "]", text: "[" + idx + "]", onClick: function () { if (onCite) onCite(idx); } }));
          })(parseInt(m[4], 10));
        }
        last = re.lastIndex;
      }
      if (last < txt.length) box.appendChild(D.createTextNode(txt.slice(last)));
    };

    var NOWRAP_CELL = /^[\d\s:–—\-\/.%+()A-Za-z]{1,28}$/;

    var parseKvBullet = function (raw) {
      if (!raw || raw.indexOf("|") < 0) return null;
      var segs = raw.split(/\s*\|\s*/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (segs.length < 2) return null;
      var row = {}, keys = [];
      for (var i = 0; i < segs.length; i++) {
        var seg = segs[i];
        if (i === 0) {
          var dm = seg.match(/^(.+)\s+[—–-]\s+([^:—–-]{1,35}):\s+(.+)$/);
          if (dm) {
            row.__lead__ = dm[1].trim();
            keys.push("__lead__");
            var dk = dm[2].trim();
            row[dk] = dm[3].trim();
            keys.push(dk);
            continue;
          }
        }
        var kv = seg.match(/^([^:]{1,40}):\s+(.+)$/);
        if (kv) {
          var k = kv[1].trim();
          row[k] = kv[2].trim();
          if (keys.indexOf(k) < 0) keys.push(k);
        } else if (i === 0) {
          row.__lead__ = seg;
          keys.push("__lead__");
        } else {
          var fk = "__col" + i + "__";
          row[fk] = seg;
          keys.push(fk);
        }
      }
      var namedCnt = 0;
      for (var j = 0; j < keys.length; j++) if (keys[j].indexOf("__") !== 0) namedCnt++;
      if (namedCnt < 1 || keys.length < 2) return null;
      return { row: row, keys: keys };
    };

    var buildTableNode = function (headers, rows, onCite) {
      var wrap = el("div", { cls: "u-twrap" });
      if (rows.length >= 4) {
        wrap.appendChild(el("div", { cls: "u-tbar", text: "\uD83D\uDCCA " + rows.length + " " + tr("tblRows") }));
      }
      var scroller = el("div", { cls: "u-tsc" });
      var thead = el("thead");
      var htr = el("tr");
      for (var h = 0; h < headers.length; h++) {
        htr.appendChild(el("th", { scope: "col", text: headers[h] }));
      }
      thead.appendChild(htr);
      var tbody = el("tbody");
      for (var r = 0; r < rows.length; r++) {
        var trEl = el("tr");
        for (var c = 0; c < headers.length; c++) {
          var val = rows[r][c] || "—";
          var isNw = NOWRAP_CELL.test(val) && /\d/.test(val);
          var td = el("td", isNw ? { cls: "u-nw" } : null);
          rInline(val, td, onCite);
          trEl.appendChild(td);
        }
        tbody.appendChild(trEl);
      }
      scroller.appendChild(el("table", { cls: "u-tbl" }, thead, tbody));
      wrap.appendChild(scroller);
      return wrap;
    };

    var parseMdTableLine = function (ln) {
      var s = String(ln || "").trim();
      if (s.indexOf("|") < 0) return null;
      if (s.charAt(0) === "|") s = s.slice(1);
      if (s.charAt(s.length - 1) === "|") s = s.slice(0, -1);
      var cells = s.split("|").map(function (c) { return c.trim(); });
      return cells.length >= 2 ? cells : null;
    };

    var isMdSepLine = function (ln) {
      var cells = parseMdTableLine(ln);
      if (!cells) return false;
      for (var i = 0; i < cells.length; i++) {
        if (!/^:?-{2,}:?$/.test(cells[i])) return false;
      }
      return true;
    };

    var rMd = function (txt, onCite) {
      var frag = D.createDocumentFragment(), lns = String(txt || "").replace(/\r\n?/g, "\n").split("\n"), pLns = [], listItems = [], lTag = "";
      var fp = function () {
        if (!pLns.length) return;
        var p = el("p", { cls: "u-p" });
        for (var i = 0; i < pLns.length; i++) { if (i) p.appendChild(D.createElement("br")); rInline(pLns[i], p, onCite); }
        frag.appendChild(p); pLns = [];
      };
      var fl = function () {
        if (!listItems.length) return;
        // Auto-convert structured pipe-separated key:value bullet rows into a clean responsive table
        if (listItems.length >= 2) {
          var parsed = [], keyOrder = [], keyFreq = {};
          var allStructured = true;
          for (var k = 0; k < listItems.length; k++) {
            var pr = parseKvBullet(listItems[k]);
            if (!pr) { allStructured = false; break; }
            parsed.push(pr);
            for (var m = 0; m < pr.keys.length; m++) {
              var kk = pr.keys[m];
              if (keyOrder.indexOf(kk) < 0) keyOrder.push(kk);
              keyFreq[kk] = (keyFreq[kk] || 0) + 1;
            }
          }
          var sharedNamed = 0;
          for (var ko = 0; ko < keyOrder.length; ko++) {
            if (keyOrder[ko].indexOf("__") !== 0 && keyFreq[keyOrder[ko]] >= 2) sharedNamed++;
          }
          if (allStructured && keyOrder.length >= 2 && sharedNamed >= 1) {
            var leadIsCourse = false;
            if (keyOrder.indexOf("__lead__") >= 0) {
              var cHits = 0;
              for (var ci = 0; ci < parsed.length; ci++) {
                if (/\([A-Za-z]{2,6}\d{2,4}\)/.test(parsed[ci].row.__lead__ || "")) cHits++;
              }
              leadIsCourse = cHits * 2 >= parsed.length;
            }
            var headers = keyOrder.map(function (colKey) {
              if (colKey === "__lead__") return leadIsCourse ? tr("tblCourse") : tr("tblItem");
              if (colKey.indexOf("__col") === 0) return "—";
              return colKey;
            });
            var matrix = parsed.map(function (pr) {
              return keyOrder.map(function (colKey) { return pr.row[colKey] || "—"; });
            });
            frag.appendChild(buildTableNode(headers, matrix, onCite));
            listItems = []; lTag = "";
            return;
          }
        }
        var listEl = el(lTag || "ul", { cls: "u-ul" });
        for (var j = 0; j < listItems.length; j++) {
          var li = el("li"); rInline(listItems[j], li, onCite); listEl.appendChild(li);
        }
        frag.appendChild(listEl);
        listItems = []; lTag = "";
      };

      for (var i = 0; i < lns.length; i++) {
        var ln = lns[i];
        // Standard Markdown pipe table: header row + separator row + 1+ body rows
        if (i + 1 < lns.length && isMdSepLine(lns[i + 1])) {
          var mdHdr = parseMdTableLine(ln);
          if (mdHdr) {
            fp(); fl();
            var mdRows = [];
            i += 2;
            while (i < lns.length && lns[i].trim() && lns[i].indexOf("|") >= 0) {
              var rc = parseMdTableLine(lns[i]);
              if (!rc) break;
              while (rc.length < mdHdr.length) rc.push("—");
              mdRows.push(rc.slice(0, mdHdr.length));
              i++;
            }
            i--;
            if (mdRows.length) {
              frag.appendChild(buildTableNode(mdHdr, mdRows, onCite));
              continue;
            }
          }
        }
        var u = ln.match(/^\s*[-*\u2022]\s+(.*)$/), o = ln.match(/^\s*\d+[.)]\s+(.*)$/);
        if (u || o) {
          fp(); var tg = u ? "ul" : "ol";
          if (lTag && lTag !== tg) fl();
          lTag = tg;
          listItems.push((u || o)[1]);
        } else if (!ln.trim()) { fp(); fl(); }
        else { fl(); pLns.push(ln); }
      }
      fp(); fl(); return frag;
    };

    var api = function (path, opts) {
      if (!cfg.apiBase || !cfg.apiKey) { dbg("Missing data-api-base or data-api-key."); return Promise.reject({ kind: "auth" }); }
      var ctrl = typeof AbortController === "function" ? new AbortController() : null;
      var tid = ctrl ? W.setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, TMO) : null;
      var hdr = { "X-API-Key": cfg.apiKey, Accept: "application/json" };
      if (opts && opts.body) hdr["Content-Type"] = "application/json";
      var req = { method: (opts && opts.method) || "GET", headers: hdr, credentials: "omit", mode: "cors" };
      if (opts && opts.body) req.body = JSON.stringify(opts.body);
      if (ctrl) req.signal = ctrl.signal;
      return W.fetch(cfg.apiBase + "/api/v1/chat" + path, req).then(function (r) {
        if (tid) W.clearTimeout(tid);
        if (r.ok) return r.json().catch(function () { return {}; });
        if (r.status === 401 || r.status === 403) { dbg("HTTP " + r.status + " (check key, scopes, origins)."); return Promise.reject({ kind: "auth" }); }
        if (r.status === 429) { var s = parseInt((r.headers && r.headers.get("Retry-After")) || "30", 10); return Promise.reject({ kind: "rl", retryAfter: isNaN(s) || s < 1 ? 30 : s }); }
        if (r.status >= 500) return Promise.reject({ kind: "srv" });
        return Promise.reject({ kind: "cli" });
      }, function (e) {
        if (tid) W.clearTimeout(tid);
        return Promise.reject({ kind: e && e.name === "AbortError" ? "tmo" : "net" });
      });
    };

    var CSS = ":host{all:initial;font-family:'Segoe UI',Tahoma,Arial,system-ui,sans-serif;font-size:14px;color:#111827;--p:" + cfg.primaryColor + ";--b:#d7e0ec;--m:#4b5563}" +
      "*,*::before,*::after{box-sizing:border-box}" +
      ".u-r{position:fixed;bottom:20px;z-index:2147483000;font-family:inherit;line-height:1.5;color:#111827}" +
      ".u-r.pe{inset-inline-end:20px}.u-r.ps{inset-inline-start:20px}" +
      ".u-r.mp{position:relative;inset:auto;width:100%;height:100%;min-height:460px;display:flex;flex-direction:column}" +
      ".u-l{width:58px;height:58px;border-radius:50%;border:0;background:var(--p);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 28px rgba(15,23,42,.24);transition:transform .16s}" +
      ".u-l:hover{transform:translateY(-2px)}" +
      "button:focus-visible,textarea:focus-visible,a:focus-visible{outline:2px solid #0b6bcb;outline-offset:2px}" +
      ".u-pn{width:380px;height:560px;max-width:calc(100vw - 24px);max-height:calc(100vh - 92px);background:#fff;border:1px solid var(--b);border-radius:14px;box-shadow:0 12px 32px rgba(15,23,42,.22);display:flex;flex-direction:column;overflow:hidden;margin-bottom:12px}" +
      ".u-r.mp .u-pn{width:100%;height:100%;max-width:100%;max-height:100%;margin:0;border-radius:10px;box-shadow:0 2px 10px rgba(15,23,42,.08)}" +
      "[hidden]{display:none!important}" +
      ".u-pn[hidden]{display:none}" +
      ".u-hd{background:var(--p);color:#fff;padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-shrink:0}" +
      ".u-tw{display:flex;align-items:center;gap:8px;min-width:0}.u-tt{font-size:15px;font-weight:700;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".u-ha{display:flex;align-items:center;gap:4px;flex-shrink:0}" +
      ".u-hb{background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.28);border-radius:8px;padding:4px 8px;font:600 12px inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;min-height:30px;min-width:30px}" +
      ".u-hb:hover{background:rgba(255,255,255,.28)}" +
      ".u-dc{background:#eef4fb;color:#1e3a5f;border-bottom:1px solid var(--b);padding:6px 12px;font-size:11.5px;flex-shrink:0}" +
      ".u-ms{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;background:#f4f7fb}" +
      ".u-m{display:flex;flex-direction:column;max-width:92%;min-width:0}.u-m.u{align-self:flex-end}.u-m.b{align-self:flex-start;width:94%;max-width:94%;min-width:0}" +
      ".u-bb{padding:10px 12px;border-radius:12px;overflow-wrap:anywhere;font-size:13.5px;min-width:0}" +
      ".u-m.u .u-bb{background:var(--p);color:#fff;border-end-end-radius:4px}" +
      ".u-m.b .u-bb{background:#fff;color:#111827;border:1px solid var(--b);border-end-start-radius:4px}" +
      ".u-m.e .u-bb{background:#fef2f2;color:#7f1d1d;border:1px solid #fecaca}" +
      ".u-p{margin:0 0 6px}.u-p:last-child{margin-bottom:0}.u-ul{margin:4px 0 6px;padding-inline-start:20px}.u-a{color:#0b57d0;text-decoration:underline}" +
      ".u-twrap{margin:8px 0;max-width:100%;border:1px solid var(--b);border-radius:10px;overflow:hidden;background:#fff;overflow-wrap:normal;word-break:normal}" +
      ".u-tbar{padding:6px 10px;background:#eef4fb;color:#1e3a5f;font-size:11.5px;font-weight:700;border-bottom:1px solid var(--b)}" +
      ".u-tsc{width:100%;max-width:100%;overflow-x:auto;overflow-y:auto;max-height:360px;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#94a3b8 #f1f5f9}" +
      ".u-tsc::-webkit-scrollbar{height:8px;width:8px}.u-tsc::-webkit-scrollbar-track{background:#f1f5f9}.u-tsc::-webkit-scrollbar-thumb{background:#94a3b8;border-radius:999px}" +
      ".u-tbl{width:max-content;min-width:100%;border-collapse:collapse;font-size:13px;line-height:1.5;text-align:start;overflow-wrap:normal;word-break:normal}" +
      ".u-tbl thead th{position:sticky;top:0;z-index:2;background:#133b6e;color:#fff;font-weight:700;padding:8px 12px;white-space:nowrap;border-bottom:1px solid #0e2c54;text-align:start}" +
      ".u-tbl tbody td{padding:8px 12px;border-bottom:1px solid #e6edf5;vertical-align:top;color:#111827;min-width:130px;max-width:250px;white-space:normal;overflow-wrap:break-word;word-break:normal}" +
      ".u-tbl tbody td:first-child{min-width:200px;max-width:270px;font-weight:600}" +
      ".u-tbl tbody tr:nth-child(even){background:#f8fafc}" +
      ".u-tbl tbody tr:hover{background:#eef4fb}" +
      ".u-tbl td.u-nw{min-width:auto;max-width:none;white-space:nowrap;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}" +
      ".u-wrow{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.u-wtxt{flex:1 1 200px;min-width:0}" +
      ".u-tbtn{display:inline-flex;align-items:center;gap:6px;background:#eaf2fd;color:var(--p);border:1px solid #b6ccea;border-radius:999px;padding:6px 13px;font:700 12.5px inherit;cursor:pointer;text-decoration:none;white-space:nowrap;transition:background-color .15s,color .15s,border-color .15s}" +
      ".u-tbtn:hover{background:var(--p);color:#fff;border-color:var(--p)}" +
      ".u-nt{margin-bottom:6px;padding:5px 8px;border-radius:6px;background:#fff7ed;color:#9a3412;border:1px solid #fed7aa;font-size:12px}" +
      ".u-unap{margin-top:8px;padding:6px 9px;border-radius:6px;background:#fef2f2;color:#dc2626;border:1px solid #fecaca;font-size:12.5px;font-weight:700}" +
      ".u-apbd{display:inline-block;margin-bottom:6px;padding:2px 8px;border-radius:999px;background:#ecfdf5;color:#15803d;border:1px solid #bbf7d0;font-size:11.5px;font-weight:600}" +
      ".u-cref{background:#e0ecff;color:#0f3a75;border:0;border-radius:4px;padding:0 4px;margin:0 2px;font:700 11.5px inherit;cursor:pointer}" +
      ".u-cs{margin-top:8px;padding-top:8px;border-top:1px solid #e5ebf3}.u-cl{font-size:11.5px;font-weight:700;color:var(--m);margin-bottom:5px}" +
      ".u-cc{display:flex;flex-wrap:wrap;gap:5px}" +
      ".u-cp{background:#f1f5fb;color:#143662;border:1px solid #cbd8ea;border-radius:999px;padding:3px 9px;font:11.5px inherit;cursor:pointer;text-align:start}" +
      ".u-cp[aria-expanded=true]{background:var(--p);color:#fff;border-color:var(--p)}" +
      ".u-cd{margin-top:6px;padding:8px 10px;background:#f8fafc;border:1px solid var(--b);border-radius:8px;font-size:12px;color:#1f2937}" +
      ".u-cm{font-weight:600;color:#0f294a;margin-bottom:3px}.u-sn{color:#374151;font-style:italic;white-space:pre-wrap;margin-top:4px}" +
      ".u-rf{margin-top:8px;padding:9px 10px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;font-size:12.5px}" +
      ".u-rft{font-weight:700;color:#1e3a8a;margin-bottom:2px}.u-rfn{font-weight:600;color:#111827}" +
      ".u-fb{margin-top:8px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:var(--m)}" +
      ".u-fbb{background:#fff;color:#374151;border:1px solid var(--b);border-radius:6px;padding:2px 8px;font:12px inherit;cursor:pointer}" +
      ".u-fbb.up{background:#dcfce7;color:#166534;border-color:#86efac}.u-fbb.dn{background:#fee2e2;color:#991b1b;border-color:#fca5a5}" +
      ".u-ff{margin-top:6px;padding:8px;background:#f8fafc;border:1px solid var(--b);border-radius:8px;display:flex;flex-direction:column;gap:6px}" +
      ".u-rs{display:flex;flex-wrap:wrap;gap:4px}.u-rc{background:#fff;color:#1f2937;border:1px solid #cbd5e1;border-radius:999px;padding:3px 9px;font:11.5px inherit;cursor:pointer}" +
      ".u-rc.s{background:var(--p);color:#fff;border-color:var(--p)}" +
      ".u-fta{width:100%;min-height:44px;padding:6px 8px;border:1px solid var(--b);border-radius:6px;font:12.5px/1.4 inherit;resize:vertical}" +
      ".u-fa{display:flex;gap:6px;justify-content:flex-end}" +
      ".u-bs{background:var(--p);color:#fff;border:0;border-radius:6px;padding:5px 10px;font:600 12px inherit;cursor:pointer}.u-bs.x{background:#e5e7eb;color:#1f2937}" +
      ".u-sg{display:flex;flex-direction:column;gap:6px;background:#f8fafc;border-top:1px solid var(--b);padding:8px 12px;flex-shrink:0;overflow:hidden}.u-sg.cl{padding:6px 12px}.u-sgh{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0}.u-sga{display:inline-flex;align-items:center;gap:6px}.u-sgt{font-size:12px;font-weight:600;color:var(--m)}.u-sgr{display:inline-flex;align-items:center;gap:4px;background:#fff;color:#143662;border:1px solid #bfd0e6;border-radius:999px;padding:3px 9px;font:600 11.5px inherit;cursor:pointer;transition:background-color .14s,border-color .14s}.u-sgr:hover:not(:disabled){background:#e8f0fb;border-color:var(--p)}.u-sgr:disabled{opacity:.6;cursor:wait}.u-sgr.sp svg{animation:uSp .7s linear infinite}@keyframes uSp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}.u-sgl{display:flex;flex-wrap:wrap;gap:5px;max-height:96px;overflow-y:auto;-webkit-overflow-scrolling:touch}.u-r:not(.mp) .u-sgl{max-height:76px}" +
      ".u-ch{background:#fff;color:#0f294a;border:1px solid #bfd0e6;border-radius:999px;padding:4px 10px;font:12px inherit;cursor:pointer;text-align:start}" +
      ".u-ch:hover:not(:disabled){background:#e8f0fb;border-color:var(--p)}.u-ch:disabled{opacity:.55;cursor:not-allowed}" +
      ".u-tp{display:inline-flex;align-items:center;gap:6px;color:var(--m);font-size:12.5px}.u-ds{display:inline-flex;gap:3px}" +
      ".u-dt{width:6px;height:6px;border-radius:50%;background:var(--p);animation:uB 1.1s infinite ease-in-out}.u-dt:nth-child(2){animation-delay:.18s}.u-dt:nth-child(3){animation-delay:.36s}" +
      "@keyframes uB{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}" +
      ".u-rt{margin-top:6px;background:#991b1b;color:#fff;border:0;border-radius:6px;padding:4px 10px;font:600 12px inherit;cursor:pointer}" +
      ".u-ft{border-top:1px solid var(--b);background:#fff;padding:10px 12px;display:flex;flex-direction:column;gap:5px;flex-shrink:0}" +
      ".u-fm{display:flex;align-items:flex-end;gap:8px}" +
      ".u-ta{flex:1;min-height:40px;max-height:110px;padding:8px 10px;border:1px solid #c5d1e0;border-radius:10px;font:13.5px/1.4 inherit;color:#111827;background:#fff;resize:none;overflow-y:auto}" +
      ".u-ta:disabled{background:#f3f4f6;color:#6b7280}" +
      ".u-sd{background:var(--p);color:#fff;border:0;border-radius:10px;padding:9px 14px;font:700 13px inherit;cursor:pointer;min-height:40px;flex-shrink:0}.u-sd:disabled{opacity:.5;cursor:not-allowed}" +
      ".u-mr{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--m)}.u-ov{color:#b91c1c;font-weight:700}.u-ie{color:#b91c1c}" +
      "@media (max-width:600px){.u-r.mp .u-pn{border-radius:0;border:0;box-shadow:none}.u-hd{padding:10px 12px}.u-tt{font-size:14px}.u-dc{padding:5px 10px;font-size:11px}.u-ms{padding:10px 10px}.u-m.b{width:98%;max-width:98%}.u-bb{font-size:14px}.u-sg{padding:7px 10px}.u-sgl{max-height:112px}.u-ft{padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px))}.u-ta{font-size:16px;min-height:42px;padding:8px 10px}.u-sd{min-height:42px;padding:9px 14px}}" +
      "@media (max-width:480px){.u-r:not(.mp).op{inset:0!important;bottom:0!important}.u-r:not(.mp) .u-pn{width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;border-radius:0;border:0;margin:0}.u-r:not(.mp).op .u-l{display:none}}" +
      "@media (prefers-reduced-motion:reduce){.u-l{transition:none}.u-dt{animation:none;opacity:.7}.u-sgr.sp svg{animation:none}}";

    var host, shadow, root, lBtn, panel, ttlEl, lngBtn, newBtn, clsBtn, dscEl, msgs, sWrap, ta, sBtn, cntEl, iErr, typEl, typTxt;
    var scrollB = function () { try { if (msgs) msgs.scrollTop = msgs.scrollHeight; } catch (_) {} };
    var updCnt = function () {
      if (!ta || !cntEl) return;
      cntEl.textContent = ta.value.length + " / " + st.maxLen;
      cntEl.className = ta.value.length > st.maxLen ? "u-ov" : "";
    };
    var grow = function () { if (ta) { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 110) + "px"; } };

    var renderSugg = function () {
      if (!sWrap) return;
      clr(sWrap);
      if (!st.sugg.length) { sWrap.hidden = true; return; }
      sWrap.hidden = false;
      sWrap.className = "u-sg" + (st.suggCollapsed ? " cl" : "");
      var refIco = ico(["M21 12a9 9 0 1 1-2.64-6.36", "M21 3v6h-6"], 13);
      var refBtn = el("button", {
        type: "button",
        cls: "u-sgr" + (st.suggBusy ? " sp" : ""),
        disabled: st.suggBusy,
        title: tr("suggRefreshLbl"),
        "aria-label": tr("suggRefreshLbl"),
        onClick: function () { st.suggCollapsed = false; trk("widget-refresh-suggestions"); fetchSugg(true); }
      }, refIco, el("span", { text: tr("suggRefresh") }));
      var togBtn = el("button", {
        type: "button",
        cls: "u-sgr",
        "aria-expanded": String(!st.suggCollapsed),
        text: st.suggCollapsed ? ("\u25BE " + tr("suggShow")) : ("\u25B4 " + tr("suggHide")),
        onClick: function () { st.suggCollapsed = !st.suggCollapsed; renderSugg(); }
      });
      var head = el("div", { cls: "u-sgh" }, el("div", { cls: "u-sgt", text: tr("suggTtl") }), el("div", { cls: "u-sga" }, refBtn, togBtn));
      sWrap.appendChild(head);
      if (st.suggCollapsed) return;
      var list = el("div", { cls: "u-sgl" });
      st.sugg.forEach(function (q) {
        list.appendChild(el("button", { type: "button", cls: "u-ch", disabled: st.busy, text: q, onClick: function () { trk("widget-suggestion"); askQ(q, false); } }));
      });
      sWrap.appendChild(list);
    };

    var renderWelcome = function () {
      if (!msgs) return;
      clr(msgs);
      var wt = st.lang === "en" ? (st.wEn || tr("welcome")) : (st.wAr || tr("welcome"));
      var bb = el("div", { cls: "u-bb", dir: st.lang === "en" ? "ltr" : "rtl" });
      var tUrl = cfg.topicsUrl || (cfg.mode === "page" ? "./topics.html" : "");
      if (tUrl) {
        var txtBox = el("div", { cls: "u-wtxt" });
        txtBox.appendChild(rMd(wt));
        var tBtn = el(
          "a",
          {
            href: tUrl,
            cls: "u-tbtn",
            onClick: function () { trk("widget-open-topics"); }
          },
          ico(["M4 19.5A2.5 2.5 0 0 1 6.5 17H20", "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"], 14),
          el("span", { text: tr("topicsBtn") })
        );
        bb.appendChild(el("div", { cls: "u-wrow" }, txtBox, tBtn));
      } else {
        bb.appendChild(rMd(wt));
      }
      msgs.appendChild(el("div", { cls: "u-m b" }, bb));
      renderSugg();
    };

    var fetchSugg = function (isRefresh) {
      if (isRefresh && st.suggBusy) return Promise.resolve();
      var url = "/suggested-questions?language=" + encodeURIComponent(st.lang);
      if (isRefresh) {
        st.suggBusy = true;
        renderSugg();
        url += "&shuffle=true";
        if (st.shownIds.length) {
          url += "&exclude=" + encodeURIComponent(st.shownIds.slice(-80).join(","));
        }
      } else {
        st.shownIds = [];
      }
      return api(url).then(function (d) {
        st.suggBusy = false;
        var raw = (d && d.items) || [];
        var texts = [];
        var batchIds = [];
        for (var i = 0; i < raw.length; i++) {
          if (raw[i] && raw[i].question_text) texts.push(String(raw[i].question_text));
          if (raw[i] && typeof raw[i].id === "number" && raw[i].id > 0) batchIds.push(raw[i].id);
        }
        if (texts.length) {
          st.sugg = texts;
          if (isRefresh) {
            var allSeen = batchIds.length > 0 && batchIds.every(function (id) { return st.shownIds.indexOf(id) >= 0; });
            if (allSeen) {
              st.shownIds = batchIds.slice();
            } else {
              for (var j = 0; j < batchIds.length; j++) {
                if (st.shownIds.indexOf(batchIds[j]) < 0) st.shownIds.push(batchIds[j]);
              }
            }
          } else {
            st.shownIds = batchIds.slice();
          }
        } else if (!isRefresh) {
          st.sugg = [];
        }
        renderSugg();
      }).catch(function () {
        st.suggBusy = false;
        if (!isRefresh) st.sugg = [];
        renderSugg();
      });
    };

    var loadInit = function () {
      if (st.loaded) return;
      st.loaded = true;
      api("/config").then(function (d) {
        if (d && typeof d.max_question_length === "number" && d.max_question_length > 0) st.maxLen = d.max_question_length;
        if (d && d.welcome_text_ar) st.wAr = String(d.welcome_text_ar);
        if (d && d.welcome_text_en) st.wEn = String(d.welcome_text_en);
        updCnt();
        if (!st.hasMsg) renderWelcome();
      }).catch(function () {});
      fetchSugg();
    };

    var syncLang = function () {
      if (!root) return;
      var dr = st.lang === "en" ? "ltr" : "rtl";
      root.setAttribute("dir", dr); root.setAttribute("lang", st.lang);
      ttlEl.textContent = st.lang === "en" ? cfg.titleEn : cfg.titleAr;
      lngBtn.textContent = tr("langBtn"); lngBtn.setAttribute("title", tr("langLbl"));
      newBtn.setAttribute("title", tr("newChat")); newBtn.setAttribute("aria-label", tr("newChat"));
      if (clsBtn) { clsBtn.setAttribute("title", tr("closeLbl")); clsBtn.setAttribute("aria-label", tr("closeLbl")); }
      if (lBtn) lBtn.setAttribute("aria-label", tr("openLbl"));
      dscEl.textContent = tr("disc");
      ta.setAttribute("placeholder", (W.innerWidth || 1024) <= 600 ? tr("phMob") : tr("ph")); ta.setAttribute("dir", dr);
      sBtn.textContent = tr("send"); updCnt();
      if (!st.hasMsg) renderWelcome();
      else renderSugg();
      if (st.loaded) fetchSugg(false);
    };

    var mkCites = function (cites, ref) {
      var wrap = el("div", { cls: "u-cs" }, el("div", { cls: "u-cl", text: tr("srcs") }));
      var row = el("div", { cls: "u-cc" }), det = el("div", { cls: "u-cd", hidden: true }), act = null, map = {}, citeSent = false;
      var toggle = function (idx) {
        var f = null;
        for (var i = 0; i < cites.length; i++) if (cites[i].index === idx) { f = cites[i]; break; }
        if (!f) return;
        if (act === idx) { act = null; det.hidden = true; }
        else {
          act = idx; clr(det);
          det.appendChild(el("div", { cls: "u-cm", text: "[" + f.index + "] " + (f.label || "") }));
          var ps = [];
          if (f.document) ps.push(tr("doc") + ": " + f.document);
          if (f.version) ps.push(tr("ver") + ": " + f.version);
          if (f.article) ps.push(tr("art") + " " + f.article);
          if (f.page) ps.push(tr("pg") + " " + f.page);
          if (f.section) ps.push(tr("sec") + ": " + f.section);
          if (f.sheet) ps.push(tr("sh") + ": " + f.sheet);
          if (ps.length) det.appendChild(el("div", { text: ps.join(" · ") }));
          if (f.snippet) det.appendChild(el("div", { cls: "u-sn", text: f.snippet }));
          det.hidden = false; trk("widget-citation-open");
          if (!citeSent && ref) { citeSent = true; sendSig("CITATION_OPEN", ref, null); }
        }
        for (var k in map) if (Object.prototype.hasOwnProperty.call(map, k)) map[k].setAttribute("aria-expanded", String(Number(k) === act));
        scrollB();
      };
      cites.forEach(function (c) {
        var lb = String(c.label || c.document || ""); if (lb.length > 44) lb = lb.slice(0, 42) + "...";
        var b = el("button", { type: "button", cls: "u-cp", "aria-expanded": "false", text: "[" + c.index + "] " + lb, onClick: function () { toggle(c.index); } });
        map[c.index] = b; row.appendChild(b);
      });
      wrap.appendChild(row); wrap.appendChild(det);
      return { node: wrap, toggle: toggle };
    };

    var mkRef = function (r, ref) {
      var c = el("div", { cls: "u-rf" }, el("div", { cls: "u-rft", text: tr("refTtl") }));
      if (r.name) c.appendChild(el("div", { cls: "u-rfn", text: r.name }));
      if (r.contact) c.appendChild(el("div", { text: r.contact }));
      var h = safeUrl(r.url, true);
      if (h) c.appendChild(el("div", null, el("a", {
        href: h, target: "_blank", rel: "noopener noreferrer", cls: "u-a", text: tr("visit"),
        onClick: function () { trk("widget-referral-click"); if (ref) sendSig("REFERRAL_CLICK", ref, null); }
      })));
      return c;
    };

    var mkFb = function (ref, questionText, answerText, cites, al, onCopied, onSavedImg) {
      var box = el("div"), stS = el("span"), fm = el("div", { cls: "u-ff", hidden: true }), rsn = null;
      var uB = el("button", { type: "button", cls: "u-fbb", "aria-label": tr("up"), text: "\uD83D\uDC4D" });
      var dB = el("button", { type: "button", cls: "u-fbb", "aria-label": tr("dn"), text: "\uD83D\uDC4E" });
      var cB = answerText ? el("button", {
        type: "button", cls: "u-fbb", "aria-label": tr("copy"), text: "\uD83D\uDCCB " + tr("copy"),
        onClick: function () {
          copyPlain(answerText).then(function (ok) {
            if (!ok) return;
            cB.textContent = tr("copied");
            if (onCopied) onCopied();
            W.setTimeout(function () { cB.textContent = "\uD83D\uDCCB " + tr("copy"); }, 1800);
          });
        }
      }) : null;
      var imgB = answerText ? el("button", {
        type: "button", cls: "u-fbb", "aria-label": tr("saveImg"), text: "\uD83D\uDCF8 " + tr("saveImg"),
        onClick: function () {
          imgB.disabled = true;
          saveAnswerAsImage(questionText, answerText, cites, al).then(function (ok) {
            imgB.disabled = false;
            if (!ok) return;
            imgB.textContent = tr("savedImg");
            if (onSavedImg) onSavedImg();
            W.setTimeout(function () { imgB.textContent = "\uD83D\uDCF8 " + tr("saveImg"); }, 1800);
          });
        }
      }) : null;
      var sendFb = function (rat, rc, cm) {
        uB.disabled = dB.disabled = true;
        api("/feedback", {
          method: "POST",
          body: { conversation_id: ref.conversation_id, seq_no: ref.seq_no, rating: rat, reason_code: rc || null, comment: cm ? String(cm).trim().slice(0, 1000) : null }
        }).then(function () {
          uB.disabled = dB.disabled = false;
          uB.className = "u-fbb" + (rat === "UP" ? " up" : "");
          dB.className = "u-fbb" + (rat === "DOWN" ? " dn" : "");
          fm.hidden = true; stS.textContent = tr("fbOk");
          trk(rat === "UP" ? "widget-feedback-up" : "widget-feedback-down");
        }).catch(function () { uB.disabled = dB.disabled = false; stS.textContent = tr("eFb"); });
      };
      uB.addEventListener("click", function () { sendFb("UP", null, null); });
      dB.addEventListener("click", function () { fm.hidden = !fm.hidden; if (!fm.hidden) scrollB(); });
      var rRow = el("div", { cls: "u-rs" }), rbs = [];
      tr("reasons").forEach(function (pair) {
        var b = el("button", {
          type: "button", cls: "u-rc", text: pair[1],
          onClick: function () { rsn = rsn === pair[0] ? null : pair[0]; rbs.forEach(function (x) { x.b.className = "u-rc" + (x.c === rsn ? " s" : ""); }); }
        });
        rbs.push({ c: pair[0], b: b }); rRow.appendChild(b);
      });
      var cta = el("textarea", { cls: "u-fta", maxlength: "1000", placeholder: tr("fbPh") });
      fm.appendChild(el("div", { text: tr("fbAsk") }));
      fm.appendChild(rRow); fm.appendChild(cta);
      fm.appendChild(el("div", { cls: "u-fa" },
        el("button", { type: "button", cls: "u-bs x", text: tr("fbNo"), onClick: function () { fm.hidden = true; } }),
        el("button", { type: "button", cls: "u-bs", text: tr("fbSend"), onClick: function () { sendFb("DOWN", rsn, cta.value); } })
      ));
      box.appendChild(el("div", { cls: "u-fb" }, el("span", { text: tr("helpful") }), uB, dB, cB, imgB, stS));
      box.appendChild(fm);
      return box;
    };

    var setBusy = function (b) {
      st.busy = b; ta.disabled = b; sBtn.disabled = b;
      if (sWrap) {
        var chs = sWrap.querySelectorAll(".u-ch");
        for (var i = 0; i < chs.length; i++) chs[i].disabled = b;
      }
      if (st.srcTimer) { W.clearTimeout(st.srcTimer); st.srcTimer = null; }
      if (b) {
        if (!typEl) {
          typTxt = el("span", { text: tr("typingFast") });
          typEl = el("div", { cls: "u-m b" }, el("div", { cls: "u-bb" }, el("div", { cls: "u-tp" },
            el("span", { cls: "u-ds" }, el("span", { cls: "u-dt" }), el("span", { cls: "u-dt" }), el("span", { cls: "u-dt" })),
            typTxt)));
        }
        typTxt.textContent = tr("typingFast");
        msgs.appendChild(typEl); scrollB();
        st.srcTimer = W.setTimeout(function () {
          st.srcTimer = null;
          if (st.busy && typTxt) { typTxt.textContent = tr("typing"); scrollB(); }
        }, 350);
      } else if (typEl && typEl.parentNode) typEl.parentNode.removeChild(typEl);
    };

    var addErr = function (msg, rq) {
      var bb = el("div", { cls: "u-bb", dir: st.lang === "en" ? "ltr" : "rtl" }, el("div", { text: msg }));
      if (rq) bb.appendChild(el("button", { type: "button", cls: "u-rt", text: tr("retry"), onClick: function () { if (st.lastRef) sendSig("RETRY_CLICK", st.lastRef, null); trk("widget-retry"); askQ(rq, true); } }));
      msgs.appendChild(el("div", { cls: "u-m b e" }, bb)); scrollB();
    };

    var isTouchLike = function () {
      try {
        return (W.matchMedia && W.matchMedia("(pointer: coarse)").matches) || (W.innerWidth || 1024) <= 768;
      } catch (_) {
        return (W.innerWidth || 1024) <= 768;
      }
    };

    var askQ = function (raw, retry, fromInput) {
      if (st.busy || st.destroyed) return;
      var q = String(raw || "").trim(); iErr.textContent = "";
      if (q.length < 2) { iErr.textContent = tr("eShort"); return; }
      if (q.length > st.maxLen) { iErr.textContent = tr("eLong").replace("{max}", String(st.maxLen)); return; }
      if (!fromInput || isTouchLike()) {
        try { if (ta) ta.blur(); } catch (_) {}
      }
      flushDwell();
      if (!retry) {
        st.hasMsg = true;
        if ((W.innerWidth || 1024) <= 600 && !st.suggCollapsed) {
          st.suggCollapsed = true;
          renderSugg();
        }
        msgs.appendChild(el("div", { cls: "u-m u" }, el("div", { cls: "u-bb", dir: dirOf(q, st.lang), text: q })));
        scrollB();
      }
      ta.value = ""; grow(); updCnt(); trk("widget-send"); st.qCount = (st.qCount || 0) + 1; st.askStartedAt = Date.now(); setBusy(true); sendPresence("WAITING_ANSWER");
      var body = { question: q, language: st.lang };
      if (st.cid) body.conversation_id = st.cid;
      api("/ask", { method: "POST", body: body }).then(function (d) {
        st.askStartedAt = 0; setBusy(false); sendPresence(D.visibilityState === "hidden" ? "IDLE" : "ACTIVE");
        if (d && d.conversation_id) { st.cid = String(d.conversation_id); }
        var msgRef = (d && d.message_ref && d.message_ref.conversation_id && d.message_ref.seq_no) ? d.message_ref : null;
        if (msgRef) { st.lastRef = msgRef; st.lastReplyAt = Date.now(); st.dwellSentFor = ""; st.capSentFor = ""; }
        var al = d && d.language === "en" ? "en" : "ar", bb = el("div", { cls: "u-bb", dir: dirOf(d && d.answer, al) });
        var ansTxt = (d && d.answer) || "";
        var copySent = false;
        var markCopied = function () {
          if (copySent) return;
          copySent = true;
          trk("widget-copy-answer");
          if (msgRef) sendSig("COPY_ANSWER", msgRef, null);
        };
        var imgSent = false;
        var markSavedImg = function () {
          if (imgSent) return;
          imgSent = true;
          trk("widget-save-image");
          if (msgRef) sendSig("SAVE_IMAGE", msgRef, null);
        };
        bb.addEventListener("copy", markCopied);
        if (d && d.status === "ANSWERED" && d.answer_origin === "QA_BANK" && d.is_approved_qa) {
          bb.appendChild(el("div", { cls: "u-apbd", text: (TXT[al] && TXT[al].approvedBadge) || tr("approvedBadge") }));
        }
        if (d && d.notice) bb.appendChild(el("div", { cls: "u-nt", text: d.notice }));
        var rawCites = (d && Array.isArray(d.citations)) ? d.citations : [];
        var ci = rawCites.length ? mkCites(rawCites, msgRef) : null;
        bb.appendChild(rMd(ansTxt, ci ? ci.toggle : null));
        if (d && d.status === "ANSWERED" && d.answer_origin === "INDEXED_SOURCES" && !d.is_approved_qa) {
          bb.appendChild(el("div", { cls: "u-unap", role: "note", text: (TXT[al] && TXT[al].unapproved) || tr("unapproved") }));
        }
        if (ci) bb.appendChild(ci.node);
        if (d && d.referral) bb.appendChild(mkRef(d.referral, msgRef));
        if (msgRef) bb.appendChild(mkFb(msgRef, q, ansTxt, rawCites, al, markCopied, markSavedImg));
        msgs.appendChild(el("div", { cls: "u-m b" }, bb)); scrollB();
        if (fromInput && !isTouchLike()) {
          try { ta.focus(); } catch (_) {}
        }
      }).catch(function (e) {
        st.askStartedAt = 0; setBusy(false); sendPresence(D.visibilityState === "hidden" ? "IDLE" : "ACTIVE"); var k = e && e.kind;
        if (k === "auth") addErr(tr("eAuth"), null);
        else if (k === "rl") addErr(tr("eRl").replace("{s}", String(e.retryAfter || 30)), q);
        else if (k === "tmo") addErr(tr("eTmo"), q);
        else if (k === "srv") addErr(tr("eSrv"), q);
        else addErr(tr("eNet"), q);
      });
    };

    var openP = function () {
      if (st.destroyed || !panel) return;
      st.open = true; panel.hidden = false; root.classList.add("op");
      if (lBtn) lBtn.setAttribute("aria-expanded", "true");
      loadInit(); trk("widget-open");
      if (!isTouchLike()) {
        W.setTimeout(function () { try { ta.focus(); } catch (_) {} }, 30);
      }
    };
    var closeP = function () {
      if (st.destroyed || !panel || cfg.mode === "page") return;
      st.open = false; panel.hidden = true; root.classList.remove("op");
      if (lBtn) { lBtn.setAttribute("aria-expanded", "false"); try { lBtn.focus(); } catch (_) {} }
      trk("widget-close");
    };

    var onKey = function (e) {
      try {
        if (cfg.mode !== "floating" || !st.open) return;
        if (e.key === "Escape") { e.preventDefault(); closeP(); return; }
        if (e.key === "Tab") {
          var ns = panel.querySelectorAll('button:not([disabled]),textarea:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])'), vis = [];
          for (var i = 0; i < ns.length; i++) if (!ns[i].hidden && ns[i].offsetParent !== null) vis.push(ns[i]);
          if (!vis.length) return;
          var f = vis[0], l = vis[vis.length - 1], a = shadow.activeElement;
          if (e.shiftKey && (a === f || !panel.contains(a))) { e.preventDefault(); l.focus(); }
          else if (!e.shiftKey && a === l) { e.preventDefault(); f.focus(); }
        }
      } catch (_) {}
    };

    var onLeave = function () {
      try {
        if (st.busy && st.askStartedAt > 0) {
          var waited = Date.now() - st.askStartedAt;
          st.askStartedAt = 0;
          sendSig("ABANDONED_WAIT", st.lastRef, waited);
        } else {
          flushDwell();
        }
        sendPresence("LEFT");
      } catch (_) {}
    };
    var onVis = function () {
      if (D.visibilityState === "hidden") {
        if (st.busy && st.askStartedAt > 0) {
          var waited = Date.now() - st.askStartedAt;
          st.askStartedAt = 0;
          sendSig("ABANDONED_WAIT", st.lastRef, waited);
        } else {
          flushDwell();
        }
        sendPresence("IDLE");
      } else {
        sendPresence(st.busy ? "WAITING_ANSWER" : "ACTIVE");
      }
    };
    var onKeyUp = function (e) {
      try {
        if (!e) return;
        var isPrt = e.key === "PrintScreen" || e.keyCode === 44;
        var isMacShot = !!(e.metaKey && e.shiftKey && (e.key === "3" || e.key === "4" || e.key === "5"));
        if (isPrt || isMacShot) markScreenshot();
      } catch (_) {}
    };
    var onBeforePrint = function () {
      try { markScreenshot(); } catch (_) {}
    };

    var mount = function () {
      if (st.booted || st.destroyed) return;
      st.booted = true; ensureTracker();
      var par = (cfg.mode === "page" && cfg.container && D.querySelector(cfg.container)) || D.body;
      if (!par) return;
      host = D.createElement("div"); host.setAttribute("data-uai-widget", "1");
      if (cfg.mode === "page") { host.style.width = "100%"; host.style.height = "100%"; }
      shadow = host.attachShadow({ mode: "open" });
      var appliedSheet = false;
      try {
        if (typeof CSSStyleSheet === "function" && "adoptedStyleSheets" in shadow) {
          var sh = new CSSStyleSheet();
          if (typeof sh.replaceSync === "function") {
            sh.replaceSync(CSS);
            shadow.adoptedStyleSheets = [sh];
            appliedSheet = true;
          }
        }
      } catch (_) {}
      if (!appliedSheet) {
        var stEl = D.createElement("style");
        if (cfg.nonce) stEl.setAttribute("nonce", cfg.nonce);
        stEl.textContent = CSS;
        shadow.appendChild(stEl);
      }

      ttlEl = el("h2", { cls: "u-tt" });
      lngBtn = el("button", { type: "button", cls: "u-hb", onClick: function () { st.lang = st.lang === "ar" ? "en" : "ar"; try { W.localStorage.setItem(LNG_K, st.lang); } catch (_) {} trk("widget-lang-toggle"); syncLang(); } });
      newBtn = el("button", { type: "button", cls: "u-hb", onClick: function () { if (st.busy) return; flushDwell(); if (st.lastRef) sendSig("NEW_CHAT_RESET", st.lastRef, null); st.cid = ""; st.hasMsg = false; st.suggCollapsed = false; st.lastRef = null; st.lastReplyAt = 0; st.dwellSentFor = ""; trk("widget-new-chat"); renderWelcome(); fetchSugg(false); if (!isTouchLike()) { try { ta.focus(); } catch (_) {} } } }, ico(["M12 5v14", "M5 12h14"], 15));
      var ha = [lngBtn, newBtn];
      if (cfg.mode === "floating") { clsBtn = el("button", { type: "button", cls: "u-hb", onClick: closeP }, ico(["M18 6L6 18", "M6 6l12 12"], 16)); ha.push(clsBtn); }
      var hdr = el("div", { cls: "u-hd" }, el("div", { cls: "u-tw" }, ico("M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", 18), ttlEl), el("div", { cls: "u-ha" }, ha));
      dscEl = el("div", { cls: "u-dc" });
      msgs = el("div", { cls: "u-ms", role: "log", "aria-live": "polite", "aria-relevant": "additions" });
      sWrap = el("div", { cls: "u-sg", hidden: true });
      ta = el("textarea", { cls: "u-ta", rows: "1", onInput: function () { grow(); updCnt(); }, onKeydown: function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); askQ(ta.value, false, true); } } });
      sBtn = el("button", { type: "submit", cls: "u-sd" });
      iErr = el("span", { cls: "u-ie" }); cntEl = el("span");
      var ft = el("div", { cls: "u-ft" }, el("form", { cls: "u-fm", onSubmit: function (e) { e.preventDefault(); askQ(ta.value, false, true); } }, ta, sBtn), el("div", { cls: "u-mr" }, iErr, cntEl));
      panel = el("section", { cls: "u-pn", id: "u-pn", role: cfg.mode === "floating" ? "dialog" : "region", "aria-modal": cfg.mode === "floating" ? "true" : "false", "aria-label": cfg.titleAr, hidden: cfg.mode === "floating" }, hdr, dscEl, msgs, sWrap, ft);
      D.addEventListener("keydown", onKey);
      D.addEventListener("visibilitychange", onVis);
      W.addEventListener("pagehide", onLeave);
      W.addEventListener("keyup", onKeyUp);
      W.addEventListener("beforeprint", onBeforePrint);
      root = el("div", { cls: "u-r " + (cfg.mode === "page" ? "mp op" : (cfg.position === "start" ? "ps" : "pe")) }, panel);
      if (cfg.mode === "floating") {
        lBtn = el("button", { type: "button", cls: "u-l", "aria-expanded": "false", "aria-controls": "u-pn", onClick: function () { if (st.open) closeP(); else openP(); } }, ico("M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", 26));
        root.appendChild(lBtn);
      }
      shadow.appendChild(root); par.appendChild(host);
      syncLang(); renderWelcome();
      startPresence();
      if (cfg.mode === "page") loadInit();
      if (st.pendAsk) { var pq = st.pendAsk; st.pendAsk = null; if (cfg.mode === "floating") openP(); askQ(pq, false); }
    };

    W.UAIWidget = {
      open: function () { try { if (!st.booted) mount(); openP(); } catch (_) {} },
      close: function () { try { closeP(); } catch (_) {} },
      ask: function (t) { try { if (st.destroyed) return; var q = String(t || "").trim(); if (!q) return; if (!st.booted) { st.pendAsk = q; mount(); return; } if (cfg.mode === "floating" && !st.open) openP(); askQ(q, false); } catch (_) {} },
      destroy: function () { try { st.destroyed = true; stopPresence(); sendPresence("LEFT"); if (st.srcTimer) { W.clearTimeout(st.srcTimer); st.srcTimer = null; } D.removeEventListener("keydown", onKey); D.removeEventListener("visibilitychange", onVis); W.removeEventListener("pagehide", onLeave); W.removeEventListener("keyup", onKeyUp); W.removeEventListener("beforeprint", onBeforePrint); if (host && host.parentNode) host.parentNode.removeChild(host); host = shadow = root = lBtn = panel = null; } catch (_) {} }
    };

    var boot = function () { (W.requestIdleCallback || function (f) { W.setTimeout(f, 120); })(function () { try { mount(); } catch (_) {} }); };
    if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
  } catch (_) {}
})();
