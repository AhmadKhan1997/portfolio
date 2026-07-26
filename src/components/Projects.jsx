import { ExternalLink, Globe, Cpu, Gamepad2, Brain, Code2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { PROJECTS } from "../data/content";
import FadeInSection from "./FadeInSection";

// Maps a project's "category" field to an icon shown on its card.
// Falls back to Code2 if a project doesn't set one.
const CATEGORY_ICONS = {
  web: Globe,
  hardware: Cpu,
  game: Gamepad2,
  ai: Brain,
};

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-24 border-t border-slate-100">
      <FadeInSection>
        <p className="text-sm font-medium text-blue-600 mb-2">Projects</p>
        <h2 className="text-2xl font-semibold text-slate-900 mb-10">Things I've built</h2>
      </FadeInSection>

      <div className="grid sm:grid-cols-2 gap-5">
        {PROJECTS.map((project) => {
          let cardClass = "border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-sm transition-all ";
          if (project.featured === true) {
            cardClass = cardClass + "sm:col-span-2 bg-slate-50";
          }

          let CategoryIcon = CATEGORY_ICONS[project.category];
          if (CategoryIcon === undefined) {
            CategoryIcon = Code2;
          }

          return (
            <FadeInSection key={project.id}>
              <div className={cardClass}>
                <div className="flex items-center gap-2 mb-2">
                  <CategoryIcon className="w-4 h-4 text-blue-600" />
                  <h3 className="font-semibold text-slate-800">{project.name}</h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-white border border-slate-200 text-slate-500 rounded-full px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  {project.liveUrl !== null && (
                    <a href={project.liveUrl} className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live demo
                    </a>
                    )}
                    {project.codeUrl !== null && (
                    <a href={project.codeUrl} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 font-medium">
                        <SiGithub className="w-3.5 h-3.5" />
                        Code
                    </a>
                    )}
                </div>
              </div>
            </FadeInSection>
          );
        })}
      </div>
    </section>
  );
}