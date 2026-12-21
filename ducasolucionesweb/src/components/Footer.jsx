import React from "react";
import { useTranslation } from "react-i18next";
import { IoLogoGithub, IoLogoWhatsapp } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";
import { FiMapPin, FiMail } from "react-icons/fi";

const Footer = () => {
  const { t } = useTranslation();

  const links = [
    { href: "#top", label: t("footer.links.home") },
    { href: "#about", label: t("footer.links.about") },
    { href: "#services", label: t("footer.links.services") },
    { href: "#projects", label: t("footer.links.projects") },
    { href: "#skills", label: t("footer.links.stack") },
    { href: "#contact", label: t("footer.links.contact") },
  ];

  const socials = [
    {
      href: "https://github.com/genaroduca",
      label: "GitHub",
      icon: <IoLogoGithub size={16} />,
    },
    {
      href: "https://www.linkedin.com/in/genaro-duca-473b39284/",
      label: "LinkedIn",
      icon: <FaLinkedin size={15} />,
    },
    {
      href: "https://www.instagram.com/ducasoluciones/",
      label: "Instagram",
      icon: <AiFillInstagram size={16} />,
    },
    {
      href: "https://wa.me/5492284515183",
      label: "WhatsApp",
      icon: <IoLogoWhatsapp size={16} />,
    },
  ];

  return (
    <footer className="w-full border-t border-[var(--border-color)] bg-[var(--surface-1)] text-left">
      <div className="editorial-container py-16 md:py-20 flex flex-col gap-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <a href="#top" className="flex items-center gap-3 w-fit group">
              <img
                src="/logo.PNG"
                alt="Duca Soluciones Web"
                className="h-9 w-9 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.04]"
              />
              <span className="font-display font-semibold text-[15px] tracking-[-0.01em] text-[var(--text-primary)]">
                {t("header.portfolio")}
              </span>
            </a>

            <p className="text-[13.5px] leading-[1.68] text-[var(--text-secondary)] max-w-[360px]">
              {t("footer.slogan")}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {t("footer.links_title")}
            </h3>
            <nav className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13.5px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h3 className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {t("footer.contact_title")}
            </h3>

            <div className="flex flex-col gap-3 text-[13.5px] text-[var(--text-secondary)]">
              <div className="flex items-center gap-2.5">
                <FiMapPin size={14} className="text-[var(--text-muted)] shrink-0" />
                <span>{t("footer.location")}</span>
              </div>
              <a
                href="https://wa.me/5492284515183"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-[var(--text-primary)] transition-colors w-fit"
              >
                <IoLogoWhatsapp size={15} className="text-[var(--text-muted)] shrink-0" />
                <span>+54 9 2284 515183</span>
              </a>
              <a
                href="mailto:ducasolucionesweb@gmail.com"
                className="flex items-center gap-2.5 hover:text-[var(--text-primary)] transition-colors w-fit"
              >
                <FiMail size={14} className="text-[var(--text-muted)] shrink-0" />
                <span>ducasolucionesweb@gmail.com</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="h-9 w-9 border border-[var(--border-color)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
          <p>{t("footer.rights")}</p>
          <p>{t("footer.built_by")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
