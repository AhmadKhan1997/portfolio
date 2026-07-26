import { useState, useEffect } from "react";

const NAV_SECTIONS = ["About", "Projects", "Experience", "Skills", "Contact"];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("About");

  useEffect(function () {
    const observer = new IntersectionObserver(
      function (entries) {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting === true) {
            const sectionId = entries[i].target.id;
            for (let j = 0; j < NAV_SECTIONS.length; j++) {
              if (NAV_SECTIONS[j].toLowerCase() === sectionId) {
                setActiveSection(NAV_SECTIONS[j]);
              }
            }
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    for (let i = 0; i < NAV_SECTIONS.length; i++) {
      const element = document.getElementById(NAV_SECTIONS[i].toLowerCase());
      if (element !== null) {
        observer.observe(element);
      }
    }

    return function cleanup() {
      observer.disconnect();
    };
  }, []);

  function scrollToSection(sectionName) {
    const element = document.getElementById(sectionName.toLowerCase());
    if (element !== null) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setActiveSection(sectionName);
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-semibold text-slate-800">Ahmad Khan</span>
        <div className="hidden sm:flex items-center gap-6">
          {NAV_SECTIONS.map((section) => {
            let linkClass = "text-sm transition-colors ";
            if (activeSection === section) {
              linkClass = linkClass + "text-blue-600 font-medium";
            } else {
              linkClass = linkClass + "text-slate-500 hover:text-slate-800";
            }
            return (
              <button key={section} onClick={() => scrollToSection(section)} className={linkClass}>
                {section}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}