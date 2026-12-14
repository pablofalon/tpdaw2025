'use strict';
var THEME_STORAGE_KEY = 'minesweeperTheme';
var themeButtonElement;
function loadTheme() {
    try {
        return localStorage.getItem(THEME_STORAGE_KEY);
    } catch (error) {
        return null;
    }
}
function saveTheme(theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        return;
    }
}
function applyTheme(isDark) {
    document.body.classList.toggle('dark-theme', isDark);
    themeButtonElement.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
}
function handleThemeButtonClick() {
    var isDark = !document.body.classList.contains('dark-theme');
    applyTheme(isDark);
    saveTheme(isDark ? 'dark' : 'light');
}
function initializeTheme() {
    themeButtonElement = document.getElementById('theme-button');
    applyTheme(loadTheme() === 'dark');
    themeButtonElement.addEventListener('click', handleThemeButtonClick);
}
document.addEventListener('DOMContentLoaded', initializeTheme);
