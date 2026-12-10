"use client";
import { useState, useEffect } from "react";

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains("dark"));
    }, []);

    const toggleTheme = () => {
        const next = !isDark;
        document.documentElement.classList.toggle("dark", next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch (e) { }
        setIsDark(next);
    };

    return (
        <button
            className="fixed top-4 right-4 z-[60] flex items-center justify-center w-10 h-10 rounded-full border border-black/[.08] dark:border-white/[.145] bg-white dark:bg-black text-xl leading-none"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
            {isDark ? "\u2600\uFE0E" : "\u263D"}
        </button>
    );
}