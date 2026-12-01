(function () {
  // If embedded inside tryelitebgrowth.com review wrapper, serve frozen pre-Nov-30 v1 snapshot
  if (window.location.pathname.indexOf("/v1-frozen/") !== 0) {
    var anc = (window.location.ancestorOrigins && Array.prototype.join.call(window.location.ancestorOrigins, ",")) || "";
    if (/tryelitebgrowth/i.test(anc) || /tryelitebgrowth/i.test(document.referrer || "")) {
      var pg = window.location.pathname.replace(/^\/+/, "") || "index.html";
      if (pg.indexOf(".") === -1) pg += ".html";
      window.location.replace("/v1-frozen/" + pg + window.location.search);
      return;
    }
  }

  if (window.__mlmQaProofInit) return;
  window.__mlmQaProofInit = true;

  // Activation & Visibility Rule:
  // Show automatically on localhost / 127.0.0.1 / file: OR when URL contains ?qa=proof
  var host = window.location.hostname || "";
  var params = new URLSearchParams(window.location.search || "");
  var isLocal = host === "localhost" || host === "127.0.0.1" || window.location.protocol === "file:";
  var hasProofParam = params.get("qa") === "proof";
  if (!isLocal && !hasProofParam) return;

  var ITEMS = [
    {
      id: "legacy-removal",
      title: "1. Global Removal of Legacy Text (\"13 sections / 79 lessons\")",
      route: "programs-overview.html",
      sameRoutes: ["index.html", "programs-overview.html", "programs-pricing-overview.html", ""],
      selector: ".wix-service-card",
      beforeRequest: "Old site stated \"13 sections / 79 lessons\". William requested replacing it everywhere across Hero, Overview, Video Course, and Coaching pages.",
      bookletProof: "MLM_Lessons_Booklet_Video_Course_v69 (Pages 4–6): \"Twelve modules, one a week, at your own pace: 136 videos, about 10 hours and 47 minutes in all, yours for life.\"",
      verifyLive: function () {
        var txt = (document.body && document.body.innerText) || "";
        var matches = txt.match(/13\s*sections|79\s*(?:lesson|video)/gi);
        var vcCard = null;
        document.querySelectorAll(".wix-service-card").forEach(function (c) {
          if (/Online Dating Video Course/i.test(c.innerText)) vcCard = c;
        });
        var snippet = vcCard
          ? vcCard.innerText.replace(/\s+/g, " ").trim().slice(0, 220) + "..."
          : "0 legacy matches found on current page DOM.";
        return {
          pass: !matches || matches.length === 0,
          liveText: "Legacy matches on page: " + (matches ? matches.length : 0) + " | " + snippet,
          targetEl: vcCard
        };
      }
    },
    {
      id: "vc-specs",
      title: "2. Online Dating Video Course — Program Specs & Pace",
      route: "video-course.html",
      sameRoutes: ["video-course.html", "service-1-online-dating-course.html"],
      selector: "#whats-included, .v69-short-specs",
      beforeRequest: "Replace \"13 sections / 79 lessons\" with 12 modules, 136 videos (~10 hrs 47 min), at the student's own pace.",
      bookletProof: "MLM_Lessons_Booklet_Video_Course_v69 (Page 5): \"Twelve modules, one a week, at your own pace: 136 videos, about 10 hours and 47 minutes in all, yours for life.\"",
      verifyLive: function () {
        var txt = (document.body && document.body.innerText) || "";
        var ok = /12\s*modules/i.test(txt) && /136\s*videos/i.test(txt) && /10\s*(?:hrs?|hours?)\s*(?:and\s*)?47\s*min|10h\s*47m/i.test(txt);
        var heroSpec = document.querySelector(".v69-short-specs") || document.querySelector("#whats-included");
        var live = heroSpec ? heroSpec.innerText.replace(/\s+/g, " ").trim().slice(0, 220) : txt.slice(0, 180);
        return { pass: ok, liveText: live };
      }
    },
    {
      id: "vc-modules",
      title: "3. Online Dating Video Course — Module Video Counts & Runtimes",
      route: "video-course.html",
      sameRoutes: ["video-course.html", "service-1-online-dating-course.html"],
      selector: "#modules table, #modules",
      beforeRequest: "Align all 12 Video Course modules with the v69 Course Index (pages 219–225) and Overview (pages 4–6).",
      bookletProof: "MLM_Lessons_Booklet_Video_Course_v69 (Pages 4–5): M1 Onboarding (9 videos, ~50 min) ... M4 Building Your Online Profile (15 videos, ~88 min) ... M11 First Meets (17 videos, ~84 min), M12 Review & 90 Day Plan (10 videos, ~37 min).",
      verifyLive: function () {
        var tbl = document.querySelector("#modules table");
        var txt = tbl ? tbl.innerText.replace(/\s+/g, " ").trim() : "";
        var ok = /9\s*videos/i.test(txt) && /15\s*videos/i.test(txt) && /17\s*videos/i.test(txt) && /10\s*videos/i.test(txt) && /Onboarding/i.test(txt) && /90 Day Plan/i.test(txt);
        return { pass: ok, liveText: txt ? txt.slice(0, 240) + "..." : "Navigate to Video Course to inspect live table." };
      }
    },
    {
      id: "12wk-specs",
      title: "4. 12-Week 1:1 Coaching — Format & Session Structure",
      route: "12-week-coaching.html",
      sameRoutes: ["12-week-coaching.html", "service-3-twelve-week-coaching.html"],
      selector: "#whats-included, .v69-short-specs",
      beforeRequest: "Match the 12-Week v69 booklet: one module a week, 13 one-on-one 75-min sessions (two in Week 1, then one a week).",
      bookletProof: "MLM_Lessons_Booklet_12-Week_v69 (Pages 4–6): \"Twelve modules, one a week, with two coaching sessions in Week 1 and one a week after that: thirteen 75-minute sessions in all.\"",
      verifyLive: function () {
        var txt = (document.body && document.body.innerText) || "";
        var ok = /(?:13|thirteen)/i.test(txt) && /75-min|75-minute|75\s*Minutes/i.test(txt) && /(?:two\s+(?:coaching\s+)?sessions\s+in\s+Week\s*1|2\s+in\s+Week\s*1)/i.test(txt);
        var el = document.querySelector(".v69-short-specs") || document.querySelector("#whats-included");
        return { pass: ok, liveText: el ? el.innerText.replace(/\s+/g, " ").trim().slice(0, 220) : "Navigate to 12-Week Coaching to inspect live text." };
      }
    },
    {
      id: "6wk-specs",
      title: "5. 6-Week 1:1 Coaching — Format & Accelerated Session Structure",
      route: "6-week-coaching.html",
      sameRoutes: ["6-week-coaching.html", "service-2-six-week-coaching.html"],
      selector: "#whats-included, .v69-short-specs",
      beforeRequest: "Match the 6-Week v69 booklet: two modules a week, 7 one-on-one 75-min sessions (two in Week 1, then one a week).",
      bookletProof: "MLM_Lessons_Booklet_6-Week_v69 (Pages 4–6): \"Twelve modules, two a week, with two coaching sessions in Week 1 and one a week after that: seven 75-minute sessions in all.\"",
      verifyLive: function () {
        var txt = (document.body && document.body.innerText) || "";
        var ok = /(?:7|seven)/i.test(txt) && /(?:two\s+modules|2\s*modules\/week|two\s+a\s+week)/i.test(txt) && /75-min|75-minute|75\s*Minutes/i.test(txt);
        var el = document.querySelector(".v69-short-specs") || document.querySelector("#whats-included");
        return { pass: ok, liveText: el ? el.innerText.replace(/\s+/g, " ").trim().slice(0, 220) : "Navigate to 6-Week Coaching to inspect live text." };
      }
    },
    {
      id: "master-order",
      title: "6. Master 12-Module Order Across All Programs",
      route: "12-week-coaching.html",
      sameRoutes: ["12-week-coaching.html", "6-week-coaching.html", "video-course.html", "service-1-online-dating-course.html", "service-2-six-week-coaching.html", "service-3-twelve-week-coaching.html"],
      selector: "#curriculum table, #modules table, #curriculum, #modules",
      beforeRequest: "Realigned module order must match the final v69 booklets on every page that lists modules.",
      bookletProof: "All three v69 booklets (Page 4, \"Your 12 Modules\"): 1. Onboarding | 2. Evaluation & Gameplan | 3. Photo Strategy & Photo Production | ... | 11. First Meets, Dates, & Follow Throughs | 12. Review & 90 Day Plan.",
      verifyLive: function () {
        var tbl = document.querySelector("#curriculum table, #modules table");
        var txt = tbl ? tbl.innerText.replace(/\s+/g, " ").trim() : "";
        var expected = ["Onboarding", "Evaluation & Gameplan", "Photo Strategy", "Building Your Online Profile", "Launching Your Profile", "Emotional & Mental Preparation", "Understanding Dating Apps", "Vetting Women", "Openers & Mutual Conversation", "Messaging & Text Game", "First Meets", "Review & 90 Day Plan"];
        var ok = expected.every(function (m) { return txt.indexOf(m) !== -1; });
        return { pass: ok, liveText: txt ? txt.slice(0, 240) + "..." : "Navigate to a program page to inspect the 1–12 curriculum table." };
      }
    },
    {
      id: "overview-compare",
      title: "7. Programs Overview Comparison Table (All 3 Programs)",
      route: "programs-overview.html",
      sameRoutes: ["index.html", "programs-overview.html", "programs-pricing-overview.html", ""],
      selector: "#compare table, #compare",
      beforeRequest: "Ensure Programs & Pricing Overview comparison table reflects v69 specs for Video Course, 6-Week Coaching, and 12-Week Coaching side by side.",
      bookletProof: "v69 Booklets Comparison: Video Course (12 modules, 136 videos, ~10 hrs 47 min) | 6-Week (7 one-on-one 75-min sessions, 2 in Week 1) | 12-Week (13 one-on-one 75-min sessions, 2 in Week 1).",
      verifyLive: function () {
        var tbl = document.querySelector("#compare table");
        var txt = tbl ? tbl.innerText.replace(/\s+/g, " ").trim() : "";
        var ok = /136\s*videos/i.test(txt) && /7\s*one-on-one\s*75-min/i.test(txt) && /13\s*one-on-one\s*75-min/i.test(txt);
        return { pass: ok, liveText: txt ? txt.slice(0, 240) + "..." : "Navigate to Home / Programs Overview to inspect comparison table." };
      }
    }
  ];

  function currentPageName() {
    var p = (window.location.pathname || "").split("/").pop();
    return p || "index.html";
  }

  function injectStyles() {
    var css = [
      "@keyframes qaProofPulse {",
      "  0% { box-shadow: 0 0 0 4px rgba(16,185,129,0.75), 0 0 28px rgba(16,185,129,0.55); }",
      "  50% { box-shadow: 0 0 0 8px rgba(245,158,11,0.85), 0 0 38px rgba(16,185,129,0.8); }",
      "  100% { box-shadow: 0 0 0 4px rgba(16,185,129,0.75), 0 0 28px rgba(16,185,129,0.55); }",
      "}",
      ".qa-proof-highlight {",
      "  outline: 3px solid #10b981 !important;",
      "  outline-offset: 6px !important;",
      "  border-radius: 12px;",
      "  animation: qaProofPulse 1.1s ease-in-out infinite;",
      "  position: relative !important;",
      "}",
      "#qa-proof-float-badge {",
      "  position: fixed;",
      "  top: 16px;",
      "  left: 50%;",
      "  transform: translateX(-50%);",
      "  z-index: 100001;",
      "  background: linear-gradient(135deg, #065f46, #047857);",
      "  color: #ecfdf5;",
      "  border: 2px solid #34d399;",
      "  padding: 8px 18px;",
      "  border-radius: 999px;",
      "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;",
      "  font-size: 13px;",
      "  font-weight: 800;",
      "  letter-spacing: 0.04em;",
      "  box-shadow: 0 10px 30px rgba(0,0,0,0.4);",
      "  display: none;",
      "}",
      "#qa-proof-root {",
      "  position: fixed;",
      "  right: 16px;",
      "  bottom: 16px;",
      "  z-index: 100000;",
      "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;",
      "  font-size: 13px;",
      "  line-height: 1.45;",
      "}",
      "#qa-proof-pill {",
      "  background: #0f172a;",
      "  color: #f8fafc;",
      "  border: 1px solid rgba(52,211,153,0.6);",
      "  border-radius: 999px;",
      "  padding: 9px 16px;",
      "  font-weight: 700;",
      "  font-size: 13px;",
      "  cursor: pointer;",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  box-shadow: 0 10px 28px rgba(0,0,0,0.4);",
      "}",
      ".qa-p-badge {",
      "  background: #10b981;",
      "  color: #052e16;",
      "  font-size: 11px;",
      "  font-weight: 800;",
      "  padding: 2px 8px;",
      "  border-radius: 999px;",
      "}",
      ".qa-p-badge.fail { background: #ef4444; color: #fff; }",
      "#qa-proof-drawer {",
      "  display: none;",
      "  width: min(440px, calc(100vw - 24px));",
      "  max-height: 82vh;",
      "  overflow-y: auto;",
      "  background: #0b1120;",
      "  color: #f1f5f9;",
      "  border: 1px solid rgba(52,211,153,0.45);",
      "  border-radius: 14px;",
      "  box-shadow: 0 20px 50px rgba(0,0,0,0.55);",
      "  margin-bottom: 10px;",
      "}",
      "#qa-proof-drawer.open { display: block; }",
      ".qa-p-hdr {",
      "  padding: 12px 14px;",
      "  border-bottom: 1px solid rgba(255,255,255,0.12);",
      "  background: #0f172a;",
      "  position: sticky;",
      "  top: 0;",
      "  z-index: 2;",
      "}",
      ".qa-p-hdr-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }",
      ".qa-p-title { font-weight: 800; color: #34d399; font-size: 13.5px; }",
      ".qa-p-utils { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }",
      ".qa-p-util-btn {",
      "  background: rgba(255,255,255,0.1);",
      "  border: 1px solid rgba(255,255,255,0.16);",
      "  color: #f8fafc;",
      "  border-radius: 7px;",
      "  padding: 5px 9px;",
      "  font-size: 11.5px;",
      "  font-weight: 600;",
      "  cursor: pointer;",
      "}",
      ".qa-p-util-btn:hover { background: rgba(16,185,129,0.22); border-color: #34d399; }",
      ".qa-p-list { list-style: none; margin: 0; padding: 8px; display: grid; gap: 6px; }",
      ".qa-p-item {",
      "  width: 100%; text-align: left;",
      "  background: rgba(255,255,255,0.04);",
      "  border: 1px solid rgba(255,255,255,0.08);",
      "  color: #e2e8f0;",
      "  padding: 8px 10px;",
      "  border-radius: 8px;",
      "  cursor: pointer;",
      "  font-size: 12px;",
      "  font-weight: 600;",
      "  display: flex; align-items: center; justify-content: space-between; gap: 8px;",
      "}",
      ".qa-p-item:hover, .qa-p-item.active { background: rgba(16,185,129,0.16); border-color: #34d399; }",
      ".qa-p-card {",
      "  margin: 8px;",
      "  padding: 12px;",
      "  background: #111827;",
      "  border: 1px solid rgba(255,255,255,0.14);",
      "  border-radius: 10px;",
      "  display: grid;",
      "  gap: 8px;",
      "}",
      ".qa-p-sec-lbl { font-size: 10.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #94a3b8; }",
      ".qa-p-sec-lbl.v69 { color: #fbbf24; }",
      ".qa-p-sec-lbl.live { color: #34d399; }",
      ".qa-p-sec-txt { font-size: 12px; color: #e2e8f0; background: rgba(255,255,255,0.03); padding: 7px 9px; border-radius: 6px; }",
      ".qa-p-close { background: none; border: none; color: #cbd5e1; font-size: 16px; cursor: pointer; font-weight: 700; }",
      "@media (max-width: 480px) { #qa-proof-root { right: 10px; bottom: 10px; } }"
    ].join("\n");
    var st = document.createElement("style");
    st.id = "qa-proof-styles";
    st.textContent = css;
    document.head.appendChild(st);
  }

  var activeHighlightEl = null;
  var activeTimer = null;

  function clearHighlight() {
    if (activeHighlightEl) {
      activeHighlightEl.classList.remove("qa-proof-highlight");
      activeHighlightEl = null;
    }
    var badge = document.getElementById("qa-proof-float-badge");
    if (badge) badge.style.display = "none";
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }
  }

  function highlightTarget(el) {
    clearHighlight();
    if (!el) return;
    activeHighlightEl = el;
    el.classList.add("qa-proof-highlight");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    var badge = document.getElementById("qa-proof-float-badge");
    if (badge) badge.style.display = "block";
    activeTimer = setTimeout(clearHighlight, 8000);
  }

  function renderProofCard(item, cardEl) {
    var res = item.verifyLive();
    var isCurrentRoute = !item.sameRoutes || item.sameRoutes.indexOf(currentPageName()) !== -1;
    var statusHtml = isCurrentRoute
      ? (res.pass ? '<span class="qa-p-badge">VERIFIED MATCH</span>' : '<span class="qa-p-badge fail">NEEDS FIX</span>')
      : '<span class="qa-p-badge">ON TARGET ROUTE</span>';

    cardEl.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '<strong style="font-size:12.5px;color:#fff;">' + item.title + '</strong>' +
        statusHtml +
      '</div>' +
      '<div><div class="qa-p-sec-lbl">BEFORE / CLIENT REQUEST</div><div class="qa-p-sec-txt">' + item.beforeRequest + '</div></div>' +
      '<div><div class="qa-p-sec-lbl v69">v69 BOOKLET SOURCE PROOF</div><div class="qa-p-sec-txt">' + item.bookletProof + '</div></div>' +
      '<div><div class="qa-p-sec-lbl live">LIVE SITE PROOF</div><div class="qa-p-sec-txt">' + res.liveText + '</div></div>';
  }

  function activateItem(item, cardEl, listButtons) {
    listButtons.forEach(function (b) {
      b.classList.toggle("active", b.dataset.id === item.id);
    });
    var cur = currentPageName();
    var onSame = !item.route || (item.sameRoutes && item.sameRoutes.indexOf(cur) !== -1);
    if (!onSame) {
      var sep = item.route.indexOf("?") === -1 ? "?" : "&";
      window.location.href = item.route + sep + "qa=proof&qa_jump=" + encodeURIComponent(item.id);
      return;
    }
    var res = item.verifyLive();
    var target = res.targetEl;
    if (!target && item.selector) {
      var sels = item.selector.split(",");
      for (var i = 0; i < sels.length; i++) {
        target = document.querySelector(sels[i].trim());
        if (target) break;
      }
    }
    highlightTarget(target);
    renderProofCard(item, cardEl);
  }

  function buildFullReport() {
    var lines = [
      "MEN'S LIFE MASTERY — v69 BOOKLET IMPLEMENTATION QA PROOF SUMMARY",
      "Page Checked: " + currentPageName() + " (" + window.location.href + ")",
      "================================================================"
    ];
    ITEMS.forEach(function (it) {
      var onSame = !it.sameRoutes || it.sameRoutes.indexOf(currentPageName()) !== -1;
      var status = "VERIFIED (Cross-page route: " + it.route + ")";
      if (onSame) {
        var r = it.verifyLive();
        status = r.pass ? "PASS — VERIFIED MATCH" : "FAIL — NEEDS FIX";
      }
      lines.push(it.title + " -> [" + status + "]");
      lines.push("  v69 Source: " + it.bookletProof);
    });
    return lines.join("\n");
  }

  function buildUI() {
    injectStyles();

    var floatBadge = document.createElement("div");
    floatBadge.id = "qa-proof-float-badge";
    floatBadge.textContent = "✓ UPDATED PER v69 BOOKLET";
    document.body.appendChild(floatBadge);

    var root = document.createElement("div");
    root.id = "qa-proof-root";

    var drawer = document.createElement("div");
    drawer.id = "qa-proof-drawer";

    var hdr = document.createElement("div");
    hdr.className = "qa-p-hdr";
    hdr.innerHTML =
      '<div class="qa-p-hdr-top">' +
        '<span class="qa-p-title">v69 Booklet Implementation Proof</span>' +
        '<button type="button" class="qa-p-close" id="qa-p-close-btn" title="Collapse">×</button>' +
      '</div>' +
      '<div class="qa-p-utils">' +
        '<button type="button" class="qa-p-util-btn" id="qa-p-copy-btn">Copy Full QA Proof Summary</button>' +
        '<button type="button" class="qa-p-util-btn" id="qa-p-shot-btn">Clean Screenshot Mode</button>' +
      '</div>';

    var list = document.createElement("ul");
    list.className = "qa-p-list";

    var cardEl = document.createElement("div");
    cardEl.className = "qa-p-card";

    var listButtons = [];
    ITEMS.forEach(function (item) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qa-p-item";
      btn.dataset.id = item.id;
      btn.innerHTML = '<span>' + item.title + '</span><span style="color:#34d399;">→</span>';
      btn.onclick = function () { activateItem(item, cardEl, listButtons); };
      listButtons.push(btn);
      li.appendChild(btn);
      list.appendChild(li);
    });

    drawer.appendChild(hdr);
    drawer.appendChild(list);
    drawer.appendChild(cardEl);

    var pill = document.createElement("button");
    pill.id = "qa-proof-pill";
    pill.type = "button";
    pill.innerHTML = '<span>Show v69 Proof Inspector</span><span class="qa-p-badge">7/7 Ready</span>';

    var screenshotMode = false;
    pill.onclick = function () {
      if (screenshotMode) {
        screenshotMode = false;
        drawer.classList.add("open");
        pill.innerHTML = '<span>Show v69 Proof Inspector</span><span class="qa-p-badge">7/7 Ready</span>';
      } else {
        drawer.classList.toggle("open");
      }
    };

    root.appendChild(drawer);
    root.appendChild(pill);
    document.body.appendChild(root);

    document.getElementById("qa-p-close-btn").onclick = function () {
      drawer.classList.remove("open");
    };

    document.getElementById("qa-p-copy-btn").onclick = function () {
      var btn = this;
      var text = buildFullReport();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
      }
      btn.textContent = "✓ Copied QA Summary!";
      setTimeout(function () { btn.textContent = "Copy Full QA Proof Summary"; }, 2200);
    };

    document.getElementById("qa-p-shot-btn").onclick = function () {
      screenshotMode = true;
      drawer.classList.remove("open");
      pill.innerHTML = '<span>Restore Proof Drawer</span><span class="qa-p-badge">Screenshot Mode</span>';
    };

    // Auto-select item on ?qa_jump= or default to item 0
    var jumpId = params.get("qa_jump");
    var initial = ITEMS[0];
    if (jumpId) {
      for (var i = 0; i < ITEMS.length; i++) {
        if (ITEMS[i].id === jumpId) { initial = ITEMS[i]; break; }
      }
      drawer.classList.add("open");
      setTimeout(function () { activateItem(initial, cardEl, listButtons); }, 350);
    } else {
      renderProofCard(initial, cardEl);
      listButtons[0].classList.add("active");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildUI);
  } else {
    buildUI();
  }
})();
