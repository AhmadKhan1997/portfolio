import { Code2, Server, Layout, Database, Brain, Cpu, Layers, Wrench } from "lucide-react";
import { SKILLS } from "../data/content";
import FadeInSection from "./FadeInSection";

// Maps a skill category name to an icon.
// Add an entry here whenever a new category is added to content.js.
const CATEGORY_ICONS = {
  "Languages": Code2,
  "Backend": Server,
  "Frontend": Layout,
  "Big Data (Familiarity)": Layers,
  "Databases": Database,
  "AI & Computer Vision": Brain,
  "Robotics & Embedded": Cpu,
  "Tools": Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-20 border-t border-slate-100">
      <FadeInSection>
        <p className="text-sm font-medium text-blue-600 mb-2">Skills</p>
        <h2 className="text-2xl font-semibold text-slate-900 mb-8">What I work with</h2>
      </FadeInSection>

      <div className="grid sm:grid-cols-2 gap-4">
        {SKILLS.map((group) => {
          let CategoryIcon = CATEGORY_ICONS[group.category];
          if (CategoryIcon === undefined) {
            CategoryIcon = Wrench;
          }

          return (
            <FadeInSection key={group.category}>
              <div className="border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-sm transition-all h-full">
                <div className="flex items-center gap-2 mb-3">
                  <CategoryIcon className="w-4 h-4 text-blue-600" />
                  <p className="text-sm font-medium text-slate-700">{group.category}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm bg-slate-50 border border-slate-200 text-slate-600 rounded-lg px-3 py-1.5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInSection>
          );
        })}
      </div>
    </section>
  );
}