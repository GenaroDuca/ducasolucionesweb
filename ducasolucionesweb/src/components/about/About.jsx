import React from "react";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  const pillars = [
    {
      index: "01",
      key: "profile",
    },
    {
      index: "02",
      key: "frontend",
    },
    {
      index: "03",
      key: "backend",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
      {pillars.map((pillar) => {
        const code = t(`about.pillars.${pillar.key}.code`);
        const title = t(`about.pillars.${pillar.key}.title`);
        const role = t(`about.pillars.${pillar.key}.role`);
        const description = t(`about.pillars.${pillar.key}.description`);
        const label = t(`about.pillars.${pillar.key}.label`);
        const tags = t(`about.pillars.${pillar.key}.tags`, {
          returnObjects: true,
        });

        return (
          <article
            key={pillar.key}
            className="border border-[var(--border-color)] bg-[var(--surface-1)] hover:border-[var(--border-strong)] transition-colors duration-200 p-7 flex flex-col justify-between gap-8"
          >
            <div>
              {/* Card Top Row: Boxed Code + Index */}
              <div className="flex items-start justify-between mb-9">
                <div className="h-10 w-10 border border-[var(--border-strong)] bg-[var(--surface-2)] flex items-center justify-center font-mono-tech text-[12px] font-medium text-[var(--text-primary)] tracking-[0.06em]">
                  {code}
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {pillar.index}
                </span>
              </div>

              {/* Title & Role */}
              <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] mb-1.5">
                {title}
              </h3>
              <p className="font-mono-tech text-[11px] text-[var(--accent-text)] tracking-[0.03em] mb-5">
                {role}
              </p>

              {/* Description */}
              <p className="text-[13.5px] leading-[1.68] text-[var(--text-secondary)]">
                {description}
              </p>
            </div>

            {/* Bottom Specialties */}
            <div className="pt-5 border-t border-[var(--border-color)]">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3">
                {label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {Array.isArray(tags) &&
                  tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--border-color)] bg-[var(--surface-2)] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default About;
