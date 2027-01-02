/* Assistant Topics Directory Page Script (zero inline scripts, zero innerHTML, CSP safe) */
(function () {
  "use strict";

  var LNG_K = "uai_widget_lang";
  var TXT = {
    ar: {
      title: "ما الذي يجيب عليه المساعد",
      pageTitle: "ما الذي يجيب عليه المساعد — جامعة إقليم سبأ",
      back: "العودة إلى المساعد",
      langBtn: "EN",
      desc: "هذه قائمة بجميع المواضيع واللوائح والأدلة الرسمية المعتمدة في جامعة إقليم سبأ التي يستطيع المساعد الإجابة عنها بدقة وموثوقية. اضغط على أي سؤال نموذجي لطرحه مباشرة على المساعد.",
      statTopics: "موضوعاً معتمداً",
      statQa: "سؤالاً معتمداً للرد الفوري",
      searchPh: "ابحث في المواضيع أو الكليات أو اللوائح...",
      allCats: "الكل",
      qaCount: "سؤال معتمد",
      sectionsLbl: "أبرز المحاور المغطاة:",
      samplesLbl: "اضغط على أي سؤال لتجربته فوراً:",
      loading: "جارٍ تحميل قائمة المواضيع المعتمدة...",
      empty: "لا توجد مواضيع مطابقة لعبارة البحث الحالية.",
      errConfig: "ملف الإعداد غير مكتمل. يرجى العودة إلى صفحة المحادثة.",
      errNet: "⚠️ الخادم المحلي متوقف حالياً — تعذر تحميل قائمة المواضيع. يرجى المحاولة بعد تشغيل الخادم.",
      retry: "إعادة المحاولة"
    },
    en: {
      title: "What Can the Assistant Answer?",
      pageTitle: "Assistant Topics — University of Saba Region",
      back: "Back to Assistant",
      langBtn: "عربي",
      desc: "Browse all official University of Saba Region regulations, guides, and study topics currently covered by the smart assistant. Click any sample question to ask it right away.",
      statTopics: "covered topics",
      statQa: "verified instant Q&As",
      searchPh: "Search topics, faculties, or regulations...",
      allCats: "All",
      qaCount: "verified Q&As",
      sectionsLbl: "Key sections covered:",
      samplesLbl: "Click any sample question to ask now:",
      loading: "Loading covered university topics...",
      empty: "No topics match your current search.",
      errConfig: "Widget configuration is missing. Please return to the assistant page.",
      errNet: "⚠️ The local server is currently offline — unable to load topics. Please try again once the server is running.",
      retry: "Retry"
    }
  };

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === "text") node.textContent = String(v);
        else if (k === "cls") node.className = String(v);
        else if (k.indexOf("on") === 0 && typeof v === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else {
          node.setAttribute(k, v === true ? "" : String(v));
        }
      }
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (!c) continue;
      if (Array.isArray(c)) {
        for (var j = 0; j < c.length; j++) {
          if (c[j]) node.appendChild(typeof c[j] === "string" ? document.createTextNode(c[j]) : c[j]);
        }
      } else {
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      }
    }
    return node;
  }

  function clear(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function resolveBackUrl() {
    var allowed = { "chat.html": "./chat.html", "index.html": "./index.html", "./": "./" };
    try {
      var qs = new URLSearchParams(window.location.search || "");
      var raw = (qs.get("back") || "").trim();
      if (allowed[raw]) return allowed[raw];
    } catch (_) {}
    if ((window.location.pathname || "").indexOf("/static/widget/") >= 0) {
      return "./chat.html";
    }
    return "./";
  }

  function pickLang() {
    try {
      var saved = window.localStorage.getItem(LNG_K);
      if (saved === "ar" || saved === "en") return saved;
    } catch (_) {}
    return "ar";
  }

  function loadFreshConfig(cb) {
    var s = document.createElement("script");
    s.src = "./config.js?t=" + String(Date.now());
    s.async = false;
    s.onload = function () { cb(); };
    s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }

  function bootTopics() {
    var cfg = window.UAI_WIDGET_CONFIG || {};
    var backUrl = resolveBackUrl();

    var headingEl = document.getElementById("page-heading");
    var langBtn = document.getElementById("lang-toggle");
    var backTopBtn = document.getElementById("back-top-btn");
    var backFloatBtn = document.getElementById("back-floating-btn");
    var heroDesc = document.getElementById("hero-desc");
    var heroStats = document.getElementById("hero-stats");
    var searchInp = document.getElementById("topics-search");
    var catWrap = document.getElementById("category-pills");
    var mount = document.getElementById("topics-mount");

    var state = {
      lang: pickLang(),
      cat: "",
      q: "",
      data: null
    };

    var tr = function (k) {
      return (TXT[state.lang] && TXT[state.lang][k]) || TXT.ar[k] || k;
    };

    function syncChrome() {
      var dir = state.lang === "en" ? "ltr" : "rtl";
      document.documentElement.lang = state.lang;
      document.documentElement.dir = dir;
      document.title = tr("pageTitle");
      if (headingEl) headingEl.textContent = tr("title");
      if (langBtn) langBtn.textContent = tr("langBtn");
      var arrow = state.lang === "en" ? "\u2190 " : "\u2192 ";
      if (backTopBtn) {
        backTopBtn.href = backUrl;
        backTopBtn.textContent = arrow + tr("back");
      }
      if (backFloatBtn) {
        backFloatBtn.href = backUrl;
        backFloatBtn.textContent = arrow + tr("back");
      }
      if (heroDesc) heroDesc.textContent = tr("desc");
      if (searchInp) searchInp.placeholder = tr("searchPh");
    }

    function askLinkFor(questionText) {
      var sep = backUrl.indexOf("?") >= 0 ? "&" : "?";
      return backUrl + sep + "q=" + encodeURIComponent(questionText);
    }

    function renderStatsAndCategories() {
      clear(heroStats);
      clear(catWrap);
      if (!state.data) return;

      heroStats.appendChild(
        el("span", { cls: "stat-pill", text: String(state.data.total_topics || 0) + " " + tr("statTopics") })
      );
      heroStats.appendChild(
        el("span", { cls: "stat-pill", text: String(state.data.total_approved_qa || 0) + " " + tr("statQa") })
      );

      catWrap.appendChild(
        el("button", {
          type: "button",
          cls: "cat-pill" + (!state.cat ? " active" : ""),
          text: tr("allCats") + " (" + String(state.data.total_topics || 0) + ")",
          onClick: function () {
            state.cat = "";
            renderStatsAndCategories();
            renderTopics();
          }
        })
      );

      var cats = state.data.categories || [];
      for (var i = 0; i < cats.length; i++) {
        (function (c) {
          var lbl = state.lang === "en" ? (c.label_en || c.label_ar) : (c.label_ar || c.label_en);
          catWrap.appendChild(
            el("button", {
              type: "button",
              cls: "cat-pill" + (state.cat === c.code ? " active" : ""),
              text: lbl + " (" + String(c.count || 0) + ")",
              onClick: function () {
                state.cat = c.code;
                renderStatsAndCategories();
                renderTopics();
              }
            })
          );
        })(cats[i]);
      }
    }

    function renderTopics() {
      clear(mount);
      if (!state.data) return;

      var all = state.data.topics || [];
      var qLow = (state.q || "").trim().toLowerCase();
      var filtered = all.filter(function (item) {
        if (state.cat && item.category !== state.cat) return false;
        if (!qLow) return true;
        var hay = [
          item.title_ar || "",
          item.title_en || "",
          item.category_label_ar || "",
          item.category_label_en || "",
          (item.sections || []).join(" "),
          (item.sample_questions || []).join(" ")
        ].join(" ").toLowerCase();
        return hay.indexOf(qLow) >= 0;
      });

      if (!filtered.length) {
        mount.appendChild(el("div", { cls: "state-card", text: tr("empty") }));
        return;
      }

      for (var i = 0; i < filtered.length; i++) {
        var tp = filtered[i];
        var title = state.lang === "en" ? (tp.title_en || tp.title_ar) : (tp.title_ar || tp.title_en);
        var catLbl = state.lang === "en" ? (tp.category_label_en || tp.category_label_ar) : (tp.category_label_ar || tp.category_label_en);

        var badges = el(
          "div",
          { cls: "topic-badges" },
          el("span", { cls: "cat-badge", text: catLbl }),
          tp.approved_qa_count > 0
            ? el("span", { cls: "qa-badge", text: String(tp.approved_qa_count) + " " + tr("qaCount") })
            : null
        );

        var card = el(
          "article",
          { cls: "topic-card" },
          badges,
          el("h2", { cls: "topic-title", text: title })
        );

        if (tp.sections && tp.sections.length) {
          card.appendChild(el("p", { cls: "topic-sec-label", text: tr("sectionsLbl") }));
          var secRow = el("div", { cls: "sections-list" });
          for (var s = 0; s < tp.sections.length; s++) {
            secRow.appendChild(el("span", { cls: "sec-chip", text: tp.sections[s] }));
          }
          card.appendChild(secRow);
        }

        if (tp.sample_questions && tp.sample_questions.length) {
          card.appendChild(el("p", { cls: "topic-sec-label", text: tr("samplesLbl") }));
          var qList = el("div", { cls: "samples-list" });
          for (var j = 0; j < tp.sample_questions.length; j++) {
            var qTxt = tp.sample_questions[j];
            qList.appendChild(
              el("a", {
                href: askLinkFor(qTxt),
                cls: "sample-q-link",
                text: qTxt
              })
            );
          }
          card.appendChild(qList);
        }

        mount.appendChild(card);
      }
    }

    function loadTopics() {
      clear(mount);
      if (!cfg.apiBase || !cfg.apiKey) {
        mount.appendChild(el("div", { cls: "state-card", text: tr("errConfig") }));
        return;
      }
      mount.appendChild(el("div", { cls: "state-card", text: tr("loading") }));
      var base = String(cfg.apiBase).replace(/\/+$/, "");
      window.fetch(base + "/api/v1/chat/topics?language=" + encodeURIComponent(state.lang), {
        method: "GET",
        mode: "cors",
        credentials: "omit",
        headers: { "X-API-Key": cfg.apiKey, Accept: "application/json" }
      }).then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      }).then(function (data) {
        state.data = data;
        renderStatsAndCategories();
        renderTopics();
      }).catch(function () {
        clear(mount);
        mount.appendChild(
          el(
            "div",
            { cls: "state-card" },
            el("div", { text: tr("errNet") }),
            el("button", { type: "button", cls: "retry-btn", text: tr("retry"), onClick: loadTopics })
          )
        );
      });
    }

    if (langBtn) {
      langBtn.addEventListener("click", function () {
        state.lang = state.lang === "ar" ? "en" : "ar";
        try { window.localStorage.setItem(LNG_K, state.lang); } catch (_) {}
        syncChrome();
        loadTopics();
      });
    }

    if (searchInp) {
      searchInp.addEventListener("input", function () {
        state.q = searchInp.value || "";
        renderTopics();
      });
    }

    syncChrome();
    loadTopics();

    // Ephemeral live presence heartbeat for Topics page
    if (cfg.apiBase && cfg.apiKey) {
      var presenceId = (window.crypto && window.crypto.randomUUID)
        ? window.crypto.randomUUID()
        : ("t-" + Math.random().toString(36).slice(2) + Date.now().toString(36));
      var baseEp = String(cfg.apiBase).replace(/\/+$/, "") + "/api/v1/chat/presence";
      var sendTopicsPresence = function (statusStr) {
        try {
          window.fetch(baseEp, {
            method: "POST",
            keepalive: true,
            credentials: "omit",
            mode: "cors",
            headers: { "Content-Type": "application/json", "X-API-Key": cfg.apiKey },
            body: JSON.stringify({
              presence_id: presenceId,
              status: statusStr || "ACTIVE",
              page: "TOPICS",
              language: state.lang === "en" ? "en" : "ar",
              viewport: String(window.innerWidth || 0) + "x" + String(window.innerHeight || 0),
              questions_count: 0
            })
          }).catch(function () {});
        } catch (_) {}
      };
      sendTopicsPresence("ACTIVE");
      window.setInterval(function () {
        if (document.visibilityState !== "hidden") sendTopicsPresence("ACTIVE");
      }, 25000);
      document.addEventListener("visibilitychange", function () {
        sendTopicsPresence(document.visibilityState === "hidden" ? "IDLE" : "ACTIVE");
      });
      window.addEventListener("pagehide", function () {
        sendTopicsPresence("LEFT");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadFreshConfig(bootTopics);
  });
})();
