import React, { useState, useEffect, useCallback } from "react";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";

const GLOW_PRESETS = {
  emerald:
    "radial-gradient(circle at 75% 28%, rgba(16, 185, 129, 0.22), transparent 58%)",
  violet:
    "radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.26), transparent 60%)",
  amber:
    "radial-gradient(circle at 75% 70%, rgba(245, 158, 11, 0.18), transparent 58%)",
  cyan:
    "radial-gradient(circle at 72% 32%, rgba(56, 189, 248, 0.2), transparent 58%)",
};

const Project = ({
  img,
  indexLabel,
  category,
  metric,
  title,
  subtitle,
  description,
  techs = [],
  link,
  featured = false,
  glow = "violet",
}) => {
  const { t } = useTranslation();
  const images = (Array.isArray(img) ? img : [img]).slice(0, 4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Gentle auto-carousel when modal is closed
  useEffect(() => {
    if (images.length <= 1 || isModalOpen) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length, isModalOpen]);

  const nextImage = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setCurrentIndex((prev) => (prev + 1) % images.length);
    },
    [images.length],
  );

  const prevImage = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    },
    [images.length],
  );

  // Lock body scroll & keyboard navigation when lightbox is open
  useEffect(() => {
    if (!isModalOpen) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isModalOpen, nextImage, prevImage]);

  const glowStyle = GLOW_PRESETS[glow] || GLOW_PRESETS.violet;

  return (
    <>
      <article
        className={`flex flex-col gap-5 text-left ${
          featured ? "md:col-span-2" : ""
        }`}
      >
        {/* Architectural Showcase Visual Frame */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="group/frame relative w-full border border-[var(--border-color)] hover:border-[var(--border-strong)] bg-[#09090b] tech-grid-bg overflow-hidden cursor-pointer transition-colors duration-200 p-5 sm:p-8 md:p-10"
        >
          {/* Ambient radial glow */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-85 group-hover/frame:opacity-100"
            style={{ background: glowStyle }}
          />

          {/* Framed Dark Window Mockup */}
          <div
            className={`relative z-10 mx-auto border border-white/12 bg-[#0d0d11] shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden ${
              featured ? "max-w-[820px]" : "max-w-full"
            }`}
          >
            {/* Window Top Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#111116]">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                RELEASE / {indexLabel}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-zinc-400 group-hover/frame:text-white transition-colors">
                <FiMaximize2 size={11} />
                <span className="hidden sm:inline">{t("projects.expand")}</span>
              </span>
            </div>

            {/* Real Screenshot Viewport */}
            <div
              className={`relative w-full bg-[#09090c] overflow-hidden ${
                featured ? "aspect-[16/9]" : "aspect-[16/10]"
              }`}
            >
              <img
                src={images[currentIndex]}
                alt={`${title} - ${currentIndex + 1}`}
                className="w-full h-full object-contain bg-[#09090c] transition-transform duration-500 ease-out group-hover/frame:scale-[1.015]"
              />

              {/* Subtle Step Pagination Bars */}
              {images.length > 1 && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute bottom-3 left-4 flex items-center gap-1.5 bg-black/70 border border-white/10 px-2.5 py-1.5 backdrop-blur-sm"
                >
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentIndex(idx);
                      }}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`h-[3px] transition-all duration-300 cursor-pointer border-none ${
                        currentIndex === idx
                          ? "w-7 bg-white"
                          : "w-3 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Project Details Footer */}
        <div className="flex flex-col gap-3.5 pt-1">
          {/* Category + Metric + External Arrow */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
                <span className="text-[var(--text-muted)]">{category}</span>
                <span className="text-[var(--status-lime)] normal-case tracking-[0.02em] font-medium">
                  {metric}
                </span>
              </div>

              <h3 className="font-display text-[22px] md:text-[26px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] leading-tight">
                {title}
                {subtitle && (
                  <span className="text-[var(--text-secondary)] font-normal">
                    {" "}
                    — {subtitle}
                  </span>
                )}
              </h3>
            </div>

            {/* Action Button: Live URL or Fullscreen Gallery */}
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                title={t("projects.visit_live")}
                aria-label={`${title} — ${t("projects.visit_live")}`}
                className="h-10 w-10 shrink-0 border border-[var(--border-color)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] flex items-center justify-center text-[var(--text-primary)] transition-colors duration-200"
              >
                <FiArrowUpRight size={17} />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                title={t("projects.preview_only")}
                aria-label={`${title} — ${t("projects.preview_only")}`}
                className="h-10 w-10 shrink-0 border border-[var(--border-color)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] flex items-center justify-center text-[var(--text-primary)] transition-colors duration-200 cursor-pointer"
              >
                <FiMaximize2 size={15} />
              </button>
            )}
          </div>

          {/* Description */}
          <p
            className={`text-[14px] leading-[1.68] text-[var(--text-secondary)] ${
              featured ? "max-w-[780px]" : ""
            }`}
          >
            {description}
          </p>

          {/* Tech Stack Chips */}
          {techs.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {techs.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--border-color)] bg-[var(--surface-1)] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* Lightbox Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 [animation:fadeIn_0.2s_ease-out]"
          onClick={() => setIsModalOpen(false)}
        >
          {/* Top Modal Header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1100px] flex items-center justify-between pb-4 border-b border-white/10 mb-5"
          >
            <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-300">
              <span>{title}</span>
              <span className="text-zinc-500">
                {currentIndex + 1} / {images.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close fullscreen view"
              className="h-9 w-9 border border-white/15 text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Main Image & Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1100px] flex items-center justify-center"
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-0 sm:-left-2 z-10 h-11 w-11 border border-white/15 bg-black/75 text-white hover:border-white/40 flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronLeft size={20} />
              </button>
            )}

            <img
              src={images[currentIndex]}
              alt={`${title} Fullscreen`}
              className="max-w-[88vw] max-h-[76vh] border border-white/10 object-contain select-none bg-[#09090c]"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-0 sm:-right-2 z-10 h-11 w-11 border border-white/15 bg-black/75 text-white hover:border-white/40 flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Project;
