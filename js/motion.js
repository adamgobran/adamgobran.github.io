/* motion.js - all animation (GSAP + ScrollTrigger + Lenis, stored in /vendor).
   Rules followed here:
   - Content is visible by default. CSS hides reveal targets ONLY while
     <html class="motion"> is set; if anything fails below, that class is
     removed and everything simply shows.
   - Only transform and opacity are animated.
   - Nothing runs when the visitor prefers reduced motion. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Spotlight on cards follows the mouse (pure CSS variables, no library). */
  if (finePointer) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  function bail() {
    root.classList.remove("motion", "has-intro");
    var intro = document.querySelector(".intro");
    if (intro) intro.remove();
  }

  if (reduce || !window.gsap || !window.ScrollTrigger) { bail(); return; }

  try { init(); } catch (err) { console.error("motion.js:", err); bail(); }
  window.__motionReady = true;

  function init() {
    var gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    /* ---- Smooth scrolling (Lenis) --------------------------------------- */
    if (window.Lenis) {
      var lenis = new window.Lenis({ lerp: 0.1, anchors: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    /* ---- Text splitting -------------------------------------------------- */
    // Wrap every word of an element in .w > .wi (masked slide-up reveal).
    function splitWords(el) {
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
              var w = document.createElement("span"); w.className = "w"; w.setAttribute("aria-hidden", "true");
              var wi = document.createElement("span"); wi.className = "wi"; wi.textContent = part;
              w.appendChild(wi); frag.appendChild(w);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1) walk(n);
        });
      })(el);
    }
    // Hero name: one span per letter (kinetic typography), words kept unbreakable.
    function splitChars(el) {
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
              var word = document.createElement("span");
              word.style.cssText = "display:inline-block;white-space:nowrap"; word.setAttribute("aria-hidden", "true");
              part.split("").forEach(function (c) {
                var clip = document.createElement("span"); clip.className = "clip";
                var ch = document.createElement("span"); ch.className = "ch"; ch.textContent = c;
                clip.appendChild(ch); word.appendChild(clip);
              });
              frag.appendChild(word);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1) walk(n);
        });
      })(el);
    }
    var heroTitle = document.querySelector(".hero-title");
    if (heroTitle) splitChars(heroTitle);
    var pageTitles = document.querySelectorAll(".page-title");
    pageTitles.forEach(splitWords);

    /* ---- Entrance: hero or page title ------------------------------------ */
    function enter(delay) {
      var tl = gsap.timeline({ delay: delay || 0, defaults: { ease: "expo.out" } });
      if (heroTitle) {
        tl.to(heroTitle.querySelectorAll(".ch"), { y: 0, rotate: 0, duration: 1.1, stagger: 0.035 }, 0)
          .call(function () { heroTitle.classList.add("is-in"); }, null, 1.6);
      }
      pageTitles.forEach(function (t) {
        tl.to(t.querySelectorAll(".wi"), { y: 0, duration: 1.1, stagger: 0.09 }, 0)
          .call(function () { t.classList.add("is-in"); }, null, 1.4);
      });
      var items = gsap.utils.toArray("[data-hero]");
      if (items.length) {
        tl.to(items, {
          opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.09,
          onComplete: function () { items.forEach(function (i) { i.classList.add("is-in"); gsap.set(i, { clearProps: "transform,opacity" }); }); }
        }, 0.15);
      }
    }
    // set the starting pose of hero letters (CSS hides them, GSAP owns the motion)
    if (heroTitle) gsap.set(heroTitle.querySelectorAll(".ch"), { y: "115%", rotate: 5 });
    if (pageTitles.length) gsap.set(document.querySelectorAll(".page-title .wi"), { y: "115%" });
    if (document.querySelector("[data-hero]")) gsap.set("[data-hero]", { opacity: 0, y: 24 });
    if (document.querySelector("[data-hero='scale']")) gsap.set("[data-hero='scale']", { y: 0, scale: 0.88 });
    gsap.set("[data-hero='text']", { opacity: 1 });

    /* ---- Intro (home, first visit of the session, skippable) -------------- */
    var intro = document.querySelector(".intro");
    if (intro && root.classList.contains("has-intro")) {
      var done = false;
      var finish = function () {
        if (done) return; done = true;
        tl.kill();
        gsap.to(intro, {
          yPercent: -100, duration: 0.55, ease: "power4.inOut",
          onComplete: function () { intro.remove(); root.classList.remove("has-intro"); }
        });
        enter(0.25);
      };
      var tl = gsap.timeline({ onComplete: finish });
      tl.from(".intro-mark", { yPercent: 40, opacity: 0, duration: 0.45, ease: "expo.out" })
        .to(".intro-bar i", { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 0.1);
      intro.addEventListener("click", finish);
      document.addEventListener("keydown", finish, { once: true });
      var skip = intro.querySelector(".intro-skip");
      if (skip) skip.focus({ preventScroll: true });
    } else {
      enter(root.classList.contains("pt-in") ? 0.45 : 0.05);
    }

    /* ---- Scroll reveals (batched, staggered) ----------------------------- */
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 92%", once: true,
      onEnter: function (batch) {
        gsap.to(batch, {
          opacity: 1, y: 0, scale: 1, scaleX: 1, duration: 0.95, ease: "expo.out", stagger: 0.09, overwrite: true,
          onComplete: function () {
            // hand control back to CSS so hover effects keep working
            batch.forEach(function (el) { el.classList.add("is-in"); gsap.set(el, { clearProps: "transform,opacity" }); });
          }
        });
      }
    });

    /* ---- Parallax (sparingly: hero portrait only) ------------------------ */
    gsap.utils.toArray("[data-parallax]").forEach(function (el) {
      var v = parseFloat(el.getAttribute("data-parallax")) * 60;
      gsap.fromTo(el, { y: v }, { y: -v, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* ---- Education timeline line draws as you scroll --------------------- */
    var line = document.querySelector(".timeline-line i");
    if (line) {
      gsap.to(line, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 65%", end: "bottom 70%", scrub: true } });
    }

    /* ---- Desktop only: custom cursor ring + magnetic buttons ------------- */
    if (finePointer) {
      var ring = document.createElement("div");
      ring.className = "cursor"; ring.setAttribute("aria-hidden", "true");
      document.body.appendChild(ring);
      var qx = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
      var qy = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });
      window.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        ring.classList.add("is-on"); qx(e.clientX); qy(e.clientY);
        ring.classList.toggle("is-hover", !!e.target.closest("a, button, input, textarea, .card"));
      }, { passive: true });
      document.documentElement.addEventListener("mouseleave", function () { ring.classList.remove("is-on"); });
      window.addEventListener("pointerdown", function () { ring.classList.add("is-down"); });
      window.addEventListener("pointerup", function () { ring.classList.remove("is-down"); });

      document.querySelectorAll(".btn, .icon-btn").forEach(function (el) {
        var mx = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        var my = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect();
          mx((e.clientX - (r.left + r.width / 2)) * 0.28);
          my((e.clientY - (r.top + r.height / 2)) * 0.4);
        });
        el.addEventListener("pointerleave", function () { mx(0); my(0); });
      });
    }

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
})();
