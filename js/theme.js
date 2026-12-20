import { getItem, setItem } from "./storage.js";

export function initTheme() {
    const themeBtn = document.querySelector("#theme-toggle");

    function applyTheme(dark) {
        document.body.classList.toggle("dark", dark);
        themeBtn.textContent = dark ? "☀" : "☾";
        themeBtn.setAttribute(
            "aria-label",
            dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
        );
        themeBtn.setAttribute("aria-pressed", String(dark));
    }

    applyTheme(getItem("theme") === "dark");

    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        setItem("theme", dark ? "dark" : "light");
    });
}