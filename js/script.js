(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------------- Header on scroll ---------------- */
  var header = document.getElementById("siteHeader");
  function onScrollHeader() {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------------- Mobile menu ---------------- */
  var hamburger = document.getElementById("hamburger");
  var mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    hamburger.classList.remove("open");
    mobileNav.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  hamburger.addEventListener("click", function () {
    var isOpen = mobileNav.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMobileNav);
  });

  /* ---------------- Reveal on scroll ---------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------- Animated counter ---------------- */
  var counterEl = document.querySelector("[data-counter]");
  if (counterEl && "IntersectionObserver" in window) {
    var counted = false;
    var counterIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !counted) {
            counted = true;
            animateCounter(counterEl, parseInt(counterEl.dataset.target, 10));
            counterIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counterIO.observe(counterEl);
  }

  function animateCounter(el, target) {
    var duration = 1400;
    var start = performance.now();
    function tick(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- Before / after compare slider ---------------- */
  var compare = document.getElementById("compareSlider");
  var beforeWrap = document.getElementById("compareBeforeWrap");
  var handle = document.getElementById("compareHandle");

  if (compare && beforeWrap && handle) {
    function setCompareWidth(px) {
      var rect = compare.getBoundingClientRect();
      compare.querySelector(".compare-before-wrap img").style.width = rect.width + "px";
    }
    setCompareWidth();
    window.addEventListener("resize", setCompareWidth);

    function setPosition(clientX) {
      var rect = compare.getBoundingClientRect();
      var x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
      var percent = (x / rect.width) * 100;
      beforeWrap.style.width = percent + "%";
      handle.style.left = percent + "%";
    }

    var dragging = false;

    compare.addEventListener("pointerdown", function (e) {
      dragging = true;
      setPosition(e.clientX);
      compare.setPointerCapture(e.pointerId);
    });
    compare.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      setPosition(e.clientX);
    });
    compare.addEventListener("pointerup", function () { dragging = false; });
    compare.addEventListener("pointerleave", function () { dragging = false; });

    /* keyboard accessibility */
    handle.setAttribute("tabindex", "0");
    handle.setAttribute("role", "slider");
    handle.setAttribute("aria-label", "Comparar antes e depois");
    handle.setAttribute("aria-valuemin", "0");
    handle.setAttribute("aria-valuemax", "100");
    handle.setAttribute("aria-valuenow", "50");
    handle.addEventListener("keydown", function (e) {
      var rect = compare.getBoundingClientRect();
      var current = parseFloat(beforeWrap.style.width) || 50;
      var step = 4;
      if (e.key === "ArrowLeft") current = Math.max(0, current - step);
      else if (e.key === "ArrowRight") current = Math.min(100, current + step);
      else return;
      e.preventDefault();
      beforeWrap.style.width = current + "%";
      handle.style.left = current + "%";
      handle.setAttribute("aria-valuenow", String(Math.round(current)));
    });
  }

  /* ---------------- Smooth close mobile nav on resize to desktop ---------------- */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) closeMobileNav();
  });
})();
