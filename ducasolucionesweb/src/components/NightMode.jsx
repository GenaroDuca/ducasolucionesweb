import React, { useContext } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { ThemeContext } from "../context/ThemeContext";

const NightMode = () => {
  const { isDark, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
      className="h-9 w-9 flex items-center justify-center border border-[var(--border-color)] bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] transition-colors duration-200 cursor-pointer"
    >
      {isDark ? <FiSun size={15} /> : <FiMoon size={15} />}
    </button>
  );
};

export default NightMode;
