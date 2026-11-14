document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
});

function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const storedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  document.documentElement.classList.toggle(
    "dark",
    storedTheme === "dark" || (!storedTheme && prefersDark)
  );
  updateThemeIcon();

  themeToggle?.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeIcon();
  });
}

function updateThemeIcon() {
  const isDark = document.documentElement.classList.contains("dark");
  document.getElementById("moon-icon")?.classList.toggle("hidden", isDark);
  document.getElementById("sun-icon")?.classList.toggle("hidden", !isDark);
}

function initMobileMenu() {
  const button = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-nav");
  if (!button || !menu) return;

  button.addEventListener("click", () => {
    const isOpen = !menu.classList.toggle("hidden");
    button.setAttribute("aria-expanded", String(isOpen));
  });
}
