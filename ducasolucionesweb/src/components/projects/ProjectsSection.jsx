import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Project from "../Project";

import opencourt from "../../assets/opencourt.png";
import opencourt2 from "../../assets/opencourt2.png";
import opencourt3 from "../../assets/opencourt3.png";

import misfinanzas from "../../assets/misfinanzas.png";
import misfinanzas2 from "../../assets/misfinanzas2.png";
import misfinanzas3 from "../../assets/misfinanzas3.png";
import misfinanzas4 from "../../assets/misfinanzas4.png";

import ducaagrimensura from "../../assets/ducaagrimensura.png";
import ducaagrimensura2 from "../../assets/ducaagrimensura2.png";
import ducaagrimensura3 from "../../assets/ducaagrimensura3.png";
import ducaagrimensura4 from "../../assets/ducaagrimensura4.png";

import ina from "../../assets/ina.jpg";
import ina2 from "../../assets/ina2.jpg";
import ina3 from "../../assets/ina3.jpg";
import ina4 from "../../assets/ina4.jpg";

const ProjectsSection = () => {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: "ina",
      indexLabel: "01",
      filterGroup: "systems",
      img: [ina, ina2, ina3, ina4],
      title: "INA Gestión",
      category: t("projects.ina_category"),
      metric: t("projects.ina_metric"),
      description: t("projects.ina_description"),
      techs: ["React", "Supabase", "PostgreSQL", "Tailwind CSS"],
      glow: "emerald",
    },
    {
      id: "opencourt",
      indexLabel: "02",
      filterGroup: "systems",
      img: [opencourt, opencourt2, opencourt3],
      title: "OpenCourt",
      category: t("projects.opencourt_category"),
      metric: t("projects.opencourt_metric"),
      description: t("projects.opencourt_description"),
      techs: ["React", "TypeScript", "Supabase", "SQL"],
      link: "https://open-court.vercel.app",
      glow: "violet",
    },
    {
      id: "ducaagrimensura",
      indexLabel: "03",
      filterGroup: "web",
      img: [
        ducaagrimensura,
        ducaagrimensura2,
        ducaagrimensura3,
        ducaagrimensura4,
      ],
      title: "Duca Agrimensura",
      category: t("projects.ducaagrimensura_category"),
      metric: t("projects.ducaagrimensura_metric"),
      description: t("projects.ducaagrimensura_description"),
      techs: ["React", "Tailwind CSS", "Responsive UX", "SEO"],
      link: "https://duca-agrimensura.vercel.app/",
      glow: "amber",
    },
    {
      id: "misfinanzas",
      indexLabel: "04",
      filterGroup: "web",
      img: [misfinanzas, misfinanzas2, misfinanzas3, misfinanzas4],
      title: "Mis Finanzas",
      category: t("projects.misfinanzas_category"),
      metric: t("projects.misfinanzas_metric"),
      description: t("projects.misfinanzas_description"),
      techs: ["React", "JavaScript", "Tailwind CSS", "Web App"],
      link: "https://misfinanzas-gamma.vercel.app",
      glow: "cyan",
    },
  ];

  const filters = [
    { key: "all", label: t("projects.filters.all") },
    { key: "systems", label: t("projects.filters.systems") },
    { key: "web", label: t("projects.filters.web") },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section
      id="projects"
      className="scroll-mt-[88px] w-full py-20 md:py-28 border-t border-[var(--border-color)]"
    >
      <div className="editorial-container flex flex-col gap-12 text-left">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span>{t("projects.eyebrow")}</span>
            <span>03</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <h2 className="font-display font-medium text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] max-w-[680px]">
                {t("projects.title")}
              </h2>
              <p className="text-[15px] md:text-[16px] leading-[1.7] text-[var(--text-secondary)] max-w-[580px]">
                {t("projects.subtitle")}
              </p>
            </div>

            {/* Sharp Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setActiveFilter(filter.key)}
                    className={`h-10 px-4 text-[12px] font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "btn-violet border border-transparent"
                        : "border border-[var(--border-color)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {filteredProjects.map((project, idx) => {
            const isFeatured =
              activeFilter === "all" && (idx === 0 || idx === 3);

            return (
              <Project
                key={project.id}
                indexLabel={project.indexLabel}
                img={project.img}
                title={project.title}
                category={project.category}
                metric={project.metric}
                description={project.description}
                techs={project.techs}
                link={project.link}
                glow={project.glow}
                featured={isFeatured}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
