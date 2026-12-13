const root = document.documentElement;
const languageButton = document.querySelector("#language-toggle");
const languageLabel = document.querySelector("#language-label");
const themeButton = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const mainNavigation = document.querySelector("#main-navigation");
const screenshotsSection = document.querySelector("#screenshots");
const scrollTopButton = document.querySelector("#scroll-to-top");
const yearLabel = document.querySelector("#year");

function getPreference(key, allowedValues, fallback) {
  try {
    const savedValue = window.localStorage.getItem(key);
    return allowedValues.includes(savedValue) ? savedValue : fallback;
  } catch {
    return fallback;
  }
}

let language = getPreference("ka-kur-language", ["kha", "en"], "kha");
let theme = getPreference("ka-kur-theme-v2", ["dark", "light"], "light");

function setMenuOpen(isOpen) {
  document.querySelector(".site-header").classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen
      ? language === "kha" ? "Pynkhluid ia ka menu" : "Close menu"
      : language === "kha" ? "Plie ia ka menu" : "Open menu"
  );
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  root.lang = language;
  setMenuOpen(false);
  mainNavigation.setAttribute(
    "aria-label",
    language === "kha" ? "Menu ba kongsan" : "Main navigation"
  );

  document.querySelectorAll("[data-lang]").forEach((element) => {
    element.hidden = element.dataset.lang !== language;
  });

  const nextLanguageLabel = language === "kha" ? "EN" : "KH";
  languageLabel.textContent = nextLanguageLabel;
  languageButton.setAttribute(
    "aria-label",
    language === "kha" ? "Switch to English" : "Switch to Khasi"
  );
  document.title = language === "kha"
    ? "Ka Kur App — Tipkur Tipkha"
    : "Ka Kur App — Know Your Clan, Keep Your Roots Alive";

  try {
    window.localStorage.setItem("ka-kur-language", language);
  } catch {
    // Language switching remains available when storage is disabled.
  }
}

function setTheme(nextTheme) {
  theme = nextTheme;
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#090e0c" : "#f5f7f3";
  themeButton.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );

  try {
    window.localStorage.setItem("ka-kur-theme-v2", theme);
  } catch {
    // Theme switching remains available when storage is disabled.
  }
}

languageButton.addEventListener("click", () => {
  setLanguage(language === "kha" ? "en" : "kha");
});

themeButton.addEventListener("click", () => {
  setTheme(theme === "dark" ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

mainNavigation.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

function updateScrollTopVisibility() {
  scrollTopButton.hidden = screenshotsSection.getBoundingClientRect().bottom > 0;
}

window.addEventListener("scroll", updateScrollTopVisibility, { passive: true });
scrollTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth"
  });
});

yearLabel.textContent = String(new Date().getFullYear());
setLanguage(language);
setTheme(theme);
updateScrollTopVisibility();
