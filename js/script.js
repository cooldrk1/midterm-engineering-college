(() => {
  "use strict";
  const setStatus = (element, message, type) => {
    if (!element) return;
    element.textContent = message;
    element.className = "form-status show " + type;
  };
  const clearStatus = element => {
    if (!element) return;
    element.textContent = "";
    element.className = "form-status";
  };

  // Mobile navigation: the expanded menu overlays the page, so close it when
  // keyboard focus leaves the navbar or when Escape is pressed inside it.
  const nav = document.querySelector(".site-nav");
  const menu = document.getElementById("mainNavigation");
  const toggler = nav ? nav.querySelector(".navbar-toggler") : null;
  if (nav && menu && toggler && window.bootstrap) {
    const menuIsOpenOverlay = () =>
      menu.classList.contains("show") && getComputedStyle(toggler).display !== "none";
    const closeMenu = () => window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    nav.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuIsOpenOverlay()) {
        closeMenu();
        toggler.focus();
      }
    });
    nav.addEventListener("focusout", event => {
      if (menuIsOpenOverlay() && event.relatedTarget && !nav.contains(event.relatedTarget)) closeMenu();
    });
  }

  // Extra interaction 1: filter program cards by their data-category.
  // Extra interaction 2: filter student-life updates by data-news-category.
  const setupFilter = (buttonSelector, itemSelector, buttonDataKey, itemDataKey) => {
    const buttons = document.querySelectorAll(buttonSelector);
    const items = document.querySelectorAll(itemSelector);
    if (!buttons.length || !items.length) return;
    buttons.forEach(button => button.addEventListener("click", () => {
      const selected = button.dataset[buttonDataKey];
      buttons.forEach(candidate => {
        const active = candidate === button;
        candidate.classList.toggle("active", active);
        candidate.setAttribute("aria-pressed", String(active));
      });
      items.forEach(item => {
        item.hidden = selected !== "all" && item.dataset[itemDataKey] !== selected;
      });
    }));
  };
  setupFilter("[data-program-filter]", ".program-item", "programFilter", "category");
  setupFilter("[data-news-filter]", ".news-item", "newsFilter", "newsCategory");

  // ---------- Accessible form validation helpers ----------
  const tokens = element => (element.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
  const addDescribedBy = (element, id) => {
    const list = tokens(element);
    if (!list.includes(id)) list.push(id);
    element.setAttribute("aria-describedby", list.join(" "));
  };
  const removeDescribedBy = (element, id) => {
    const list = tokens(element).filter(token => token !== id);
    if (list.length) element.setAttribute("aria-describedby", list.join(" "));
    else element.removeAttribute("aria-describedby");
  };
  const isBlank = field => field.value.trim() === "";

  // A check describes one question in the form:
  //   focusId     - control that receives focus from the error summary
  //   errorId     - element that holds the inline error text
  //   describe    - elements that get the error id added to aria-describedby
  //   invalid     - elements that get aria-invalid="true" and the .is-invalid class
  //   validate()  - returns "" when valid, otherwise a specific, actionable message
  const applyResult = (check, message) => {
    const errorElement = document.getElementById(check.errorId);
    if (errorElement) errorElement.textContent = message;
    check.invalid.forEach(element => {
      element.classList.toggle("is-invalid", Boolean(message));
      if (message) element.setAttribute("aria-invalid", "true");
      else element.removeAttribute("aria-invalid");
    });
    check.describe.forEach(element => {
      if (message) addDescribedBy(element, check.errorId);
      else removeDescribedBy(element, check.errorId);
    });
    check.hasError = Boolean(message);
  };

  const renderSummary = (summary, failures, moveFocus) => {
    if (!summary) return;
    if (!failures.length) {
      summary.hidden = true;
      return;
    }
    const title = summary.querySelector(".error-summary-title");
    const list = summary.querySelector(".error-summary-list");
    title.textContent = failures.length === 1
      ? "There is 1 problem with this form"
      : `There are ${failures.length} problems with this form`;
    list.replaceChildren(...failures.map(({ check, message }) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + check.focusId;
      link.textContent = message;
      item.append(link);
      return item;
    }));
    summary.hidden = false;
    if (moveFocus) summary.focus();
  };

  const setupAccessibleForm = ({ form, status, summary, checks, beforeValidate, successMessage }) => {
    if (!form) return;
    const run = list => list.map(check => {
      const message = check.validate();
      applyResult(check, message);
      return { check, message };
    }).filter(result => result.message);

    // Error summary links move focus to the control, keeping its label in view.
    if (summary) {
      summary.addEventListener("click", event => {
        const link = event.target.closest("a[href^='#']");
        if (!link) return;
        const target = document.getElementById(link.getAttribute("href").slice(1));
        if (!target) return;
        event.preventDefault();
        const container = target.closest("fieldset, .col-12, .col-md-6") || target;
        container.scrollIntoView({ block: "start" });
        target.focus({ preventScroll: true });
      });
    }

    // After a failed submit, re-check only the questions that currently show an
    // error, so messages disappear as soon as they are fixed. Fields the user
    // has not reached yet are never validated early.
    const recheck = () => {
      if (!checks.some(check => check.hasError)) return;
      run(checks.filter(check => check.hasError));
      if (summary && !summary.hidden) {
        renderSummary(summary, checks.filter(check => check.hasError).map(check => ({
          check,
          message: document.getElementById(check.errorId).textContent
        })), false);
      }
    };
    form.addEventListener("input", recheck);
    form.addEventListener("change", recheck);

    form.addEventListener("submit", event => {
      event.preventDefault();
      if (beforeValidate && beforeValidate() === false) return;
      const failures = run(checks);
      if (failures.length) {
        clearStatus(status);
        if (summary) renderSummary(summary, failures, true);
        else document.getElementById(failures[0].check.focusId)?.focus();
        return;
      }
      renderSummary(summary, [], false);
      form.reset();
      checks.forEach(check => applyResult(check, ""));
      setStatus(status, successMessage, "success");
    });
  };

  const fieldCheck = (id, validate) => {
    const field = document.getElementById(id);
    return {
      focusId: id,
      errorId: id + "-error",
      describe: field ? [field] : [],
      invalid: field ? [field] : [],
      validate: () => (field ? validate(field) : "")
    };
  };

  // ---------- Contact form ----------
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const contactStatus = document.getElementById("contactStatus");
    setupAccessibleForm({
      form: contactForm,
      status: contactStatus,
      summary: document.getElementById("contactErrorSummary"),
      successMessage: "Thank you! Your message passed the demo validation. It has not been sent to an inbox.",
      beforeValidate: () => {
        const honeypot = document.getElementById("contactWebsite");
        if (honeypot && honeypot.value.trim() !== "") {
          setStatus(contactStatus, "Your message could not be processed.", "error");
          return false;
        }
        return true;
      },
      checks: [
        fieldCheck("contactName", field => (isBlank(field) ? "Enter your full name." : "")),
        fieldCheck("contactEmail", field => {
          if (isBlank(field)) return "Enter your email address.";
          if (field.validity.typeMismatch) return "Enter an email address in the format name@example.com.";
          return "";
        }),
        fieldCheck("contactSubject", field => (isBlank(field) ? "Enter a subject for your message." : "")),
        fieldCheck("contactMessage", field => (isBlank(field) ? "Enter your message." : ""))
      ]
    });
  }

  // ---------- Registration form ----------
  const registrationForm = document.getElementById("registrationForm");
  if (registrationForm) {
    const intakeDate = document.getElementById("intakeDate");
    if (intakeDate) {
      const now = new Date();
      const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      intakeDate.min = localToday;
    }
    const password = document.getElementById("password");
    const studyModeGroup = document.getElementById("studyModeGroup");
    const studyModeRadios = Array.from(registrationForm.querySelectorAll('input[name="studyMode"]'));

    setupAccessibleForm({
      form: registrationForm,
      status: document.getElementById("registrationStatus"),
      summary: document.getElementById("registrationErrorSummary"),
      successMessage: "Registration interest validated successfully! This is a demonstration only: no information or password has been sent or saved.",
      checks: [
        fieldCheck("fullName", field => {
          if (isBlank(field)) return "Enter your full name.";
          if (field.value.trim().length < 2) return "Full name must be at least 2 characters.";
          return "";
        }),
        fieldCheck("regEmail", field => {
          if (isBlank(field)) return "Enter your email address.";
          if (field.validity.typeMismatch) return "Enter an email address in the format name@example.com.";
          return "";
        }),
        fieldCheck("regPhone", field => {
          if (isBlank(field)) return "Enter your phone number.";
          if (field.validity.patternMismatch) return "Enter a phone number using only digits, spaces, +, - or brackets (7–20 characters).";
          return "";
        }),
        fieldCheck("desiredProgram", field => (field.value === "" ? "Choose your desired program." : "")),
        {
          focusId: studyModeRadios[0] ? studyModeRadios[0].id : "studyModeGroup",
          errorId: "studyModeError",
          describe: studyModeGroup ? [studyModeGroup, ...studyModeRadios] : studyModeRadios,
          invalid: studyModeGroup ? [studyModeGroup] : [],
          validate: () => (studyModeRadios.some(radio => radio.checked) ? "" : "Choose a study mode: full-time, part-time or flexible.")
        },
        fieldCheck("intakeDate", field => {
          if (field.validity.badInput) return "Enter a real intake date.";
          if (isBlank(field)) return "Enter your intended intake date.";
          if (field.validity.rangeUnderflow) return "Choose today or a future intake date.";
          return "";
        }),
        fieldCheck("password", field => {
          if (field.value === "") return "Create a demo password.";
          if (field.value.length < 8 || !/\d/.test(field.value)) return "Use at least 8 characters and include a number in your password.";
          return "";
        }),
        fieldCheck("confirmPassword", field => {
          if (field.value === "") return "Confirm your password.";
          if (field.value !== password.value) return "Passwords do not match. Enter the same password again.";
          return "";
        }),
        {
          focusId: "terms",
          errorId: "termsError",
          describe: [document.getElementById("terms")],
          invalid: [document.getElementById("terms")],
          validate: () => (document.getElementById("terms").checked ? "" : "Agree to the application terms and privacy notice to continue.")
        }
      ]
    });
  }
})();
