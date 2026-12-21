import React, { useState, useEffect } from "react";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 420);
    };
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 h-11 w-11 border border-[var(--border-strong)] bg-[var(--surface-1)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] text-[var(--text-primary)] flex items-center justify-center transition-colors duration-200 cursor-pointer [animation:fadeIn_0.2s_ease]"
    >
      <FiArrowUp size={17} />
    </button>
  );
};

export default ScrollToTop;
