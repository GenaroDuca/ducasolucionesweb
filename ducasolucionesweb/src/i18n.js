import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      header: {
        brand: "DUCA",
        brand_sub: "Soluciones Web",
        portfolio: "Duca Soluciones Web",
        home: "Home",
        about: "About",
        projects: "Projects",
        services: "Services",
        stack: "Stack",
        contact: "Contact",
        cta: "Start project",
        message:
          "Tailor-made solutions to take your business to the next level",
        badge: "Premium Development",
      },
      hero: {
        eyebrow: "FULL STACK WEB DEVELOPMENT — INDEPENDENT STUDIO",
        title_line1: "Custom web",
        title_line2: "systems & software",
        title_line3: "built to scale",
        description:
          "I'm Genaro Duca, a Full Stack Web Developer. I build custom software, solid systems, and results-driven landing pages. I turn your ideas into real digital products.",
        cta_primary: "Request proposal",
        cta_secondary: "View projects",
        status_label: "OPERATIONAL STATUS",
        status_available: "AVAILABLE",
        meta_profile_label: "DEVELOPER & STUDIO",
        meta_profile_value: "Genaro Duca · Full Stack Web Developer",
        meta_focus_label: "CORE SPECIALTIES",
        meta_focus_value: "Custom Web Systems, E-commerce & Landing Pages",
        meta_mode_label: "LOCATION & COVERAGE",
        meta_mode_value: "Buenos Aires, AR — 100% Remote",
        meta_response_label: "RESPONSE TIME",
        meta_response_value: "Direct technical quote in < 24 hours",
        footer_left: "DIRECT ENGINEERING WITHOUT INTERMEDIARIES",
        footer_right: "DUCA SOLUCIONES WEB — BUENOS AIRES, AR",
      },
      about: {
        eyebrow: "ABOUT ME",
        title: "Clean architecture, direct execution",
        name: "Genaro Duca",
        description:
          "I am a Full Stack Web Developer passionate about building clean, efficient, and scalable digital solutions. I work directly with entrepreneurs and businesses — from UX architecture and frontend engineering in React to backend management with NestJS and Supabase.",
        pillars: {
          profile: {
            code: "GD",
            title: "Genaro Duca",
            role: "Founder & Full Stack Developer",
            description:
              "Direct, end-to-end execution without commercial intermediaries. Focused on turning business needs into fast, maintainable web applications with a minimalist aesthetic.",
            label: "CORE FOCUS",
            tags: ["Full Stack", "Custom Systems", "Clean UX", "Scalability"],
          },
          frontend: {
            code: "FE",
            title: "Frontend & UI Craft",
            role: "Modern Interfaces & Conversion",
            description:
              "Responsive, accessible, and fast client-side engineering. Every interface is crafted for clarity, speed, and intuitive daily use on desktop and mobile.",
            label: "SPECIALTIES",
            tags: [
              "React",
              "Tailwind CSS",
              "JavaScript",
              "HTML5 / CSS3",
              "Figma",
            ],
          },
          backend: {
            code: "BE",
            title: "Backend & Data",
            role: "APIs, Databases & Automation",
            description:
              "Structured relational databases, real-time inventory synchronization, automated booking rules, and secure backend logic tailored to each business workflow.",
            label: "SPECIALTIES",
            tags: ["NestJS", "Supabase", "TypeScript", "PostgreSQL", "MySQL"],
          },
        },
        services: "My Services",
        lets_chat: "Contact me",
      },
      background: {
        title: "BACKGROUND",
        p1: "I am a Full Stack Web Developer passionate about building clean, efficient, and scalable digital solutions. I focus on the intersection of modern frontend architecture with React and robust backend management using NestJS (Node.js) and Supabase.",
        p2: "I continuously build practical tools like Mis Finanzas to give users fluid, unrestricted control over personal expenses, income, and savings.",
      },
      tech_stack: {
        eyebrow: "TECH STACK",
        title: "Technologies & tools in production",
        subtitle:
          "A focused, battle-tested stack chosen for development speed, reliability, and long-term maintainability.",
        frontend: "Frontend",
        backend: "Backend & Data",
        tools: "Tools & Workflow",
      },
      projects: {
        eyebrow: "PROJECTS",
        title: "Selected projects & live systems",
        subtitle:
          "Real web platforms, management tools, and high-impact sites designed and engineered end-to-end.",
        expand: "Fullscreen",
        filters: {
          all: "All",
          systems: "Web Systems",
          web: "Web & Apps",
        },
        visit_live: "Open live project",
        preview_only: "View gallery",
        ina_category: "MANAGEMENT SYSTEM",
        ina_metric: "Real-time stock · Sales & CRM",
        ina_description:
          "Inventory and Sales Management System: Comprehensive custom application for a fragrance business built with React and Supabase. Scalable architecture for real-time stock control, customer registration, and sales tracking.",
        opencourt_category: "WEB APP · BOOKING",
        opencourt_metric: "Automated slots · Zero overlap",
        opencourt_description:
          "OpenCourt is a web application designed for managing, organizing, and automating tennis court bookings. Solves fixed and recurring schedule conflicts through an optimized relational database architecture.",
        ducaagrimensura_category: "LANDING PAGE",
        ducaagrimensura_metric: "High conversion · Minimalist UX",
        ducaagrimensura_description:
          "A professional, minimalist landing page designed for a land surveying firm. Focused on conversion and clean user experience, presenting technical services dynamically.",
        misfinanzas_category: "PERSONAL FINANCE APP",
        misfinanzas_metric: "100% Free · Expenses & Savings",
        misfinanzas_description:
          "Mis Finanzas is a web application designed to track expenses, income, and savings with a seamless, uncluttered experience so users keep total control over their finances.",
        catube_description:
          "CatTube: Streaming, E-commerce & Education platform for creators built with Nest.js and MySQL.",
      },
      services: {
        eyebrow: "SERVICES",
        title: "End-to-end web solutions",
        subtitle:
          "Professional web development tailored to your business needs, with optimized performance and clean design.",
        ideal: "Ideal for:",
        cta: "Inquire via WhatsApp",
        items: {
          landing: {
            title: "Landing Page",
            description:
              "A single-page website focused on one clear objective: promoting an offer, capturing leads, or presenting a service. Direct, minimalist, and engineered to convert visitors into clients.",
            ideal:
              "Marketing campaigns, launches, or businesses seeking absolute clarity.",
          },
          catalog: {
            title: "Online Catalog",
            description:
              "A digital space where customers browse all your products, descriptions, photos, and prices — with direct WhatsApp order & inquiry integration to streamline daily sales.",
            ideal:
              "Businesses with large product lines looking to speed up customer inquiries.",
          },
          ecommerce: {
            title: "E-commerce",
            description:
              "A complete 24/7 sales platform with shopping cart, real-time inventory management, shipping calculation, and integrated payment gateway (Mercado Pago) with automatic order registration.",
            ideal:
              "Businesses ready to sell 24/7 and automate purchase-to-payment workflows.",
          },
          custom: {
            title: "Custom Web System",
            description:
              "Bespoke engineering for features standard templates cannot solve: booking systems, complex admin dashboards, loyalty programs, or internal operational tools.",
            ideal:
              "Ventures needing a dedicated technical tool to optimize logistics or operations.",
          },
        },
      },
      contact: {
        eyebrow: "CONTACT",
        title: "Have a project or digital challenge in mind?",
        card_eyebrow: "DIRECT CONTACT FORM",
        card_subtitle:
          "Tell me about your business goals and requirements. I'll review your case and get back to you with a clear technical proposal in less than 24 hours.",
        availability: "Immediate availability",
        service_label: "SERVICE TYPE",
        name: "NAME & SURNAME",
        name_placeholder: "Your name",
        email: "EMAIL ADDRESS",
        email_placeholder: "you@company.com",
        phone: "PHONE",
        phone_placeholder: "+54 9 11 1234-5678",
        message: "PROJECT DETAILS OR REQUIREMENTS",
        message_placeholder:
          "Tell me about your project goal, key features, timeline, or any references...",
        send: "Request proposal",
        sending: "Sending...",
        success: "Message sent successfully!",
        error: "Failed to send message!",
        check_fields: "Check the highlighted fields",
        or_direct: "Direct channels",
      },
      footer: {
        brand_subtitle: "Professional Web Development",
        slogan:
          "Tailor-made solutions to take your business to the next level.",
        links_title: "NAVIGATION",
        links: {
          home: "Home",
          about: "About",
          services: "Services",
          projects: "Projects",
          stack: "Stack",
          contact: "Contact",
        },
        contact_title: "DIRECT CONTACT",
        location: "Buenos Aires, Argentina",
        rights: "© 2026 Duca Soluciones Web. All rights reserved.",
        built_by: "Engineered by Genaro Duca",
      },
    },
  },
  es: {
    translation: {
      header: {
        brand: "DUCA",
        brand_sub: "Soluciones Web",
        portfolio: "Duca Soluciones Web",
        home: "Inicio",
        about: "Sobre mí",
        projects: "Proyectos",
        services: "Servicios",
        stack: "Stack",
        contact: "Contacto",
        cta: "Iniciar proyecto",
        message:
          "Soluciones a medida para llevar tu negocio al siguiente nivel.",
        badge: "Desarrollo Premium",
      },
      hero: {
        eyebrow: "DESARROLLO WEB FULL STACK — ESTUDIO INDEPENDIENTE",
        title_line1: "Soluciones web",
        title_line2: "& software para",
        title_line3: "negocios que escalan",
        description:
          "Soy Genaro Duca, Desarrollador Web Full Stack. Construyo software a medida, sistemas sólidos y landing pages que cumplen su objetivo. Me encargo de transformar tus ideas en productos digitales reales.",
        cta_primary: "Solicitar propuesta",
        cta_secondary: "Ver proyectos",
        status_label: "ESTADO OPERATIVO",
        status_available: "DISPONIBLE",
        meta_profile_label: "DESARROLLADOR & ESTUDIO",
        meta_profile_value: "Genaro Duca · Desarrollador Web Full Stack",
        meta_focus_label: "ESPECIALIDADES",
        meta_focus_value: "Sistemas a medida, E-commerce & Landing Pages",
        meta_mode_label: "UBICACIÓN & MODALIDAD",
        meta_mode_value: "Buenos Aires, AR — 100% Remoto",
        meta_response_label: "TIEMPO DE RESPUESTA",
        meta_response_value: "Propuesta técnica y cotización en < 24 hs",
        footer_left: "INGENIERÍA Y DISEÑO SIN INTERMEDIARIOS",
        footer_right: "DUCA SOLUCIONES WEB — BUENOS AIRES, AR",
      },
      about: {
        eyebrow: "SOBRE MÍ",
        title: "Arquitectura moderna, ejecución directa",
        name: "Genaro Duca",
        description:
          "Soy un Desarrollador Web Full Stack apasionado por construir soluciones digitales limpias, eficientes y escalables. Trabajo de forma directa con emprendimientos y empresas: desde el diseño enfocado en la experiencia de usuario hasta el desarrollo con React, NestJS y Supabase.",
        pillars: {
          profile: {
            code: "GD",
            title: "Genaro Duca",
            role: "Fundador & Full Stack Developer",
            description:
              "Trabajo directo de punta a punta sin intermediarios comerciales. Enfoque en transformar necesidades reales de negocio en sistemas rápidos, claros y mantenibles.",
            label: "ENFOQUE",
            tags: [
              "Full Stack",
              "Sistemas a Medida",
              "UX Minimalista",
              "Escalabilidad",
            ],
          },
          frontend: {
            code: "FE",
            title: "Frontend & Diseño UI",
            role: "Interfaces Modernas & Conversión",
            description:
              "Desarrollo del lado del cliente enfocado en velocidad, claridad visual y experiencia fluida tanto en escritorio como en dispositivos móviles.",
            label: "ESPECIALIDADES",
            tags: [
              "React",
              "Tailwind CSS",
              "JavaScript",
              "HTML5 / CSS3",
              "Figma",
            ],
          },
          backend: {
            code: "BE",
            title: "Backend & Datos",
            role: "APIs, Bases de Datos & Automatización",
            description:
              "Diseño de bases de datos relacionales, manejo de stock en tiempo real, gestión automatizada de turnos y lógica de negocio robusta.",
            label: "ESPECIALIDADES",
            tags: ["NestJS", "Supabase", "TypeScript", "PostgreSQL", "MySQL"],
          },
        },
        services: "Mis Servicios",
        lets_chat: "Contáctame",
      },
      background: {
        title: "TRAYECTORIA",
        p1: "Soy un Desarrollador Web Full Stack apasionado por construir soluciones digitales limpias, eficientes y escalables. Me concentro en la intersección de una arquitectura frontend moderna con React y una gestión backend utilizando NestJS (Node.js) y Supabase.",
        p2: "Actualmente desarrollo soluciones prácticas como Mis Finanzas para brindar control fluido y libre de gastos, ingresos y ahorros.",
      },
      tech_stack: {
        eyebrow: "TECNOLOGÍAS",
        title: "Stack técnico & herramientas",
        subtitle:
          "Tecnologías modernas y probadas en producción para garantizar rendimiento, escalabilidad y mantenimiento limpio.",
        frontend: "Frontend",
        backend: "Backend & Datos",
        tools: "Herramientas",
      },
      projects: {
        eyebrow: "PROYECTOS",
        title: "Proyectos seleccionados & sistemas reales",
        subtitle:
          "Una muestra de plataformas de gestión, aplicaciones web y sitios de alto impacto desarrollados de punta a punta.",
        expand: "Pantalla completa",
        filters: {
          all: "Todos",
          systems: "Sistemas Web",
          web: "Web & Apps",
        },
        visit_live: "Abrir proyecto en vivo",
        preview_only: "Ver galería",
        ina_category: "SISTEMA DE GESTIÓN",
        ina_metric: "Stock en tiempo real · Ventas & Clientes",
        ina_description:
          "Sistema de gestión de inventario y ventas desarrollado a medida para un emprendimiento de fragancias con React y Supabase. Arquitectura escalable para control de stock en tiempo real, registro de clientes y seguimiento de ventas.",
        opencourt_category: "WEB APP · TURNOS",
        opencourt_metric: "Reservas automáticas · Sin superposiciones",
        opencourt_description:
          "OpenCourt es una aplicación web integral para la gestión, organización y reserva automatizada de turnos de tenis. Resuelve turnos fijos y recurrentes con una arquitectura de base de datos optimizada y disponibilidad en tiempo real.",
        ducaagrimensura_category: "LANDING PAGE",
        ducaagrimensura_metric: "Alta conversión · Diseño minimalista",
        ducaagrimensura_description:
          "Diseño web minimalista de alto impacto para un estudio de agrimensura, centrado en la conversión del usuario y en la presentación clara y dinámica de servicios técnicos.",
        misfinanzas_category: "APP FINANZAS PERSONALES",
        misfinanzas_metric: "100% Gratuita · Gastos, Ingresos & Ahorros",
        misfinanzas_description:
          "Mis Finanzas es una aplicación web destinada al control de gastos, ingresos y ahorros, diseñada para ofrecer una experiencia fluida y libre que dé control total sobre las finanzas personales.",
        catube_description:
          "CatTube: Plataforma integral de streaming, e-commerce y educación para creadores con Nest.js y MySQL.",
      },
      services: {
        eyebrow: "SERVICIOS",
        title: "Soluciones digitales de punta a punta",
        subtitle:
          "Desarrollo web profesional adaptado a las necesidades de tu negocio, con rendimiento optimizado y diseño de alto nivel.",
        ideal: "Ideal para:",
        cta: "Consultar por WhatsApp",
        items: {
          landing: {
            title: "Landing Page",
            description:
              "Página única enfocada en un objetivo concreto: promocionar una oferta, captar contactos o presentar un servicio. Directa, minimalista y diseñada para convertir visitantes en clientes.",
            ideal:
              "Campañas de marketing, lanzamientos o negocios que buscan simplicidad absoluta.",
          },
          catalog: {
            title: "Catálogo Online",
            description:
              "Espacio digital donde tus clientes ven todos los productos, descripciones, fotos y precios, con botón directo para realizar pedidos o consultas por WhatsApp sin fricción.",
            ideal:
              "Negocios con muchos productos que quieren agilizar la atención al cliente.",
          },
          ecommerce: {
            title: "E-commerce",
            description:
              "Solución completa de ventas online: carrito de compras, inventario en tiempo real, cálculo de envíos y pasarela integrada (Mercado Pago) con registro automático de pedidos.",
            ideal:
              "Negocios que quieren vender 24/7 y automatizar todo el proceso de compra.",
          },
          custom: {
            title: "Web a Medida",
            description:
              "Desarrollo de funcionalidades específicas fuera de lo estándar: sistemas de gestión de turnos, paneles administrativos complejos, fidelización o herramientas internas.",
            ideal:
              "Emprendimientos que necesitan una herramienta técnica única para optimizar su operación.",
          },
        },
      },
      contact: {
        eyebrow: "CONTACTO",
        title: "¿Tenés un proyecto o desafío digital en mente?",
        card_eyebrow: "FORMULARIO DE CONTACTO DIRECTO",
        card_subtitle:
          "Contame sobre tu negocio o requerimiento técnico y te respondo con una propuesta clara y estimación en menos de 24 horas hábiles.",
        availability: "Disponibilidad inmediata",
        service_label: "TIPO DE SERVICIO REQUERIDO",
        name: "NOMBRE & APELLIDO",
        name_placeholder: "Tu nombre",
        email: "EMAIL",
        email_placeholder: "nombre@tuempresa.com",
        phone: "TELÉFONO",
        phone_placeholder: "+54 9 2284 123456",
        message: "DETALLES DEL PROYECTO O REQUERIMIENTOS",
        message_placeholder:
          "Contame sobre el objetivo del proyecto, funcionalidades clave o referencias...",
        send: "Solicitar propuesta",
        sending: "Enviando...",
        success: "¡Mensaje enviado con éxito!",
        error: "¡Error al enviar el mensaje!",
        check_fields: "Revisa los campos resaltados",
        or_direct: "Canales directos",
      },
      footer: {
        brand_subtitle: "Desarrollo Web Profesional",
        slogan:
          "Soluciones a medida para llevar tu negocio al siguiente nivel.",
        links_title: "NAVEGACIÓN",
        links: {
          home: "Inicio",
          about: "Sobre Mí",
          services: "Servicios",
          projects: "Proyectos",
          stack: "Stack",
          contact: "Contacto",
        },
        contact_title: "CONTACTO DIRECTO",
        location: "Buenos Aires, Argentina",
        rights: "© 2026 Duca Soluciones Web. Todos los derechos reservados.",
        built_by: "Desarrollado por Genaro Duca",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "es",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
