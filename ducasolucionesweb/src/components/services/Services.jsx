import React from "react";
import { useTranslation } from "react-i18next";
import {
  FiLayout,
  FiGrid,
  FiShoppingBag,
  FiCode,
  FiArrowUpRight,
} from "react-icons/fi";
import { IoLogoWhatsapp } from "react-icons/io";

const WHATSAPP_NUMBER = "5492284515183";

export const Services = () => {
  const { t, i18n } = useTranslation();

  const servicesConfig = [
    {
      index: "01",
      key: "landing",
      icon: <FiLayout size={18} />,
    },
    {
      index: "02",
      key: "catalog",
      icon: <FiGrid size={18} />,
    },
    {
      index: "03",
      key: "ecommerce",
      icon: <FiShoppingBag size={18} />,
    },
    {
      index: "04",
      key: "custom",
      icon: <FiCode size={18} />,
    },
  ];

  const getWhatsAppLink = (serviceTitle) => {
    const isEn = i18n.language === "en";
    const text = isEn
      ? `Hi Genaro! I am interested in the ${serviceTitle} service. I'd like to get more information and schedule a quote.`
      : `¡Hola Genaro! Me interesa el servicio de ${serviceTitle}. Me gustaría obtener más información y coordinar una cotización.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="services"
      className="scroll-mt-[88px] w-full py-20 md:py-28 border-t border-[var(--border-color)]"
    >
      <div className="editorial-container flex flex-col gap-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span>{t("services.eyebrow")}</span>
            <span>02</span>
          </div>

          <h2 className="font-display font-medium text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] max-w-[740px]">
            {t("services.title")}
          </h2>

          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[var(--text-secondary)] max-w-[660px]">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Architectural 2x2 Shared-Border Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border-color)] bg-[var(--border-color)] gap-[1px]">
          {servicesConfig.map((config) => {
            const serviceTitle = t(`services.items.${config.key}.title`);
            const description = t(`services.items.${config.key}.description`);
            const ideal = t(`services.items.${config.key}.ideal`);
            const tags = t(`services.items.${config.key}.tags`, {
              returnObjects: true,
            });

            return (
              <article
                key={config.key}
                className="group bg-[var(--bg-color)] hover:bg-[var(--surface-1)] transition-colors duration-200 p-7 md:p-10 flex flex-col justify-between gap-9"
              >
                <div>
                  {/* Icon Box & Index */}
                  <div className="flex items-start justify-between mb-10">
                    <div className="h-10 w-10 border border-[var(--border-strong)] bg-[var(--surface-1)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-text)] flex items-center justify-center text-[var(--text-primary)] transition-colors duration-200">
                      {config.icon}
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {config.index}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-[21px] md:text-[23px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] mb-3.5">
                    {serviceTitle}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-[var(--text-secondary)] mb-5">
                    {description}
                  </p>

                  {/* Ideal For Callout */}
                  <p className="text-[12.5px] leading-[1.6] text-[var(--text-muted)]">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent-text)] mr-2">
                      {t("services.ideal")}
                    </span>
                    {ideal}
                  </p>
                </div>

                {/* Bottom Row: Hashtags + WhatsApp CTA */}
                <div className="pt-5 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {Array.isArray(tags) &&
                      tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>

                  <a
                    href={getWhatsAppLink(serviceTitle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors shrink-0 w-fit"
                  >
                    <IoLogoWhatsapp size={14} />
                    <span>{t("services.cta")}</span>
                    <FiArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
