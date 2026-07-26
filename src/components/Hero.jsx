import { Mail, Download, MapPin, ChevronDown } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { PERSONAL_INFO } from "../data/content";

export default function Hero({ onScrollToAbout }) {
  return (
    <section className="relative">
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">
        <div className="flex items-center gap-5 mb-6">
          <img
            src="/headshot.jpg"
            alt={PERSONAL_INFO.name}
            className="w-20 h-20 rounded-full object-cover border border-slate-200"
          />
          <div>
            <p className="text-sm font-medium text-blue-600 mb-1">Hello, I'm</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
          </div>
        </div>

        <p className="text-lg text-slate-500 max-w-xl mb-8">
          {PERSONAL_INFO.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-8">
          <a
            href="/Muhammad_Ahmad_Khan_CV.pdf"
            download
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            className="flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <SiGithub className="w-4 h-4" />
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            className="flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <FaLinkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-400">
          <MapPin className="w-4 h-4" />
          {PERSONAL_INFO.location}
        </div>
      </div>

      <button
        onClick={onScrollToAbout}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-300 hover:text-slate-500 transition-colors"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}