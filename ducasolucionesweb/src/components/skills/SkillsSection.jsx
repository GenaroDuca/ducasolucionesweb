import React from "react";
import { useTranslation } from "react-i18next";
import Skill from "../Skill";

import { FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa6";
import { RiJavascriptFill, RiSupabaseFill, RiTailwindCssFill } from "react-icons/ri";
import { BiLogoTypescript } from "react-icons/bi";
import { SiNestjs, SiPostman } from "react-icons/si";
import { PiFileSql } from "react-icons/pi";
import { IoLogoFigma } from "react-icons/io5";

const SkillsSection = () => {
  const { t } = useTranslation();

  const groups = [
    {
      index: "01",
      title: t("tech_stack.frontend"),
      gridCols: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
      items: [
        { icon: <FaReact size={22} />, title: "React" },
        { icon: <RiJavascriptFill size={22} />, title: "JavaScript" },
        { icon: <RiTailwindCssFill size={22} />, title: "Tailwind CSS" },
        { icon: <FaHtml5 size={22} />, title: "HTML5" },
        { icon: <FaCss3Alt size={22} />, title: "CSS3" },
      ],
    },
    {
      index: "02",
      title: t("tech_stack.backend"),
      gridCols: "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4",
      items: [
        { icon: <RiSupabaseFill size={22} />, title: "Supabase" },
        { icon: <BiLogoTypescript size={22} />, title: "TypeScript" },
        { icon: <SiNestjs size={20} />, title: "NestJS" },
        { icon: <PiFileSql size={22} />, title: "MySQL & PostgreSQL" },
      ],
    },
    {
      index: "03",
      title: t("tech_stack.tools"),
      gridCols: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-3",
      items: [
        { icon: <SiPostman size={20} />, title: "Postman" },
        { icon: <IoLogoFigma size={20} />, title: "Figma" },
        { icon: <FaGitAlt size={22} />, title: "Git & GitHub" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="scroll-mt-[88px] w-full py-20 md:py-28 border-t border-[var(--border-color)]"
    >
      <div className="editorial-container flex flex-col gap-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span>{t("tech_stack.eyebrow")}</span>
            <span>04</span>
          </div>

          <h2 className="font-display font-medium text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] max-w-[700px]">
            {t("tech_stack.title")}
          </h2>

          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[var(--text-secondary)] max-w-[600px]">
            {t("tech_stack.subtitle")}
          </p>
        </div>

        {/* Grouped Architectural Rows */}
        <div className="flex flex-col gap-8">
          {groups.map((group) => (
            <div key={group.index} className="flex flex-col gap-3">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                <span className="text-[var(--accent-text)]">{group.index}</span>
                <span>/</span>
                <span>{group.title}</span>
              </div>

              <div
                className={`grid ${group.gridCols} border-t border-l border-[var(--border-color)]`}
              >
                {group.items.map((item) => (
                  <Skill key={item.title} icon={item.icon} title={item.title} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
