import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FullAbout from "./components/about/FullAbout";
import Services from "./components/services/Services";
import ProjectsSection from "./components/projects/ProjectsSection";
import SkillsSection from "./components/skills/SkillsSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import { ThemeProvider } from "./context/ThemeContext";

function App() {
  // Scroll to hash on page load (e.g. pasting URL with #contact)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const timer = setTimeout(() => {
        try {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        } catch (error) {
          console.error("Error scrolling to hash on load:", error);
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      <Analytics />
      <ThemeProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              border: "1px solid var(--border-strong)",
              padding: "14px 18px",
              color: "var(--text-primary)",
              background: "var(--surface-1)",
              borderRadius: "0px",
              fontSize: "13px",
              fontFamily: "var(--font-mono)",
            },
          }}
        />

        <div className="min-h-screen flex flex-col bg-[var(--bg-color)] text-[var(--text-secondary)]">
          <Header />

          <main className="flex-1 flex flex-col">
            <Hero />
            <FullAbout />
            <Services />
            <ProjectsSection />
            <SkillsSection />
            <ContactForm />
          </main>

          <Footer />
        </div>

        <ScrollToTop />
      </ThemeProvider>
    </>
  );
}

export default App;
