import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { PERSONAL_INFO } from "../data/content";
import FadeInSection from "./FadeInSection";

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20 border-t border-slate-100">
      <FadeInSection>
        <p className="text-sm font-medium text-blue-600 mb-2">Contact</p>
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">Let's talk</h2>
        <p className="text-slate-500 max-w-xl mb-6">
          I'm currently looking for full-stack or backend software engineering roles.
          Feel free to reach out.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={"mailto:" + PERSONAL_INFO.email}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            {PERSONAL_INFO.email}
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            className="flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <FaLinkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>
      </FadeInSection>
    </section>
  );
}