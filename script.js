"use strict";

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

// Read real server modification dates, never the visitor's current time.
const lastUpdated = document.querySelector("#last-updated");
if (lastUpdated && /^https?:$/.test(location.protocol)) {
  const pageUrl = new URL(location.href);
  pageUrl.hash = "";
  const resources = new Set([pageUrl.href]);
  const assetExtension = /\.(?:html?|css|js|pdf|bib|png|jpe?g|svg|webp|avif|gif|ico|woff2?)$/i;

  for (const element of document.querySelectorAll("[src], [href]")) {
    const reference = element.getAttribute("src") || element.getAttribute("href");
    if (!reference) continue;
    const url = new URL(reference, document.baseURI);
    url.hash = "";
    if (url.origin === pageUrl.origin && assetExtension.test(url.pathname)) {
      resources.add(url.href);
    }
  }

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  let checking = false;

  async function updateLastModified() {
    if (checking) return;
    checking = true;
    try {
      const dates = await Promise.all([...resources].map(async (url) => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        try {
          const response = await fetch(url, {
            method: "HEAD", cache: "no-cache", signal: controller.signal,
          });
          if (!response.ok) return null;
          const modified = Date.parse(response.headers.get("Last-Modified") || "");
          return Number.isFinite(modified) ? modified : null;
        } catch {
          return null;
        } finally {
          clearTimeout(timeout);
        }
      }));
      const knownDates = dates.filter((date) => date !== null);
      if (!knownDates.length) return;
      const latest = new Date(Math.max(...knownDates));
      const parts = Object.fromEntries(formatter.formatToParts(latest).map(({ type, value }) => [type, value]));
      lastUpdated.dateTime = latest.toISOString();
      lastUpdated.textContent = `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
      lastUpdated.parentElement.hidden = false;
    } finally {
      checking = false;
    }
  }

  updateLastModified();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") updateLastModified();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) updateLastModified();
  });
}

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
