"use strict";

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

// Navigation is progressively enhanced; all content also works without JS.
const sectionLinks = [...document.querySelectorAll('nav a[href^="#"]')];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of sectionLinks) {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
  document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
}

const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector("#copy-status");
if (copyButton && copyStatus && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  let resetTimer;
  copyButton.addEventListener("click", async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText("caimuhe@stu.pku.edu.cn");
      copyButton.textContent = "Copied";
      copyStatus.textContent = "Email address copied to clipboard.";
    } catch {
      copyButton.textContent = "Select email to copy";
      copyStatus.textContent = "Could not copy automatically. You can select and copy the email address above.";
    }
    resetTimer = setTimeout(() => { copyButton.textContent = "Copy email"; }, 2500);
  });
}
