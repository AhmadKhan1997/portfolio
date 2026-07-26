import { Briefcase } from "lucide-react";
import { EXPERIENCE } from "../data/content";
import FadeInSection from "./FadeInSection";

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-20 border-t border-slate-100">
      <FadeInSection>
        <p className="text-sm font-medium text-blue-600 mb-2">Experience</p>
        <h2 className="text-2xl font-semibold text-slate-900 mb-8">Where I've worked</h2>
      </FadeInSection>

      <div className="space-y-4">
        {EXPERIENCE.map((job) => (
          <FadeInSection key={job.id}>
            <div className="border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-sm transition-all">
              <div className="grid sm:grid-cols-4 gap-2 sm:gap-6">
                <div className="sm:col-span-1">
                  <p className="text-sm text-slate-400">{job.period}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{job.location}</p>
                </div>
                <div className="sm:col-span-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Briefcase className="w-4 h-4 text-blue-600" />
                    <h3 className="font-semibold text-slate-800">{job.role}</h3>
                  </div>
                  <p className="text-sm text-blue-600 mb-2">{job.company}</p>
                  <ul className="space-y-1.5">
                    {job.points.map((point, index) => (
                      <li key={index} className="text-sm text-slate-500 leading-relaxed flex gap-2">
                        <span className="text-slate-300 mt-1.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeInSection>
        ))}
      </div>
    </section>
  );
}