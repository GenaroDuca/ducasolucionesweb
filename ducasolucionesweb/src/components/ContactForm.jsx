import React, { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { useTranslation } from "react-i18next";
import { FiArrowRight } from "react-icons/fi";
import { IoLogoGithub, IoLogoWhatsapp } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";

const ContactForm = () => {
  const { t } = useTranslation();
  const form = useRef();

  const serviceOptions = [
    { key: "landing", label: t("services.items.landing.title") },
    { key: "catalog", label: t("services.items.catalog.title") },
    { key: "ecommerce", label: t("services.items.ecommerce.title") },
    { key: "custom", label: t("services.items.custom.title") },
  ];

  const [selectedService, setSelectedService] = useState("custom");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    phone: false,
    message: false,
  });
  const [loading, setLoading] = useState(false);

  const activeServiceLabel =
    serviceOptions.find((opt) => opt.key === selectedService)?.label || "";
  const messageHeader = [
    activeServiceLabel ? `[${activeServiceLabel}]` : "",
    phone.trim() ? `Tel: ${phone.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" | ");
  const formattedMessage = messageHeader
    ? `${messageHeader}\n\n${message}`
    : message;

  const notifyMessageSuccess = () => toast.success(t("contact.success"));
  const notifyMessageError = (msg) => toast.error(msg || t("contact.error"));

  const cleanForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setErrors({ name: false, email: false, phone: false, message: false });
  };

  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const validateName = (val) => val.trim().length >= 3;
  const validatePhone = (val) => val.replace(/\D/g, "").length >= 6;
  const validateMessage = (val) => val.trim().length > 10;

  const sendMail = (e) => {
    e.preventDefault();
    const newErrors = {
      name: !validateName(name),
      email: !validateEmail(email),
      phone: !validatePhone(phone),
      message: !validateMessage(message),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some((error) => error)) {
      notifyMessageError(t("contact.check_fields"));
      return;
    }

    setLoading(true);
    emailjs
      .sendForm("service_10swq0i", "template_u01iaho", form.current, {
        publicKey: "ixjwKAv_pxSFAN7B9",
      })
      .then(
        () => {
          setLoading(false);
          notifyMessageSuccess();
          cleanForm();
        },
        (error) => {
          console.error("EmailJS error:", error);
          setLoading(false);
          notifyMessageError();
        },
      );
  };

  const socials = [
    {
      href: "https://github.com/genaroduca",
      label: "GitHub",
      icon: <IoLogoGithub size={17} />,
    },
    {
      href: "https://www.linkedin.com/in/genaro-duca-473b39284/",
      label: "LinkedIn",
      icon: <FaLinkedin size={16} />,
    },
    {
      href: "https://www.instagram.com/ducasoluciones/",
      label: "Instagram",
      icon: <AiFillInstagram size={17} />,
    },
    {
      href: "https://wa.me/5492284515183",
      label: "WhatsApp",
      icon: <IoLogoWhatsapp size={17} />,
    },
  ];

  const inputClass =
    "w-full bg-transparent border-0 border-b border-[var(--border-color)] focus:border-[var(--accent)] py-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors duration-200";

  return (
    <section
      id="contact"
      className="scroll-mt-[88px] w-full py-20 md:py-28 border-t border-[var(--border-color)]"
    >
      <div className="editorial-container flex flex-col gap-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span>{t("contact.eyebrow")}</span>
            <span>05</span>
          </div>

          <h2 className="font-display font-medium text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] max-w-[700px]">
            {t("contact.title")}
          </h2>
        </div>

        {/* Centered Editorial Contact Panel */}
        <div className="relative w-full max-w-[780px] mx-auto border border-[var(--border-color)] bg-[var(--surface-1)] p-7 sm:p-10 md:p-12">
          {/* Signature subtle violet top edge glow */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[72%] h-[1px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--accent), transparent)",
            }}
          />

          {/* Card Intro */}
          <div className="text-center flex flex-col items-center gap-4 pb-9 border-b border-[var(--border-color)]">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {t("contact.card_eyebrow")}
            </span>

            <p className="text-[14px] leading-[1.68] text-[var(--text-secondary)] max-w-[540px]">
              {t("contact.card_subtitle")}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 font-mono-tech text-[11.5px]">
              <span className="inline-flex items-center gap-2 text-[var(--status-lime)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-lime)] status-dot" />
                {t("contact.availability")}
              </span>
              <span className="text-[var(--text-muted)] hidden sm:inline">
                ·
              </span>
              <a
                href="mailto:ducasolucionesweb@gmail.com"
                className="text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--accent)] transition-colors"
              >
                ducasolucionesweb@gmail.com
              </a>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={sendMail}
            ref={form}
            className="pt-9 flex flex-col gap-8"
          >
            <input type="hidden" name="service" value={activeServiceLabel} />
            <input type="hidden" name="message" value={formattedMessage} />

            {/* Service Type Selector */}
            <div className="flex flex-col gap-3">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {t("contact.service_label")}
              </span>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((option) => {
                  const isSelected = selectedService === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setSelectedService(option.key)}
                      className={`h-10 px-4 text-[12px] font-medium transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "btn-violet border border-transparent"
                          : "border border-[var(--border-color)] bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name & Phone Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
                >
                  {t("contact.name")}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={name}
                  placeholder={t("contact.name_placeholder")}
                  className={`${inputClass} ${errors.name ? "input-error" : ""}`}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: false });
                  }}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-phone"
                  className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
                >
                  {t("contact.phone")}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={phone}
                  placeholder={t("contact.phone_placeholder")}
                  className={`${inputClass} ${errors.phone ? "input-error" : ""}`}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: false });
                  }}
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
              >
                {t("contact.email")}
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={email}
                placeholder={t("contact.email_placeholder")}
                className={`${inputClass} ${errors.email ? "input-error" : ""}`}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: false });
                }}
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
              >
                {t("contact.message")}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                placeholder={t("contact.message_placeholder")}
                className={`${inputClass} resize-none ${errors.message ? "input-error" : ""}`}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: false });
                }}
              />
            </div>

            {/* Submit & Direct Socials Row */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <button
                disabled={loading}
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-7 text-[13px] font-medium btn-violet cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>
                  {loading ? t("contact.sending") : t("contact.send")}
                </span>
                <FiArrowRight size={15} />
              </button>

              <div className="flex items-center gap-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="h-10 w-10 border border-[var(--border-color)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center transition-colors duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
