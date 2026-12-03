/* Online Agency — Interactive UI Script (HTTP & file:// Safe) */
(function () {
  "use strict";

  // 1. Mobile Navigation Drawer + Submenu Toggle
  var menuToggle = document.getElementById("oaMenuToggle");
  var mobileDrawer = document.getElementById("oaMobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      var open = mobileDrawer.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120 && mobileDrawer.classList.contains("is-open")) {
        mobileDrawer.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var subToggle = document.querySelector("[data-oa-mobile-sub-toggle]");
  var mobileSub = document.getElementById("oaMobileServicesSub");
  if (subToggle && mobileSub) {
    subToggle.addEventListener("click", function () {
      var open = mobileSub.classList.toggle("is-open");
      subToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Accessible click toggle for desktop dropdown button
  var desktopDropBtn = document.querySelector("[data-oa-desktop-drop]");
  if (desktopDropBtn) {
    var parentItem = desktopDropBtn.closest(".oa-nav-item");
    desktopDropBtn.addEventListener("click", function (e) {
      if (parentItem) {
        var willOpen = !parentItem.classList.contains("is-dropdown-open");
        if (willOpen) {
          e.preventDefault();
          parentItem.classList.add("is-dropdown-open");
          desktopDropBtn.setAttribute("aria-expanded", "true");
        }
      }
    });
    document.addEventListener("click", function (e) {
      if (parentItem && !parentItem.contains(e.target)) {
        parentItem.classList.remove("is-dropdown-open");
        desktopDropBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. FAQ Accordion (Analytics & Reporting)
  document.querySelectorAll(".oa-faq-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".oa-faq-item");
      if (!item) return;
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // 3. Portfolio / Blog Modal Reader
  var modalBackdrop = document.getElementById("oaModalBackdrop");
  var modalTitle = document.getElementById("oaModalTitle");
  var modalBody = document.getElementById("oaModalBody");
  var modalClose = document.getElementById("oaModalClose");

  function openModal(title, html) {
    if (!modalBackdrop || !modalTitle || !modalBody) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("is-open");
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.querySelectorAll("[data-oa-modal-title]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var t = btn.getAttribute("data-oa-modal-title") || "";
      var b = btn.getAttribute("data-oa-modal-body") || "";
      openModal(t, b);
    });
  });

  // 4. Contact & Newsletter Forms
  document.querySelectorAll("[data-oa-contact-form]").forEach(function (form) {
    var statusEl = form.querySelector("[data-oa-status]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]') || {}).value || "";
      var phone = (form.querySelector('[name="phone"]') || {}).value || "";
      var email = (form.querySelector('[name="email"]') || {}).value || "";
      var msg = (form.querySelector('[name="message"]') || {}).value || "";

      if (!name.trim() || !phone.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        if (statusEl) {
          statusEl.className = "oa-form-status is-error";
          statusEl.textContent = "Please fill in your name, phone number, and a valid email address.";
        }
        return;
      }

      if (statusEl) {
        statusEl.className = "oa-form-status is-success";
        statusEl.innerHTML =
          'Thank you, <strong>' +
          name.trim().replace(/</g, "&lt;") +
          '</strong>. We received your inquiry — you can also email <a href="mailto:help.online.agency@gmail.com?subject=' +
          encodeURIComponent("Inquiry from " + name.trim()) +
          "&body=" +
          encodeURIComponent("Name: " + name + "\nPhone: " + phone + "\nEmail: " + email + "\nMessage: " + msg) +
          '" style="text-decoration:underline;color:#065F46;">help.online.agency@gmail.com</a>.';
      }
      form.reset();
    });
  });

  document.querySelectorAll("[data-oa-newsletter-form]").forEach(function (form) {
    var statusEl = document.getElementById("oaNewsletterStatus");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var emailInput = form.querySelector('input[type="email"]');
      var email = emailInput ? emailInput.value.trim() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (statusEl) {
          statusEl.className = "oa-form-status is-error";
          statusEl.textContent = "Please enter a valid email address to subscribe.";
        }
        return;
      }
      if (statusEl) {
        statusEl.className = "oa-form-status is-success";
        statusEl.textContent = "Subscribed! Thank you for joining Online Agency updates (" + email + ").";
      }
      form.reset();
    });
  });
})();
