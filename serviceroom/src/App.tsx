import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import CapsuleServicesSlider from "./components/CapsuleServicesSlider";
import Benefits from "./components/Benefits";
import Process from "./components/Process";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import CursorGlow from "./components/CursorGlow";
import GlobalScrollBlackholeBackground from "./components/GlobalScrollBlackholeBackground";
import ContactPage from "./components/ContactPage";

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      const href = anchor?.getAttribute("href");
      const targetAttr = anchor?.getAttribute("target");
      if (!href || href === "#" || targetAttr === "_blank" || href.startsWith("http")) return;

      if (href === "/contact") {
        event.preventDefault();
        window.history.pushState({}, "", href);
        setPath("/contact");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (href.startsWith("/#")) {
        event.preventDefault();
        window.history.pushState({}, "", href);
        setPath("/");
        window.setTimeout(() => {
          document.querySelector(href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 0);
        return;
      }

      if (!href.startsWith("#")) return;

      const target = document.querySelector(href);
      if (!target && path !== "/") {
        event.preventDefault();
        window.history.pushState({}, "", `/${href}`);
        setPath("/");
        window.setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 0);
        return;
      }

      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handlePopState = () => setPath(window.location.pathname);

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [path]);

  const normalizedPath = path.replace(/\/+$/, "") || "/";
  const isContactPage = normalizedPath === "/contact";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030303] text-[#eef4ff]">
      {!isContactPage && <GlobalScrollBlackholeBackground />}
      <CursorGlow />
      <CustomCursor />
      <main className="relative z-20">
        <Navbar />
        {isContactPage ? (
          <ContactPage />
        ) : (
          <>
            <Hero />
            <Marquee />
            <CapsuleServicesSlider />
            <Benefits />
            <Process />
            <FinalCTA />
            <Footer />
          </>
        )}
      </main>
    </div>
  );
}
