import FadeInSection from "./FadeInSection";

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-20">
      <FadeInSection>
        <p className="text-sm font-medium text-blue-600 mb-2">About</p>
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">A bit about me</h2>
        <p className="text-slate-500 leading-relaxed max-w-2xl">
          Software engineer with 4+ years of experience building production applications
          in both Python (Django) and Java (Spring Boot), for clients across
          fintech, e-commerce, and logistics. This includes an internal logistics platform
          that replaced a paid SaaS tool across two companies, several REST APIs and
          automation tools, and production SaaS applications supporting 100-200+ users.
          I'm currently completing an MSc in Advanced Computer Science at Cardiff University,
          researching agentic RAG systems. Outside of code, I follow Formula 1 strategy and
          enjoy competitive multiplayer games.
        </p>
      </FadeInSection>
    </section>
  );
}