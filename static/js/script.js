(function () {
  "use strict";

  var navbar = document.getElementById("navbar");
  var appMain = document.getElementById("app-main");
  var scrollTicking = false;
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateScrollEffects() {
    scrollTicking = false;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    if (navbar) {
      if (scrollY > 36) {
        navbar.classList.add("navbar-scrolled");
      } else {
        navbar.classList.remove("navbar-scrolled");
      }
    }
  }

  updateScrollEffects();
  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );

  // Instant vanilla mobile navbar toggle (works even before Bootstrap finishes loading)
  var navToggler = document.querySelector(".navbar-toggler");
  var navCollapseEl = document.getElementById("navbarsExample09");
  if (navToggler && navCollapseEl) {
    navToggler.addEventListener("click", function (e) {
      if (window.jQuery && window.jQuery.fn && window.jQuery.fn.collapse) return;
      e.preventDefault();
      var open = navCollapseEl.classList.toggle("show");
      navToggler.classList.toggle("collapsed", !open);
      navToggler.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Responsive precision scaling for 680x425 live HTML/SVG UI showcases
  var frameRO = null;
  function scaleUiShowcases() {
    var frames = document.querySelectorAll(".ui-stage-frame");
    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      var canvas = frame.querySelector(".ui-stage-canvas");
      if (!canvas) continue;
      var w = frame.clientWidth;
      if (w > 0) {
        canvas.style.transform = "scale(" + (w / 680).toFixed(5) + ")";
      }
    }
  }
  window.brinoScaleShowcases = scaleUiShowcases;
  window.addEventListener("resize", scaleUiShowcases, { passive: true });

  // Sliding active tab indicator for portfolio category filters
  function syncFilterIndicator() {
    var bar = document.querySelector(".portfolio-filter-bar");
    if (!bar) return;
    var indicator = bar.querySelector(".portfolio-filter-indicator");
    var activeBtn = bar.querySelector(".portfolio-filter-btn.active");
    if (!indicator || !activeBtn) return;
    indicator.style.width = activeBtn.offsetWidth + "px";
    indicator.style.height = activeBtn.offsetHeight + "px";
    indicator.style.transform = "translate3d(" + activeBtn.offsetLeft + "px, " + activeBtn.offsetTop + "px, 0)";
    indicator.style.opacity = "1";
  }
  window.addEventListener("resize", syncFilterIndicator, { passive: true });

  // Snappy numerical counter animation
  function animateCounters() {
    var els = document.querySelectorAll(".counter-stat");
    if (!els.length) return;
    var runCount = function (el) {
      if (el.dataset.animDone) return;
      el.dataset.animDone = "1";
      var raw = (el.textContent || "").trim();
      var target = parseInt(raw.replace(/[^0-9]/g, ""), 10);
      if (!target || prefersReducedMotion) return;
      var duration = 420;
      var start = performance.now();
      var step = function (now) {
        var t = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = raw;
        }
      };
      window.requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      var cObs = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCount(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      els.forEach(function (el) {
        cObs.observe(el);
      });
    }
  }

  function initOptionalJqueryPlugins() {
    var $ = window.jQuery;
    if (!$ || !$.fn) return;
    if ($.fn.modalVideo && $(".video-play").length) {
      $(".video-play").modalVideo();
    }
    if ($.fn.magnificPopup && $(".project-screenshots-gallery").length) {
      $(".project-screenshots-gallery").magnificPopup({
        delegate: "a.popup-gallery",
        type: "image",
        gallery: { enabled: true },
        zoom: { enabled: true, duration: 180 },
      });
    }
  }

  function initPageWidgets(isInstantSwap) {
    scaleUiShowcases();
    if (typeof ResizeObserver !== "undefined") {
      if (frameRO) frameRO.disconnect();
      frameRO = new ResizeObserver(scaleUiShowcases);
      document.querySelectorAll(".ui-stage-frame").forEach(function (el) {
        frameRO.observe(el);
      });
    }

    syncFilterIndicator();
    animateCounters();
    initOptionalJqueryPlugins();

    var revealEls = document.querySelectorAll(".reveal-up");
    if (isInstantSwap) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    if (revealEls.length && "IntersectionObserver" in window && !prefersReducedMotion) {
      document.documentElement.classList.add("js-reveal-ready");
      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px 40px 0px" }
      );
      revealEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });
    }
  }

  // Delegated portfolio category filtering (0ms instant switch)
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest(".portfolio-filter-btn") : null;
    if (!btn) return;
    var filter = btn.getAttribute("data-filter");
    var btns = document.querySelectorAll(".portfolio-filter-btn");
    var cards = document.querySelectorAll(".portfolio-card-col");
    btns.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    syncFilterIndicator();
    cards.forEach(function (card) {
      var match = filter === "all" || card.getAttribute("data-category") === filter;
      card.style.display = match ? "" : "none";
      card.classList.remove("filter-anim-in");
    });
    scaleUiShowcases();
  });

  // Delegated Contact form Fetch AJAX submission (zero-jQuery, works across 0ms instant swaps)
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || !form.classList || !form.classList.contains("contact__form")) return;
    e.preventDefault();
    var msgEl = form.querySelector(".contact__msg");
    var submitBtn = form.querySelector('button[type="submit"]');
    var origText = submitBtn ? submitBtn.textContent : "Send Message";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    var bodyParams = new URLSearchParams(new FormData(form));
    fetch(form.getAttribute("action") || "/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest",
      },
      body: bodyParams.toString(),
      credentials: "same-origin",
    })
      .then(function (res) {
        return res.text().then(function (txt) {
          if (!res.ok) throw new Error(txt || "Request failed");
          return txt;
        });
      })
      .then(function (responseText) {
        if (msgEl) {
          msgEl.classList.remove("alert-danger");
          msgEl.classList.add("alert-success");
          msgEl.textContent = responseText || "Your message was sent successfully.";
          msgEl.style.display = "block";
          window.setTimeout(function () {
            msgEl.style.display = "none";
          }, 4500);
        }
        form.reset();
      })
      .catch(function (err) {
        if (msgEl) {
          msgEl.classList.remove("alert-success");
          msgEl.classList.add("alert-danger");
          msgEl.textContent = (err && err.message) || "Could not send message. Please check your inputs and try again.";
          msgEl.style.display = "block";
          window.setTimeout(function () {
            msgEl.style.display = "none";
          }, 4500);
        }
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
        }
      });
  });

  // 0ms Instant Navigation Engine + Speculative Image Pre-Decoding
  var pageCache = new Map();
  var inflightPrefetches = new Map();
  var prewarmedImages = new Set();

  function prewarmImageUrl(src) {
    if (!src || prewarmedImages.has(src)) return;
    if (prewarmedImages.size > 120) return;
    prewarmedImages.add(src);
    var img = new Image();
    img.decoding = "async";
    img.src = src;
  }

  function extractDocImages(doc) {
    var urls = [];
    var banner = doc.querySelector(".page-title[style], .banner[style]");
    if (banner) {
      var st = banner.getAttribute("style") || "";
      var m = /url\(['"]?([^'")]+)['"]?\)/.exec(st);
      if (m && m[1]) urls.push(m[1]);
    }
    var imgs = doc.querySelectorAll("#app-main img[src]");
    for (var i = 0; i < imgs.length && urls.length < 10; i++) {
      var s = imgs[i].getAttribute("src");
      if (s && s.startsWith("/")) urls.push(s);
    }
    return urls;
  }

  function normalizePath(href) {
    try {
      var u = new URL(href, window.location.origin);
      if (u.origin !== window.location.origin) return null;
      return u.pathname + u.search;
    } catch (_err) {
      return null;
    }
  }

  function canInstantNavigate(link) {
    if (!appMain || !link) return false;
    if (link.hasAttribute("data-open-estimate")) return false;
    if (link.target === "_blank" || link.hasAttribute("download")) return false;
    if (link.classList.contains("popup-gallery")) return false;
    var rawHref = link.getAttribute("href") || "";
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
      return false;
    }
    var relUrl = normalizePath(link.href);
    if (!relUrl) return false;
    if (
      relUrl.startsWith("/admin") ||
      relUrl.startsWith("/media/") ||
      relUrl.startsWith("/static/") ||
      relUrl.startsWith("/api/")
    ) {
      return false;
    }
    return true;
  }

  function extractPagePayload(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    var nextMain = doc.getElementById("app-main");
    if (!nextMain) return null;
    return {
      title: doc.title || document.title,
      route: nextMain.getAttribute("data-route") || "",
      mainHtml: nextMain.innerHTML,
      imageUrls: extractDocImages(doc),
    };
  }

  function prefetchPage(urlKey, warmupImages) {
    if (!urlKey) return Promise.resolve(null);
    if (pageCache.has(urlKey)) {
      var existing = pageCache.get(urlKey);
      if (warmupImages && existing.imageUrls) {
        existing.imageUrls.forEach(prewarmImageUrl);
      }
      return Promise.resolve(existing);
    }
    if (inflightPrefetches.has(urlKey)) {
      return inflightPrefetches.get(urlKey);
    }
    var p = fetch(urlKey, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) return null;
        return res.text();
      })
      .then(function (html) {
        inflightPrefetches.delete(urlKey);
        if (!html) return null;
        var payload = extractPagePayload(html);
        if (payload) {
          if (pageCache.size > 60) {
            var firstKey = pageCache.keys().next().value;
            pageCache.delete(firstKey);
          }
          pageCache.set(urlKey, payload);
          if (warmupImages && payload.imageUrls) {
            payload.imageUrls.forEach(prewarmImageUrl);
          }
        }
        return payload;
      })
      .catch(function () {
        inflightPrefetches.delete(urlKey);
        return null;
      });
    inflightPrefetches.set(urlKey, p);
    return p;
  }

  function updateNavbarState(route) {
    if (!navbar) return;
    if (route === "index") {
      navbar.classList.add("navbar-hero");
    } else {
      navbar.classList.remove("navbar-hero");
    }
    var navItems = navbar.querySelectorAll(".navbar-nav .nav-item");
    navItems.forEach(function (item) {
      item.classList.remove("active");
      var a = item.querySelector("a.nav-link");
      if (!a) return;
      var href = a.getAttribute("href");
      if (
        (route === "index" && href === "/") ||
        (route === "about" && href === "/about") ||
        (route === "services" && href === "/services") ||
        (route === "portfolio" && href === "/portfolio") ||
        (route === "contact" && href === "/contact") ||
        (route === "careers" && href === "/careers")
      ) {
        item.classList.add("active");
      }
    });
    if (navCollapseEl && navCollapseEl.classList.contains("show")) {
      if (window.jQuery && window.jQuery.fn && window.jQuery.fn.collapse) {
        window.jQuery(navCollapseEl).collapse("hide");
      } else {
        navCollapseEl.classList.remove("show");
        if (navToggler) {
          navToggler.classList.add("collapsed");
          navToggler.setAttribute("aria-expanded", "false");
        }
      }
    }
  }

  function applyPagePayload(payload, urlKey, hash, pushHistory) {
    if (!payload || !appMain) {
      window.location.href = urlKey + (hash || "");
      return;
    }

    // Synchronous 0ms DOM swap with zero transition lag
    document.title = payload.title;
    appMain.classList.add("instant-swapped");
    appMain.setAttribute("data-route", payload.route);
    appMain.innerHTML = payload.mainHtml;
    updateNavbarState(payload.route);
    if (pushHistory) {
      history.pushState({ url: urlKey + (hash || "") }, payload.title, urlKey + (hash || ""));
    }
    if (hash) {
      var targetEl = document.getElementById(hash.slice(1));
      if (targetEl) {
        targetEl.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }
    updateScrollEffects();
    initPageWidgets(true);
    warmVisibleProjectLinks();
  }

  function warmVisibleProjectLinks() {
    var projectLinks = document.querySelectorAll('#app-main a[href^="/projects/"]');
    var seen = new Set();
    var delay = 20;
    projectLinks.forEach(function (a) {
      var path = normalizePath(a.href);
      if (!path || seen.has(path) || pageCache.has(path)) return;
      seen.add(path);
      window.setTimeout(function () {
        prefetchPage(path, true);
      }, delay);
      delay += 25;
    });
  }

  if (appMain) {
    pageCache.set(window.location.pathname + window.location.search, {
      title: document.title,
      route: appMain.getAttribute("data-route") || "",
      mainHtml: appMain.innerHTML,
      imageUrls: [],
    });

    // Prefetch aggressively on pointerenter, focus, pointerdown, and touchstart
    ["pointerenter", "pointerdown", "focus"].forEach(function (evtName) {
      document.addEventListener(
        evtName,
        function (e) {
          var link = e.target && e.target.closest ? e.target.closest("a") : null;
          if (canInstantNavigate(link)) {
            prefetchPage(normalizePath(link.href), true);
          }
        },
        true
      );
    });
    document.addEventListener(
      "touchstart",
      function (e) {
        var link = e.target && e.target.closest ? e.target.closest("a") : null;
        if (canInstantNavigate(link)) {
          prefetchPage(normalizePath(link.href), true);
        }
      },
      { passive: true, capture: true }
    );

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      var link = e.target && e.target.closest ? e.target.closest("a") : null;
      if (!canInstantNavigate(link)) return;
      var u = new URL(link.href, window.location.origin);
      var urlKey = u.pathname + u.search;
      if (urlKey === window.location.pathname + window.location.search && !u.hash) {
        e.preventDefault();
        window.scrollTo(0, 0);
        return;
      }
      e.preventDefault();
      var cached = pageCache.get(urlKey);
      if (cached) {
        applyPagePayload(cached, urlKey, u.hash, true);
      } else {
        prefetchPage(urlKey, true).then(function (payload) {
          applyPagePayload(payload, urlKey, u.hash, true);
        });
      }
    });

    window.addEventListener("popstate", function () {
      var urlKey = window.location.pathname + window.location.search;
      var cached = pageCache.get(urlKey);
      if (cached) {
        applyPagePayload(cached, urlKey, window.location.hash, false);
      } else {
        prefetchPage(urlKey, true).then(function (payload) {
          applyPagePayload(payload, urlKey, window.location.hash, false);
        });
      }
    });

    // Immediate parallel route + image warmup right after execution (no 600ms delay)
    var warmRoutes = ["/", "/services", "/portfolio", "/about", "/contact", "/careers"];
    Promise.all(
      warmRoutes.map(function (r) {
        return r !== window.location.pathname ? prefetchPage(r, true) : Promise.resolve(null);
      })
    ).then(warmVisibleProjectLinks);
  }

  // Interactive Scope Estimator, Commercial Estimate Modal & Dwell Prompt
  var estModal = document.getElementById("estimate-modal");
  var estClose = document.getElementById("estimate-modal-close");
  var estServiceSelect = document.getElementById("est-service-select");
  var estScaleBtns = document.querySelectorAll("#est-scale-group .est-seg-btn");
  var estPaceBtns = document.querySelectorAll("#est-pace-group .est-seg-btn");
  var estBudgetEl = document.getElementById("est-budget-readout");
  var estTimelineEl = document.getElementById("est-timeline-readout");
  var estNoteEl = document.getElementById("est-deliverable-note");
  var estHiddenTopic = document.getElementById("est-hidden-topic");
  var estHiddenSubject = document.getElementById("est-hidden-subject");
  var estForm = document.getElementById("estimate-modal-form");
  var estFormMsg = document.getElementById("est-form-msg");
  var estSubmitBtn = document.getElementById("est-submit-btn");
  var promoDwellCard = document.getElementById("promo-dwell-card");
  var promoDwellClose = document.getElementById("promo-dwell-close");
  var lastModalFocus = null;

  var SCOPE_MATRIX = {
    "Web Engineering": {
      mvp: ["$12k – $22k", "6 – 8 Weeks", "4 – 6 Weeks", "Architecture blueprint, responsive React/Next.js frontend, API layer, QA & cloud launch."],
      growth: ["$24k – $48k", "10 – 14 Weeks", "8 – 10 Weeks", "Multi-tenant SaaS or custom commerce, ERP/payment sync, analytics & CI/CD automation."],
      enterprise: ["$55k+", "16+ Weeks", "12 – 15 Weeks", "High-availability distributed web platform, SSO/RBAC security audits & SLA support."]
    },
    "Custom Software": {
      mvp: ["$14k – $25k", "6 – 9 Weeks", "5 – 7 Weeks", "Core operational workflow automation, role permissions, database schema & production rollout."],
      growth: ["$28k – $55k", "12 – 16 Weeks", "9 – 12 Weeks", "Deep third-party ERP/CRM integrations, audit trails, executive reporting & automated QA."],
      enterprise: ["$60k+", "18+ Weeks", "14 – 16 Weeks", "Mission-critical legacy modernization, compliance logging & dedicated engineering squad."]
    },
    "Mobile App Development": {
      mvp: ["$15k – $26k", "7 – 10 Weeks", "5 – 7 Weeks", "Cross-platform iOS & Android release, secure auth, push alerts & App/Play Store deployment."],
      growth: ["$28k – $52k", "12 – 16 Weeks", "9 – 12 Weeks", "Native device features, Apple/Google Pay checkout, offline cache sync & live tracking."],
      enterprise: ["$58k+", "18+ Weeks", "14 – 16 Weeks", "Multi-region consumer or field-ops suite with MDM, hardware SDKs & continuous observability."]
    },
    "AI Agent Development": {
      mvp: ["$9k – $18k", "4 – 6 Weeks", "3 – 4 Weeks", "Inbound voice (SIP/Twilio) or omnichannel chat agent, CRM booking tools & live escalation."],
      growth: ["$20k – $38k", "8 – 11 Weeks", "6 – 8 Weeks", "Multilingual voice & WhatsApp/Slack agents, automated summaries & strict safety guardrails."],
      enterprise: ["$42k+", "12+ Weeks", "9 – 11 Weeks", "High-concurrency telephony fleet, custom tool orchestration & compliance recording."]
    },
    "Private LLM & RAG": {
      mvp: ["$14k – $24k", "5 – 7 Weeks", "3 – 5 Weeks", "Self-hosted VPC vector search over contracts/SOPs with clickable inline source citations."],
      growth: ["$26k – $46k", "9 – 13 Weeks", "7 – 10 Weeks", "Hybrid semantic + SQL retrieval, Active Directory RBAC permissions & zero external retention."],
      enterprise: ["$50k+", "14+ Weeks", "10 – 13 Weeks", "Air-gapped on-premise LLM inference cluster, audit logging & custom evaluation harness."]
    }
  };

  var currentScale = "mvp";
  var currentPace = "standard";

  function updateScopeReadout() {
    if (!estServiceSelect || !estBudgetEl || !estTimelineEl) return;
    var track = estServiceSelect.value || "Web Engineering";
    var matrix = SCOPE_MATRIX[track] || SCOPE_MATRIX["Web Engineering"];
    var row = matrix[currentScale] || matrix.mvp;
    var budget = row[0];
    var timeline = currentPace === "fast" ? row[2] : row[1];
    var note = row[3];
    estBudgetEl.textContent = budget;
    estTimelineEl.textContent = timeline;
    if (estNoteEl) estNoteEl.textContent = note;
    if (estHiddenTopic) estHiddenTopic.value = track;
    if (estHiddenSubject) {
      estHiddenSubject.value = "Scope Estimate: " + track + " (" + currentScale.toUpperCase() + ", " + currentPace + ", " + budget + ")";
    }
  }

  function openEstimateModal(presetTrack) {
    if (!estModal) return;
    lastModalFocus = document.activeElement;
    if (estFormMsg) {
      estFormMsg.style.display = "none";
      estFormMsg.textContent = "";
    }
    if (presetTrack && estServiceSelect) {
      var opts = Array.prototype.slice.call(estServiceSelect.options);
      var match = opts.find(function (o) {
        return o.value.toLowerCase() === String(presetTrack).toLowerCase();
      });
      if (match) {
        estServiceSelect.value = match.value;
      } else if (String(presetTrack).toLowerCase().indexOf("blueprint") !== -1) {
        estServiceSelect.value = "Web Engineering";
      }
    }
    updateScopeReadout();
    if (presetTrack && String(presetTrack).toLowerCase().indexOf("blueprint") !== -1 && estHiddenSubject) {
      estHiddenSubject.value = "Free 5-Day Technical Blueprint: " + (estServiceSelect ? estServiceSelect.value : "Web Engineering");
    }
    if (promoDwellCard) {
      promoDwellCard.classList.remove("is-open");
      promoDwellCard.setAttribute("aria-hidden", "true");
    }
    estModal.classList.add("is-open");
    estModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (navCollapseEl && navCollapseEl.classList.contains("show")) {
      if (window.jQuery && window.jQuery.fn && window.jQuery.fn.collapse) {
        window.jQuery(navCollapseEl).collapse("hide");
      } else {
        navCollapseEl.classList.remove("show");
      }
    }
    window.setTimeout(function () {
      var nameInput = document.getElementById("est-name");
      if (nameInput) nameInput.focus();
    }, 30);
  }

  function closeEstimateModal() {
    if (!estModal || !estModal.classList.contains("is-open")) return;
    estModal.classList.remove("is-open");
    estModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastModalFocus && typeof lastModalFocus.focus === "function") {
      lastModalFocus.focus();
    }
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target && e.target.closest ? e.target.closest("[data-open-estimate]") : null;
    if (!trigger) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    openEstimateModal(trigger.getAttribute("data-open-estimate") || "Web Engineering");
  });

  if (estClose) {
    estClose.addEventListener("click", closeEstimateModal);
  }
  if (estModal) {
    estModal.addEventListener("click", function (e) {
      if (e.target === estModal) closeEstimateModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeEstimateModal();
  });

  if (estServiceSelect) {
    estServiceSelect.addEventListener("change", updateScopeReadout);
  }
  estScaleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      estScaleBtns.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      currentScale = btn.getAttribute("data-scale") || "mvp";
      updateScopeReadout();
    });
  });
  estPaceBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      estPaceBtns.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      currentPace = btn.getAttribute("data-pace") || "standard";
      updateScopeReadout();
    });
  });
  updateScopeReadout();

  if (estForm) {
    estForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameVal = (document.getElementById("est-name").value || "").trim();
      var emailVal = (document.getElementById("est-email").value || "").trim();
      var companyVal = (document.getElementById("est-company").value || "").trim();
      var msgVal = (document.getElementById("est-message").value || "").trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (!nameVal || !emailOk || !msgVal) {
        if (estFormMsg) {
          estFormMsg.className = "alert alert-danger estimate-form-msg";
          estFormMsg.textContent = !emailOk
            ? "Please enter a valid work email address."
            : "Please fill in your name and a brief description of your build.";
          estFormMsg.style.display = "block";
        }
        return;
      }

      var origBtnHtml = estSubmitBtn ? estSubmitBtn.innerHTML : "";
      if (estSubmitBtn) {
        estSubmitBtn.disabled = true;
        estSubmitBtn.textContent = "Submitting Brief...";
      }

      var fullMessage = (companyVal ? "Company / Phone: " + companyVal + "\n\n" : "") + msgVal;
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: estHiddenTopic ? estHiddenTopic.value : "Web Engineering",
          subject: estHiddenSubject ? estHiddenSubject.value : "Scope Estimate Inquiry",
          name: nameVal,
          email: emailVal,
          message: fullMessage,
        }),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Failed");
          return res.json();
        })
        .then(function () {
          if (estFormMsg) {
            estFormMsg.className = "alert alert-success estimate-form-msg";
            estFormMsg.textContent = "Brief received! Our senior architect team will reply within 1 business day.";
            estFormMsg.style.display = "block";
          }
          estForm.reset();
          updateScopeReadout();
        })
        .catch(function () {
          if (estFormMsg) {
            estFormMsg.className = "alert alert-danger estimate-form-msg";
            estFormMsg.textContent = "Unable to submit right now. Please email info@brinotech.net directly.";
            estFormMsg.style.display = "block";
          }
        })
        .finally(function () {
          if (estSubmitBtn) {
            estSubmitBtn.disabled = false;
            estSubmitBtn.innerHTML = origBtnHtml;
          }
        });
    });
  }

  // Dwell-Triggered Consultation Offer (Strict No-Arrival-Popup: >=12s dwell + >=30% scroll)
  if (promoDwellCard && !prefersReducedMotion) {
    var dwellDismissed = false;
    try {
      dwellDismissed = window.sessionStorage.getItem("brino_dwell_dismissed") === "1";
    } catch (_e) {}

    if (promoDwellClose) {
      promoDwellClose.addEventListener("click", function () {
        promoDwellCard.classList.remove("is-open");
        promoDwellCard.setAttribute("aria-hidden", "true");
        dwellDismissed = true;
        try {
          window.sessionStorage.setItem("brino_dwell_dismissed", "1");
        } catch (_e) {}
      });
    }

    if (!dwellDismissed) {
      var minDwellReached = false;
      var shownOnce = false;
      var maybeRevealDwellCard = function () {
        if (shownOnce || dwellDismissed || !minDwellReached) return;
        if (estModal && estModal.classList.contains("is-open")) return;
        var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var ratio = (window.scrollY || window.pageYOffset || 0) / maxScroll;
        if (ratio >= 0.3) {
          shownOnce = true;
          promoDwellCard.classList.add("is-open");
          promoDwellCard.setAttribute("aria-hidden", "false");
        }
      };
      window.setTimeout(function () {
        minDwellReached = true;
        maybeRevealDwellCard();
      }, 12000);
      window.addEventListener("scroll", maybeRevealDwellCard, { passive: true });
    }
  }

  initPageWidgets(false);
  window.addEventListener("load", initOptionalJqueryPlugins, { once: true });
})();
