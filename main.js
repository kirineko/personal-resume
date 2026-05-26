/**
 * 深色/浅色模式切换
 * - 在 <html> 上切换 data-theme 属性
 * - 更新按钮图标
 * - 将偏好保存到 localStorage
 */

(function () {
  "use strict";

  const STORAGE_KEY = "theme-preference";
  const THEMES = {
    LIGHT: "light",
    DARK: "dark",
  };

  const toggleButton = document.getElementById("themeToggle");
  const iconEl = toggleButton.querySelector(".theme-toggle__icon");

  // ---------- 读取已保存的主题 ----------
  function getSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  // ---------- 保存主题偏好 ----------
  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // 存储不可用时静默失败
    }
  }

  // ---------- 应用主题 ----------
  function applyTheme(theme) {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);

    // 更新图标：深色模式显示☀️，浅色模式显示🌙
    if (iconEl) {
      iconEl.textContent = theme === THEMES.DARK ? "☀️" : "🌙";
    }

    // 更新按钮 aria-label
    const label =
      theme === THEMES.DARK ? "切换到浅色模式" : "切换到深色模式";
    toggleButton.setAttribute("aria-label", label);
  }

  // ---------- 切换主题 ----------
  function toggleTheme() {
    const root = document.documentElement;
    const current = root.getAttribute("data-theme") || THEMES.LIGHT;
    const next = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
    applyTheme(next);
    saveTheme(next);
  }

  // ---------- 初始化 ----------
  function init() {
    if (!toggleButton) return;

    // 优先使用已保存的偏好，其次跟随系统，最后使用 HTML 默认值
    const saved = getSavedTheme();
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    let theme;

    if (saved && (saved === THEMES.LIGHT || saved === THEMES.DARK)) {
      theme = saved;
    } else {
      theme = prefersDark ? THEMES.DARK : THEMES.LIGHT;
    }

    applyTheme(theme);

    // 绑定点击事件
    toggleButton.addEventListener("click", toggleTheme);
  }

  // 等 DOM 解析完成后初始化
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
