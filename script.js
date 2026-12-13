const root = document.documentElement;
const languageButton = document.querySelector("#language-toggle");
const languageLabel = document.querySelector("#language-label");
const themeButton = document.querySelector("#theme-toggle");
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

function setLanguage(nextLanguage) {
  language = nextLanguage;
  root.lang = language;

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

yearLabel.textContent = String(new Date().getFullYear());
setLanguage(language);
setTheme(theme);
