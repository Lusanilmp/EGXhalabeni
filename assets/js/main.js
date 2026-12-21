/* EGX Protection — site scripts (Apex Technical Solutions) */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  // Sticky header shadow + back-to-top button
  var header = document.querySelector(".header");
  var toTop = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav() {
    document.body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeNav(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) closeNav(); });
  }

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Services page: highlight current division in sub-navigation
  var subLinks = document.querySelectorAll(".service-nav a");
  if (subLinks.length && "IntersectionObserver" in window) {
    var map = {};
    subLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          subLinks.forEach(function (a) { a.classList.remove("is-active"); });
          map[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Assessment request form
  var form = document.getElementById("assessment-form");
  if (form) {
    var status = form.querySelector(".form-status");
    var params = new URLSearchParams(window.location.search);
    var svc = params.get("service");
    if (svc) {
      var sel = form.querySelector("#service");
      if (sel) Array.prototype.forEach.call(sel.options, function (o) { if (o.value === svc) sel.value = svc; });
    }

    function setError(field, msg) {
      var wrap = field.closest(".field");
      if (!wrap) return;
      wrap.classList.toggle("has-error", !!msg);
      var err = wrap.querySelector(".err");
      if (err) err.textContent = msg || "";
    }

    function validate() {
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (f) {
        var msg = "";
        if (f.type === "checkbox") { if (!f.checked) msg = "Please give consent so we can respond."; }
        else if (!f.value.trim()) msg = "This field is required.";
        else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim())) msg = "Please enter a valid email address.";
        else if (f.type === "tel" && f.value.replace(/\D/g, "").length < 9) msg = "Please enter a valid phone number.";
        if (f.type !== "checkbox") setError(f, msg);
        else if (msg) { status.className = "form-status bad"; status.textContent = msg; }
        if (msg) ok = false;
      });
      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      status.textContent = "";
      if (form.querySelector(".hp input").value) return; // spam trap
      if (!validate()) return;

      var data = new FormData(form);
      var endpoint = form.getAttribute("data-endpoint");
      var btn = form.querySelector("button[type=submit]");

      if (endpoint) {
        btn.disabled = true;
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("bad");
            form.reset();
            status.className = "form-status ok";
            status.textContent = "Thank you. Your request has been sent and our team will contact you shortly.";
          })
          .catch(function () {
            status.className = "form-status bad";
            status.textContent = "Sorry, the message could not be sent. Please call 072 207 5590 or email info@egxprotection.com.";
          })
          .finally(function () { btn.disabled = false; });
        return;
      }

      // No form endpoint configured: open the visitor's email app with the details filled in
      var body = [
        "Name: " + data.get("name"),
        "Company: " + (data.get("company") || "-"),
        "Phone: " + data.get("phone"),
        "Email: " + data.get("email"),
        "Service: " + data.get("service"),
        "Location: " + (data.get("location") || "-"),
        "",
        data.get("message")
      ].join("\n");
      var subject = "Security assessment request: " + data.get("service");
      window.location.href = "mailto:info@egxprotection.com?cc=admin@egxprotection.com&subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.className = "form-status ok";
      status.textContent = "Your email app has opened with your request. Please press send to submit it.";
    });

    form.querySelectorAll("input, select, textarea").forEach(function (f) {
      f.addEventListener("input", function () { setError(f, ""); });
    });
  }
})();
