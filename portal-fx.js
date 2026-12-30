/* ============================================================
   CODE & FLOW · portal-fx.js
   Единый сценарий портала: заставка-сборка (как на витрине),
   каскадное появление блоков (reveal) и состояние шапки.
   Подключается первым скриптом внутри <body> на страницах:
   index, solutions, cases, services, seo-payments, company.
   ============================================================ */
(function () {
  "use strict";

  var doc = document.documentElement;
  var reduced = false;
  try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  doc.classList.add("js");

  /* ---------- 1. INTRO (сборка интерфейса) ---------- */
  var INTRO_HTML =
    '<div class="intro" id="intro" role="dialog" aria-modal="true" aria-label="Заставка CODE &amp; FLOW">' +
      '<div class="intro-top">' +
        '<div class="intro-brand"><span class="brand-mark" aria-hidden="true">&lt;/&gt;</span><span>CODE &amp; FLOW<small>INTERFACE ASSEMBLY / 2026</small></span></div>' +
        '<button class="intro-skip" id="introSkip" type="button">Пропустить <i data-lucide="skip-forward"></i></button>' +
      '</div>' +
      '<div class="intro-stage">' +
        '<div class="intro-steps">' +
          '<div class="intro-kicker"><span>СБОРКА ИНТЕРФЕЙСА</span><span id="introPct">00%</span></div>' +
          '<ol class="intro-list" aria-label="Этапы сборки">' +
            '<li class="intro-step is-active" data-i="0"><span class="intro-num">01.</span><span class="intro-word">СТРУКТУРА</span><span class="intro-bar"></span></li>' +
            '<li class="intro-arrow" aria-hidden="true"><i data-lucide="arrow-down"></i></li>' +
            '<li class="intro-step" data-i="1"><span class="intro-num">02.</span><span class="intro-word">ДИЗАЙН</span><span class="intro-bar"></span></li>' +
            '<li class="intro-arrow" aria-hidden="true"><i data-lucide="arrow-down"></i></li>' +
            '<li class="intro-step" data-i="2"><span class="intro-num">03.</span><span class="intro-word">ОПЛАТА И SEO</span><span class="intro-bar"></span></li>' +
            '<li class="intro-arrow" aria-hidden="true"><i data-lucide="arrow-down"></i></li>' +
            '<li class="intro-step intro-step--release" data-i="3"><span class="intro-num">→</span><span class="intro-word">РЕЛИЗ</span><span class="intro-bar"></span></li>' +
          '</ol>' +
        '</div>' +
        '<div class="intro-visual" aria-hidden="true">' +
          '<div class="intro-phone">' +
            '<span class="ip-notch"></span>' +
            '<div class="ip-cover"></div>' +
            '<div class="ip-avatar"></div>' +
            '<div class="ip-line ip-line--w70"></div>' +
            '<div class="ip-line ip-line--w45"></div>' +
            '<div class="ip-rows"><span></span><span></span><span></span></div>' +
            '<div class="ip-cta"></div>' +
            '<span class="ip-scan"></span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="intro-bottom">' +
        '<div class="intro-progress"><span id="introBar"></span></div>' +
        '<div class="intro-meta"><span>СТРУКТУРА → ДИЗАЙН → ОПЛАТА И SEO → РЕЛИЗ</span><span>CODE &amp; FLOW / 2026</span></div>' +
      '</div>' +
    '</div>';

  function injectIntro() {
    if (document.getElementById("intro")) return document.getElementById("intro");
    if (document.body) document.body.insertAdjacentHTML("afterbegin", INTRO_HTML);
    return document.getElementById("intro");
  }

  /* Страховка: если что-то пошло не так, страница всё равно откроется */
  window.__pfBoot = setTimeout(function () {
    if (window.__pfReady) return;
    var i = document.getElementById("intro");
    if (i) i.remove();
    doc.classList.remove("js", "intro-lock");
    window.__pfReady = true;
  }, 4600);

  /* ---------- 2. REVEAL (каскадное появление блоков) ---------- */
  var REVEAL_GROUPS = [
    [".hero-copy > *", 70],
    [".hero-grid > .flow-board", 120],
    [".catalog-hero .shell > *", 70],
    [".value-grid > div", 90],
    [".section-head", 0],
    [".catalog-toolbar", 0],
    [".carousel-track > .demo-card", 70],
    [".catalog-grid > .demo-card", 70],
    [".loss-grid > *", 80],
    [".tariff-grid > *", 80],
    [".portal-grid > *", 60],
    [".case-grid > *", 80],
    [".stage-grid > *", 80],
    [".faq-list > *", 70],
    [".provider-grid > *", 80],
    [".seo-grid > *", 80],
    [".serp-grid > *", 110],
    [".contact-grid > *", 90],
    [".platform-grid > .master-card", 60],
    [".pay-layout > *", 110],
    [".schema-layout > *", 110],
    [".table-frame", 0],
    [".calc-layout > *", 110],
    [".catalog-note", 0],
    [".catalog-contact-inner > *", 100],
    [".cfa-reviews-grid > *", 70],
    [".cfa-works-grid > *", 70],
    [".footer-main > *", 80]
  ];

  var io = null;
  var pending = [];
  var revealStarted = false;

  function tagReveal() {
    REVEAL_GROUPS.forEach(function (pair) {
      var nodes = document.querySelectorAll(pair[0]);
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (el.classList.contains("reveal")) continue;
        if (el.closest && el.closest("#cfa-overlay, .intro")) continue;
        el.classList.add("reveal");
        var delay = Math.min(i, 4) * pair[1];
        if (delay) el.style.setProperty("--d", (delay / 1000).toFixed(2) + "s");
        pending.push(el);
      }
    });
  }

  function flushPending() {
    if (!io || !pending.length) return;
    void document.body.offsetHeight;
    for (var i = 0; i < pending.length; i++) io.observe(pending[i]);
    pending = [];
  }

  function revealInView() {
    if (!io) return;
    var vh = window.innerHeight || doc.clientHeight || 800;
    var nodes = document.querySelectorAll(".reveal:not(.is-in)");
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      if (r.width && r.top < vh && r.bottom > 0) {
        nodes[i].classList.add("is-in");
        io.unobserve(nodes[i]);
      }
    }
  }

  function startReveal() {
    if (revealStarted) return;
    revealStarted = true;
    window.__pfReady = true;
    clearTimeout(window.__pfBoot);
    if (reduced || !("IntersectionObserver" in window)) {
      doc.classList.remove("js");
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

    tagReveal();
    flushPending();

    /* Страховка для первого экрана: гарантированно показываем видимые блоки */
    setTimeout(revealInView, 650);
    window.addEventListener("load", function () { setTimeout(revealInView, 60); });

    /* Динамические секции (отзывы/работы из админки на cases.html и т.п.) */
    if (window.MutationObserver) {
      var host = document.getElementById("main") || document.body;
      var mo = new MutationObserver(function () {
        tagReveal();
        flushPending();
        revealInView();
      });
      mo.observe(host, { childList: true, subtree: true });
    }
  }

  function whenDomReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  /* ---------- 3. INTRO runner ---------- */
  function runIntro() {
    var intro = document.getElementById("intro");
    if (!intro) { whenDomReady(function () { setTimeout(startReveal, 0); }); return; }

    if (reduced) {
      intro.remove();
      doc.classList.remove("intro-lock");
      whenDomReady(function () { setTimeout(startReveal, 0); });
      return;
    }

    doc.classList.add("intro-lock");

    var steps = intro.querySelectorAll(".intro-step");
    var pct = intro.querySelector("#introPct");
    var skipBtn = intro.querySelector("#introSkip");
    var DURATION = 1760;
    var timers = [];
    var raf = 0;
    var finished = false;
    var startTime = (window.performance && performance.now) ? performance.now() : Date.now();

    function setStep(i) {
      for (var k = 0; k < steps.length; k++) {
        steps[k].classList.toggle("is-active", k === i);
        steps[k].classList.toggle("is-done", k < i);
      }
    }
    function markDone() {
      for (var k = 0; k < steps.length; k++) {
        steps[k].classList.remove("is-active");
        steps[k].classList.add("is-done");
      }
    }
    function pad2(n) { return n < 10 ? "0" + n : "" + n; }

    [0, 340, 720, 1080].forEach(function (t, i) {
      timers.push(setTimeout(function () { if (!finished) setStep(i); }, t));
    });

    function tick(now) {
      if (finished) return;
      var p = Math.min(1, (now - startTime) / DURATION);
      if (pct) pct.textContent = pad2(Math.round(p * 100)) + "%";
      if (p < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    timers.push(setTimeout(function () { finishIntro(false); }, 1820));

    function finishIntro(skipped) {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", keyHandler);
      if (pct) pct.textContent = "100%";
      markDone();
      intro.classList.add("is-leaving");
      doc.classList.remove("intro-lock");
      setTimeout(function () {
        if (intro.parentNode) intro.remove();
        whenDomReady(function () { setTimeout(startReveal, 0); });
      }, skipped ? 220 : 360);
    }

    function keyHandler(e) {
      if (e.key === "Escape") { e.preventDefault(); finishIntro(true); }
    }

    if (skipBtn) skipBtn.addEventListener("click", function () { finishIntro(true); });
    document.addEventListener("keydown", keyHandler);
    if (skipBtn) { try { skipBtn.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---------- 4. Header state ---------- */
  var header = null;

  function syncHeader() {
    if (!header) header = document.querySelector("[data-site-header]");
    if (!header) return;
    var y = window.pageYOffset || doc.scrollTop || 0;
    header.classList.toggle("is-scrolled", y > 8);
  }

  window.addEventListener("scroll", syncHeader, { passive: true });

  /* ---------- 5. Boot ---------- */
  injectIntro();
  runIntro();

  whenDomReady(function () {
    header = document.querySelector("[data-site-header]");
    syncHeader();
  });
})();
